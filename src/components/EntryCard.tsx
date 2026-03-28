import { CalendarEntry } from "@/data/calendarData";
import { cn } from "@/lib/utils";
import { User, Zap } from "lucide-react";

interface EntryCardProps {
  entry: CalendarEntry;
  onClick: () => void;
  isRunescape?: boolean;
}

const EntryCard = ({ entry, onClick, isRunescape }: EntryCardProps) => {
  const isFiction = entry.category === "fiction";

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left px-1.5 py-0.5 rounded text-xs truncate transition-all duration-200 flex items-center gap-1",
        "hover:scale-[1.02] cursor-pointer",
        isRunescape
          ? "bg-[hsl(42,75%,55%,0.15)] text-[hsl(var(--rs-gold))] hover:bg-[hsl(42,75%,55%,0.25)] border border-[hsl(var(--rs-stone)/0.4)]"
          : (isFiction
              ? "bg-fiction/15 text-fiction hover:bg-fiction/25"
              : "bg-nonfiction/15 text-nonfiction hover:bg-nonfiction/25")
      )}
    >
      {entry.type === "character" ? (
        <User className="w-3 h-3 shrink-0" />
      ) : (
        <Zap className="w-3 h-3 shrink-0" />
      )}
      <span className="truncate">{entry.name}</span>
    </button>
  );
};

export default EntryCard;
