import { cn } from "@/lib/utils";

export type ViewMode = "week" | "month";

interface ViewToggleProps {
  value: ViewMode;
  onChange: (mode: ViewMode) => void;
}

const ViewToggle = ({ value, onChange }: ViewToggleProps) => {
  return (
    <div className="flex items-center gap-1 rounded-lg bg-secondary p-1">
      <button
        onClick={() => onChange("week")}
        className={cn(
          "px-3 py-1.5 rounded-md text-sm font-display tracking-wider transition-all duration-200",
          value === "week"
            ? "bg-foreground/15 text-foreground shadow-md"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Week
      </button>
      <button
        onClick={() => onChange("month")}
        className={cn(
          "px-3 py-1.5 rounded-md text-sm font-display tracking-wider transition-all duration-200",
          value === "month"
            ? "bg-foreground/15 text-foreground shadow-md"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Month
      </button>
    </div>
  );
};

export default ViewToggle;
