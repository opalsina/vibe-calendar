import { CalendarEntry } from "@/data/calendarData";
import { cn } from "@/lib/utils";
import { User, Zap, Sparkles } from "lucide-react";

interface EntryCardProps {
  entry: CalendarEntry;
  onClick: () => void;
}

const EntryCard = ({ entry, onClick }: EntryCardProps) => {
  const isNonfiction = entry.category === "nonfiction";

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left px-1.5 py-0.5 rounded text-xs truncate transition-all duration-200 flex items-center gap-1 hover:scale-[1.02] cursor-pointer border",
        entry.legendary
          ? "legendary-shimmer bg-gradient-to-r from-amber-500/10 to-purple-500/10 text-amber-300"
          : isNonfiction
            ? "border-[hsl(var(--rs-stone)/0.4)] bg-[hsl(175,60%,45%,0.15)] text-[hsl(var(--rs-teal))] hover:bg-[hsl(175,60%,45%,0.25)]"
            : "border-[hsl(var(--rs-stone)/0.4)] bg-[hsl(42,75%,55%,0.15)] text-[hsl(var(--rs-gold))] hover:bg-[hsl(42,75%,55%,0.25)]"
      )}
    >
      {entry.legendary ? (
        <Sparkles className="w-3 h-3 shrink-0 text-amber-400" />
      ) : entry.type === "character" ? (
        <User className="w-3 h-3 shrink-0" />
      ) : (
        <Zap className="w-3 h-3 shrink-0" />
      )}
      <span className="truncate">{entry.name}</span>
    </button>
  );
};

export default EntryCard;
