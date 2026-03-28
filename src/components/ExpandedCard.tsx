import { CalendarEntry } from "@/data/calendarData";
import { cn } from "@/lib/utils";
import { X, CalendarPlus, User, Zap, Sparkles, Check, Share2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import html2canvas from "html2canvas";
import StatBar from "./StatBar";
import PixelArtAvatar from "./PixelArtAvatar";
import MagicalBackground from "./MagicalBackground";
import { playParchmentSfx, playMagicShimmerSfx, playQuillScratchSfx, playSwordClangSfx, playGoldenBrownMusic, playDorianConceptMusic, playImperialMarch, stopMusic } from "@/lib/sfx";

interface ExpandedCardProps {
  entry: CalendarEntry;
  onClose: () => void;
}

const generateIcs = (entry: CalendarEntry): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(entry.month).padStart(2, "0");
  const day = String(entry.day).padStart(2, "0");
  const dateStr = `${year}${month}${day}`;

  const description = [
    entry.description,
    "",
    ...(entry.funFacts?.length ? ["Fun Facts:", ...entry.funFacts.map((f, i) => `${i + 1}. ${f}`)] : []),
    "",
    `Category: ${entry.category === "fiction" ? "Fiction" : "Historical"}`,
    `Type: ${entry.type === "character" ? "Character" : "Event"}`,
    ...(entry.stats.map(s => `${s.label}: ${s.value}/100`)),
  ].join("\\n");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ThemeCalendar//EN",
    "BEGIN:VEVENT",
    `DTSTART;VALUE=DATE:${dateStr}`,
    `DTEND;VALUE=DATE:${dateStr}`,
    `SUMMARY:${entry.name}`,
    `DESCRIPTION:${description}`,
    `UID:${entry.id}@themecalendar`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
};

const ExpandedCard = ({ entry, onClose }: ExpandedCardProps) => {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const isFiction = entry.category === "fiction";

  // Play open SFX first, then start music after SFX ends
  const isDarthVader = entry.id === "f-darthvader";
  useEffect(() => {
    if (isFiction) {
      playMagicShimmerSfx(); // ~0.5s duration
    } else {
      playParchmentSfx(); // ~0.35s duration
    }
    // Delay music start until SFX finishes
    const sfxDuration = isFiction ? 600 : 450;
    const musicTimer = setTimeout(() => {
      if (isDarthVader) {
        playImperialMarch();
      } else if (isFiction) {
        playDorianConceptMusic();
      } else {
        playGoldenBrownMusic();
      }
    }, sfxDuration);

    return () => {
      clearTimeout(musicTimer);
      stopMusic(0.5);
    };
  }, []);

  const handleAddToCalendar = () => {
    if (isFiction) playSwordClangSfx(); else playQuillScratchSfx();
    const icsContent = generateIcs(entry);
    const blob = new Blob([icsContent], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${entry.name.replace(/\s+/g, "_")}.ics`;
    a.click();
    URL.revokeObjectURL(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (!cardRef.current) return;
    try {
      // Temporarily remove scroll constraints so html2canvas captures full content
      const el = cardRef.current;
      const prevMaxHeight = el.style.maxHeight;
      const prevOverflow = el.style.overflow;
      el.style.maxHeight = "none";
      el.style.overflow = "visible";

      const canvas = await html2canvas(el, {
        backgroundColor: null,
        useCORS: true,
        scale: 2,
        scrollY: 0,
        windowHeight: el.scrollHeight,
      });

      // Restore original styles
      el.style.maxHeight = prevMaxHeight;
      el.style.overflow = prevOverflow;

      canvas.toBlob(async (blob) => {
        if (!blob) return;
        try {
          await navigator.clipboard.write([
            new ClipboardItem({ "image/png": blob }),
          ]);
        } catch {
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `${entry.name.replace(/\s+/g, "_")}_card.png`;
          a.click();
          URL.revokeObjectURL(url);
        }
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      }, "image/png");
    } catch {
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  const isDnD = isFiction;

  // Style tokens
  const accentTextClass = isDnD ? "dnd-accent-text" : "rs-teal-text";
  const cardClass = isDnD ? "dnd-card dnd-stone-frame" : "rs-card rs-stone-frame";
  const buttonClass = isDnD ? "dnd-button" : "rs-button";
  const closeButtonBg = isDnD
    ? "bg-[hsl(195,30%,18%)] border-[hsl(35,50%,38%)] text-[hsl(38,75%,65%)] hover:bg-[hsl(195,30%,24%)]"
    : "bg-[hsl(30,18%,22%)] border-[hsl(var(--rs-stone))] text-[hsl(var(--rs-gold))] hover:bg-[hsl(30,18%,28%)]";
  const imageBg = isDnD
    ? "bg-[hsl(200,30%,12%)] border-[hsl(35,50%,38%)]"
    : "bg-[hsl(30,18%,16%)] border-[hsl(var(--rs-stone))]";
  const bulletColor = isDnD ? "bg-[hsl(38,75%,65%/0.6)]" : "bg-[hsl(var(--rs-teal)/0.6)]";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-background/80 backdrop-blur-sm"
      onClick={onClose}
    >
        <div
          ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "relative w-full max-h-[90vh] md:max-w-lg rounded-t-xl md:rounded-xl overflow-y-auto animate-fade-in",
          cardClass,
          entry.legendary && "legendary-glow"
        )}
      >
        {/* Custom card background */}
        {entry.cardBg && (
          <div
            className={cn("absolute inset-0 z-0 rounded-xl overflow-hidden pointer-events-none", entry.id === "f-darthvader" ? "opacity-25" : "opacity-15")}
            style={{
              backgroundImage: `url(${entry.cardBg})`,
              backgroundSize: "cover",
              backgroundPosition: "bottom center",
            }}
          />
        )}
        {/* Magical animated background */}
        <MagicalBackground variant={isFiction ? "fiction" : "nonfiction"} />

        {/* Image + Stats side by side */}
        <div className="relative flex gap-3 p-4">
          <div className={cn("w-1/2 aspect-square rounded-lg flex items-center justify-center shrink-0 border", imageBg)}>
            {entry.gif ? (
              <img src={entry.gif} alt={entry.name} className="h-full w-full object-contain rounded-lg" />
            ) : entry.image ? (
              <img src={entry.image} alt={entry.name} className="h-full w-full object-contain rounded-lg" />
            ) : entry.pixelArtType ? (
              <PixelArtAvatar characterType={entry.pixelArtType} size={180} className="rounded-lg" />
            ) : (
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                {entry.type === "character" ? <User className="w-10 h-10 md:w-12 md:h-12" /> : <Zap className="w-10 h-10 md:w-12 md:h-12" />}
                <span className="text-[10px] md:text-xs font-body italic">No image</span>
              </div>
            )}
          </div>
          <div className="flex-1 flex flex-col gap-2 justify-center">
            {entry.legendary && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-display uppercase tracking-widest bg-gradient-to-r from-amber-500/20 to-yellow-400/20 text-amber-300 border border-amber-500/30 w-fit">
                <Sparkles className="w-3 h-3" />
                Legendary
              </span>
            )}
            {entry.stats.map((stat, i) => (
              <StatBar key={stat.label} label={stat.label} value={stat.value} colorIndex={i} />
            ))}
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className={cn("absolute top-3 right-3 p-1.5 rounded-full transition-colors border z-10", closeButtonBg)}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Content */}
        <div className="relative p-4 md:p-5">
          <div className="mb-3">
            <span className={cn("text-xs font-display uppercase tracking-widest", accentTextClass)}>
              {entry.type === "character" ? "Character" : "Event"} · {entry.category === "fiction" ? "Fiction" : "Historical"}
            </span>
            <h2 className={cn("text-xl md:text-2xl font-display mt-1", accentTextClass)}>{entry.name}</h2>
            <p className="text-sm text-muted-foreground font-body">
              {new Date(2024, entry.month - 1, entry.day).toLocaleDateString("en-US", { month: "long", day: "numeric" })}, {Math.abs(entry.year)}{entry.year < 0 ? (entry.genre === "scifi" ? " BBY" : " BC") : ""} — {(() => {
                const now = new Date();
                const yearsAgo = now.getFullYear() - entry.year;
                return `${Math.abs(yearsAgo)} years ago`;
              })()}
            </p>
          </div>

          <p className="text-sm md:text-base font-body leading-relaxed mb-4 text-foreground/90">
            {entry.description}
          </p>

          {entry.funFacts && entry.funFacts.length > 0 && (
            <div className="mb-4">
              <h3 className={cn("flex items-center gap-1.5 text-sm font-display uppercase tracking-widest mb-2", accentTextClass)}>
                <Sparkles className="w-3.5 h-3.5" />
                Fun Facts
              </h3>
              <ul className="space-y-1.5">
                {entry.funFacts.map((fact, i) => (
                  <li key={i} className="text-sm text-foreground/70 font-body leading-relaxed flex gap-2">
                    <span className={cn("mt-1.5 w-1.5 h-1.5 rounded-full shrink-0", bulletColor)} />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex gap-2">
            <button
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-display tracking-wide transition-all duration-200 flex-1 md:flex-none justify-center md:justify-start",
                buttonClass,
                copied && "opacity-80"
              )}
              onClick={handleAddToCalendar}
            >
              {copied ? <Check className="w-4 h-4" /> : <CalendarPlus className="w-4 h-4" />}
              {copied ? "Downloaded!" : "Add to Calendar"}
            </button>
            <button
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-display tracking-wide transition-all duration-200 flex-1 md:flex-none justify-center md:justify-start",
                buttonClass,
                shared && "opacity-80"
              )}
              onClick={handleShare}
            >
              {shared ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
              {shared ? "Copied!" : "Share"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpandedCard;
