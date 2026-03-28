import { cn } from "@/lib/utils";

interface StatBarProps {
  label: string;
  value: number;
  colorIndex: number;
}

const colorClasses = [
  "bg-stat-1",
  "bg-stat-2",
  "bg-stat-3",
];

const StatBar = ({ label, value, colorIndex }: StatBarProps) => {
  return (
    <div className="flex flex-col gap-0.5">
      <div className="flex justify-between text-[10px] font-display tracking-wider">
        <span className="text-foreground/70">{label}</span>
        <span className="text-foreground/50">{value}</span>
      </div>
      <div className="h-1.5 rounded-full bg-background/60 backdrop-blur-sm overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-700", colorClasses[colorIndex % 3])}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
};

export default StatBar;
