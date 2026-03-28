import { useMemo } from "react";

interface MagicalBackgroundProps {
  variant: "fiction" | "nonfiction";
}

const MagicalBackground = ({ variant }: MagicalBackgroundProps) => {
  const particles = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 4,
      delay: Math.random() * 5,
      duration: 4 + Math.random() * 4,
    }));
  }, []);

  const runes = useMemo(() => {
    const runeChars = variant === "fiction"
      ? ["✦", "◆", "⟡", "⬡", "✧", "⊛"]
      : ["⚜", "☥", "⊕", "✠", "◈", "⟐"];
    return Array.from({ length: 6 }, (_, i) => ({
      id: i,
      char: runeChars[i % runeChars.length],
      x: 10 + Math.random() * 80,
      y: 10 + Math.random() * 80,
      delay: Math.random() * 6,
      duration: 6 + Math.random() * 4,
      size: 10 + Math.random() * 14,
    }));
  }, [variant]);

  const particleColor = variant === "fiction"
    ? "hsl(195 80% 60%)"
    : "hsl(42 85% 55%)";

  const runeColor = variant === "fiction"
    ? "hsl(38 75% 65% / 0.2)"
    : "hsl(var(--rs-gold) / 0.15)";

  return (
    <div className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none ken-burns-bg">
      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: variant === "fiction"
            ? "radial-gradient(ellipse at 30% 20%, hsl(195 40% 20% / 0.5) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, hsl(260 30% 18% / 0.4) 0%, transparent 50%)"
            : "radial-gradient(ellipse at 30% 20%, hsl(35 40% 22% / 0.5) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, hsl(25 30% 15% / 0.4) 0%, transparent 50%)",
        }}
      />

      {/* Floating particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: particleColor,
            animation: `float-particle ${p.duration}s ease-in-out ${p.delay}s infinite`,
            filter: `blur(${p.size > 4 ? 1 : 0}px)`,
          }}
        />
      ))}

      {/* Drifting runes */}
      {runes.map((r) => (
        <div
          key={r.id}
          className="absolute font-display select-none"
          style={{
            left: `${r.x}%`,
            top: `${r.y}%`,
            fontSize: r.size,
            color: runeColor,
            animation: `drift-rune ${r.duration}s ease-in-out ${r.delay}s infinite`,
          }}
        >
          {r.char}
        </div>
      ))}
    </div>
  );
};

export default MagicalBackground;
