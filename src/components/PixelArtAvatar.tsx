interface PixelArtAvatarProps {
  characterType: string;
  size?: number;
  className?: string;
}

const GandalfSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: "pixelated" }}>
    <defs>
      <g id="gandalf_torso">
        <rect x="6" y="3.5" width="4" height="3" fill="#d4a373" />
        <rect x="6.5" y="4.5" width="1" height="1" fill="#2d3436" />
        <rect x="8.5" y="4.5" width="1" height="1" fill="#2d3436" />
        <rect x="6" y="0.5" width="4" height="2" fill="#7f8c8d" />
        <rect x="7" y="0" width="2" height="0.5" fill="#7f8c8d" />
        <rect x="5" y="2.5" width="6" height="1" fill="#7f8c8d" />
        <rect x="5" y="6.5" width="6" height="2" fill="#bdc3c7" />
        <rect x="6" y="8.5" width="4" height="1.5" fill="#bdc3c7" />
        <rect x="4" y="8" width="8" height="3" fill="#57606f" />
        <rect x="3" y="8" width="1" height="2" fill="#57606f" />
        <rect x="12" y="8" width="1" height="2" fill="#57606f" />
        <rect x="7" y="9.5" width="2" height="1.5" fill="white" opacity="0.3" />
      </g>
      <g id="gandalf_set_a">
        <rect x="2" y="3.5" width="1" height="10.5" fill="#8e6e46" />
        <rect x="2" y="3.5" width="1" height="1" fill="#3498db" />
        <rect x="3" y="10" width="1.2" height="1" fill="#bdc3c7" />
        <rect x="5.5" y="11" width="2" height="3.5" fill="#2f3542" />
        <rect x="5.5" y="14.5" width="2" height="0.5" fill="#8e6e46" />
      </g>
      <g id="gandalf_set_b">
        <rect x="12" y="9.5" width="1.2" height="2.5" fill="#bdc3c7" />
        <rect x="12" y="11.5" width="1.2" height="0.5" fill="#d4a373" />
        <rect x="8.5" y="11" width="2" height="3.5" fill="#2f3542" />
        <rect x="8.5" y="14.5" width="2" height="0.5" fill="#8e6e46" />
      </g>
    </defs>
    <rect x="4" y="15" width="8" height="0.5" fill="black" opacity="0.1" />
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 -1; 0 0" dur="0.6s" repeatCount="indefinite" />
      <use href="#gandalf_set_a" />
    </g>
    <g transform="translate(0, -1)">
      <animateTransform attributeName="transform" type="translate" values="0 -1; 0 0; 0 -1" dur="0.6s" repeatCount="indefinite" />
      <use href="#gandalf_set_b" />
    </g>
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 0.2; 0 0" dur="0.3s" repeatCount="indefinite" />
      <use href="#gandalf_torso" />
    </g>
  </svg>
);

const MysterySVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: "pixelated" }}>
    <defs>
      <g id="mystery_torso">
        <rect x="6" y="4" width="4" height="2" fill="#2d2d2d" />
        <rect x="7" y="5" width="0.5" height="0.5" fill="#666" />
        <rect x="8.5" y="5" width="0.5" height="0.5" fill="#666" />
        <rect x="5" y="1" width="6" height="3" fill="#1a1a1a" />
        <rect x="6" y="0" width="4" height="1" fill="#1a1a1a" />
        <rect x="4" y="6" width="8" height="5" fill="#1a1a1a" />
        <rect x="3" y="7" width="1" height="3" fill="#1a1a1a" />
        <rect x="12" y="7" width="1" height="3" fill="#1a1a1a" />
      </g>
      <g id="mystery_set_a">
        <rect x="5.5" y="11" width="2" height="3.5" fill="#111" />
        <rect x="5.5" y="14.5" width="2" height="0.5" fill="#333" />
        <rect x="3" y="9" width="1.2" height="2" fill="#1a1a1a" />
      </g>
      <g id="mystery_set_b">
        <rect x="8.5" y="11" width="2" height="3.5" fill="#111" />
        <rect x="8.5" y="14.5" width="2" height="0.5" fill="#333" />
        <rect x="12" y="9" width="1.2" height="2" fill="#1a1a1a" />
      </g>
    </defs>
    <rect x="4" y="15" width="8" height="0.5" fill="black" opacity="0.1" />
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 -1; 0 0" dur="0.6s" repeatCount="indefinite" />
      <use href="#mystery_set_a" />
    </g>
    <g transform="translate(0, -1)">
      <animateTransform attributeName="transform" type="translate" values="0 -1; 0 0; 0 -1" dur="0.6s" repeatCount="indefinite" />
      <use href="#mystery_set_b" />
    </g>
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 0.2; 0 0" dur="0.3s" repeatCount="indefinite" />
      <use href="#mystery_torso" />
    </g>
  </svg>
);

const characterMap: Record<string, () => JSX.Element> = {
  gandalf: GandalfSVG,
};

const PixelArtAvatar = ({ characterType, size = 128, className = "" }: PixelArtAvatarProps) => {
  const Character = characterMap[characterType.toLowerCase()] || MysterySVG;

  return (
    <div
      className={`inline-block ${className}`}
      style={{
        width: size,
        height: size,
        imageRendering: "pixelated",
        background: "hsl(var(--rs-stone-dark))",
        borderRadius: 8,
        overflow: "hidden",
      }}
    >
      <Character />
    </div>
  );
};

export default PixelArtAvatar;
