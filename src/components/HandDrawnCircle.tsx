const HandDrawnCircle = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M60 10 C90 8, 112 25, 114 55 C116 80, 98 108, 65 112 C35 115, 8 95, 6 62 C4 32, 25 12, 55 10"
      stroke="hsl(0, 75%, 50%)"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
      style={{
        filter: "url(#hand-drawn-wobble)",
      }}
    />
    <defs>
      <filter id="hand-drawn-wobble">
        <feTurbulence type="turbulence" baseFrequency="0.03" numOctaves="3" seed="5" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  </svg>
);

export default HandDrawnCircle;
