import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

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
        <motion.div
          className={cn("h-full rounded-sm", colors.fill)}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, delay: colorIndex * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
        <motion.span
          className="absolute inset-0 flex items-center justify-end pr-1.5 text-[9px] font-display text-foreground/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.6 + colorIndex * 0.15 }}
        >
          {value}
        </motion.span>
      </div>
    </div>
  );
};

export default StatBar;
