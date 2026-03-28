import { CalendarEntry } from "@/data/calendarData";
import { cn } from "@/lib/utils";
import { X, CalendarPlus, User, Zap } from "lucide-react";
import StatBar from "./StatBar";

interface ExpandedCardProps {
  entry: CalendarEntry;
  onClose: () => void;
}

const ExpandedCard = ({ entry, onClose }: ExpandedCardProps) => {
  const isFiction = entry.category === "fiction";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "relative w-full max-w-lg rounded-xl border overflow-hidden animate-fade-in",
          "bg-card",
          isFiction ? "border-fiction/30 card-glow-fiction" : "border-nonfiction/30 card-glow-nonfiction"
        )}
      >
        {/* Placeholder image */}
        <div className={cn(
          "w-full h-48 flex items-center justify-center",
          isFiction ? "bg-fiction/10" : "bg-nonfiction/10"
        )}>
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            {entry.type === "character" ? <User className="w-16 h-16" /> : <Zap className="w-16 h-16" />}
            <span className="text-sm font-body italic">Image placeholder</span>
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1.5 rounded-full bg-background/60 backdrop-blur-sm text-foreground hover:bg-background/80 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Stats overlay top-right */}
        <div className="absolute top-14 right-3 flex flex-col gap-2 w-32">
          {entry.stats.map((stat, i) => (
            <StatBar key={stat.label} label={stat.label} value={stat.value} colorIndex={i} />
          ))}
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <span className={cn(
                "text-xs font-display uppercase tracking-widest",
                isFiction ? "text-fiction" : "text-nonfiction"
              )}>
                {entry.type === "character" ? "Character" : "Event"} · {entry.category === "fiction" ? "Fiction" : "Historical"}
              </span>
              <h2 className="text-2xl font-display text-foreground mt-1">{entry.name}</h2>
              <p className="text-sm text-muted-foreground font-body">
                {new Date(2024, entry.month - 1, entry.day).toLocaleDateString("en-US", { month: "long", day: "numeric" })}
              </p>
            </div>
          </div>

          <p className="text-foreground/80 font-body leading-relaxed mb-4">
            {entry.description}
          </p>

          {/* Import to calendar button */}
          <button
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-display tracking-wide transition-all duration-200",
              "border",
              isFiction
                ? "border-fiction/40 text-fiction hover:bg-fiction/10"
                : "border-nonfiction/40 text-nonfiction hover:bg-nonfiction/10"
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
