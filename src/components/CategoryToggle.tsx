import { useState } from "react";
import { cn } from "@/lib/utils";
import { Category } from "@/data/calendarData";

interface CategoryToggleProps {
  value: Category;
  onChange: (cat: Category) => void;
}

const CategoryToggle = ({ value, onChange }: CategoryToggleProps) => {
  return (
    <div className="flex items-center gap-1 rounded-lg bg-secondary p-1">
      <button
        onClick={() => onChange("fiction")}
        className={cn(
          "px-4 py-1.5 rounded-md text-sm font-display tracking-wider transition-all duration-200",
          value === "fiction"
            ? "bg-fiction text-fiction-foreground shadow-md"
            : "text-muted-foreground hover:text-foreground"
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
