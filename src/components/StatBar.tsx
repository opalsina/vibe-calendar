import { cn } from "@/lib/utils";

interface StatBarProps {
  label: string;
  value: number;
  colorIndex: number;
}

const barColors = [
  { fill: "bg-[hsl(0,72%,55%)]", border: "border-[hsl(0,50%,35%)]", track: "bg-[hsl(40,30%,90%)]" },
  { fill: "bg-[hsl(35,85%,55%)]", border: "border-[hsl(35,60%,35%)]", track: "bg-[hsl(40,30%,90%)]" },
  { fill: "bg-[hsl(45,80%,55%)]", border: "border-[hsl(45,60%,35%)]", track: "bg-[hsl(40,30%,90%)]" },
];

const StatBar = ({ label, value, colorIndex }: StatBarProps) => {
  const colors = barColors[colorIndex % 3];

  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[10px] font-display tracking-wider text-foreground/70">{label}</span>
      <div className={cn(
        "h-4 rounded-sm border-2 overflow-hidden relative",
        colors.border,
        colors.track
      )}>
        <div
          className={cn(
            "h-full transition-all duration-700 rounded-sm",
            colors.fill
          )}
          style={{ width: `${value}%` }}
        />
        <span className="absolute inset-0 flex items-center justify-end pr-1.5 text-[9px] font-display text-foreground/60">
          {value}
        </span>
      </div>
    </div>
  );
};

export default StatBar;
