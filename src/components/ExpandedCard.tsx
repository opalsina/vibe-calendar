import { CalendarEntry } from "@/data/calendarData";
import { cn } from "@/lib/utils";
import { X, CalendarPlus, User, Zap, Sparkles } from "lucide-react";
import StatBar from "./StatBar";

interface ExpandedCardProps {
  entry: CalendarEntry;
  onClose: () => void;
  isRunescape?: boolean;
}

const ExpandedCard = ({ entry, onClose, isRunescape }: ExpandedCardProps) => {
  const isFiction = entry.category === "fiction";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-background/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "relative w-full max-h-[90vh] md:max-w-lg rounded-t-xl md:rounded-xl overflow-y-auto animate-fade-in",
          isRunescape
            ? "rs-card rs-stone-frame"
            : cn(
                "bg-card border",
                isFiction ? "border-fiction/30 card-glow-fiction" : "border-nonfiction/30 card-glow-nonfiction"
              )
        )}
      >
        {/* Image + Stats side by side */}
        <div className="flex gap-3 p-4">
          <div className={cn(
            "w-1/2 aspect-square rounded-lg flex items-center justify-center shrink-0",
            isRunescape
              ? "bg-[hsl(30,18%,16%)] border border-[hsl(var(--rs-stone))]"
              : (isFiction ? "bg-fiction/10" : "bg-nonfiction/10")
          )}>
            {entry.gif ? (
              <img src={entry.gif} alt={entry.name} className="h-full w-full object-contain rounded-lg" />
            ) : entry.image ? (
              <img src={entry.image} alt={entry.name} className="h-full w-full object-contain rounded-lg" />
            ) : (
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                {entry.type === "character" ? <User className="w-10 h-10 md:w-12 md:h-12" /> : <Zap className="w-10 h-10 md:w-12 md:h-12" />}
                <span className="text-[10px] md:text-xs font-body italic">GIF placeholder</span>
              </div>
            )}
          </div>
          <div className="flex-1 flex flex-col gap-2 justify-center">
            {entry.stats.map((stat, i) => (
              <StatBar key={stat.label} label={stat.label} value={stat.value} colorIndex={i} />
            ))}
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className={cn(
            "absolute top-3 right-3 p-1.5 rounded-full transition-colors",
            isRunescape
              ? "bg-[hsl(30,18%,22%)] border border-[hsl(var(--rs-stone))] text-[hsl(var(--rs-gold))] hover:bg-[hsl(30,18%,28%)]"
              : "bg-background/60 backdrop-blur-sm text-foreground hover:bg-background/80"
          )}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Content */}
        <div className="p-4 md:p-5">
          <div className="mb-3">
            <span className={cn(
              "text-xs font-display uppercase tracking-widest",
              isRunescape ? "rs-gold-text" : (isFiction ? "text-fiction" : "text-nonfiction")
            )}>
              {entry.type === "character" ? "Character" : "Event"} · {entry.category === "fiction" ? "Fiction" : "Historical"}
            </span>
            <h2 className={cn(
              "text-xl md:text-2xl font-display mt-1",
              isRunescape ? "rs-gold-text" : "text-foreground"
            )}>{entry.name}</h2>
            <p className="text-sm text-muted-foreground font-body">
              {new Date(2024, entry.month - 1, entry.day).toLocaleDateString("en-US", { month: "long", day: "numeric" })}
            </p>
          </div>

          <p className={cn(
            "text-sm md:text-base font-body leading-relaxed mb-4",
            isRunescape ? "text-foreground/90" : "text-foreground/80"
          )}>
            {entry.description}
          </p>

          {entry.funFacts && entry.funFacts.length > 0 && (
            <div className="mb-4">
              <h3 className={cn(
                "flex items-center gap-1.5 text-sm font-display uppercase tracking-widest mb-2",
                isRunescape ? "rs-gold-text" : (isFiction ? "text-fiction" : "text-nonfiction")
              )}>
                <Sparkles className="w-3.5 h-3.5" />
                Fun Facts
              </h3>
              <ul className="space-y-1.5">
                {entry.funFacts.map((fact, i) => (
                  <li key={i} className="text-sm text-foreground/70 font-body leading-relaxed flex gap-2">
                    <span className={cn(
                      "mt-1.5 w-1.5 h-1.5 rounded-full shrink-0",
                      isRunescape ? "bg-[hsl(var(--rs-gold)/0.6)]" : (isFiction ? "bg-fiction/60" : "bg-nonfiction/60")
                    )} />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-display tracking-wide transition-all duration-200 w-full md:w-auto justify-center md:justify-start",
              isRunescape
                ? "rs-button"
                : cn(
                    "border",
                    isFiction
                      ? "border-fiction/40 text-fiction hover:bg-fiction/10"
                      : "border-nonfiction/40 text-nonfiction hover:bg-nonfiction/10"
                  )
            )}
            onClick={() => {/* .ics export – future feature */}}
          >
            <CalendarPlus className="w-4 h-4" />
            Add to Calendar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExpandedCard;
