import { cn } from "@/lib/utils";
import { Category } from "@/data/calendarData";

interface CategoryToggleProps {
  value: Category;
  onChange: (cat: Category) => void;
  isRunescape?: boolean;
}

const CategoryToggle = ({ value, onChange, isRunescape }: CategoryToggleProps) => {
  return (
    <div className={cn(
      "flex items-center gap-1 rounded-lg p-1",
      isRunescape ? "rs-card" : "bg-secondary"
    )}>
      <button
        onClick={() => onChange("fiction")}
        className={cn(
          "px-4 py-1.5 rounded-md text-sm font-display tracking-wider transition-all duration-200",
          isRunescape
            ? (value === "fiction"
                ? "rs-parchment font-bold shadow-md"
                : "text-muted-foreground hover:text-foreground")
            : (value === "fiction"
                ? "bg-fiction text-fiction-foreground shadow-md"
                : "text-muted-foreground hover:text-foreground")
        )}
      >
        Fiction
      </button>
      <button
        onClick={() => onChange("nonfiction")}
        className={cn(
          "px-4 py-1.5 rounded-md text-sm font-display tracking-wider transition-all duration-200",
          value === "nonfiction"
            ? "bg-nonfiction text-nonfiction-foreground shadow-md"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Historical
      </button>
      <button
        onClick={() => onChange("both")}
        className={cn(
          "px-4 py-1.5 rounded-md text-sm font-display tracking-wider transition-all duration-200",
          value === "both"
            ? "bg-accent text-accent-foreground shadow-md"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Both
      </button>
    </div>
  );
};

export default CategoryToggle;
