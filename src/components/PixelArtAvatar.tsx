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

const SherlockSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: "pixelated" }}>
    <defs>
      <g id="sherlock_torso">
        <rect x="6" y="3.5" width="4" height="3" fill="#d4a373" />
        <rect x="6.5" y="4.5" width="1" height="1" fill="#2d3436" />
        <rect x="8.5" y="4.5" width="1" height="1" fill="#2d3436" />
        <rect x="9.5" y="6" width="1" height="0.5" fill="#533927" />
        <rect x="10.5" y="5.5" width="0.5" height="1" fill="#533927" />
        <rect x="5" y="2" width="6" height="2" fill="#8d6e63" />
        <rect x="4.5" y="3.5" width="7" height="0.5" fill="#8d6e63" />
        <rect x="7.5" y="1.5" width="1" height="1" fill="#5d4037" />
        <rect x="4" y="7.5" width="8" height="4" fill="#a1887f" />
        <rect x="5" y="8" width="6" height="3" fill="#8d6e63" opacity="0.4" />
        <rect x="3" y="7.5" width="1" height="2" fill="#a1887f" />
        <rect x="12" y="7.5" width="1" height="2" fill="#a1887f" />
        <rect x="7.5" y="7.5" width="1" height="4" fill="#5d4037" opacity="0.3" />
      </g>
      <g id="sherlock_set_a">
        <rect x="2" y="9" width="1.5" height="0.5" fill="#5d4037" />
        <circle cx="1.5" cy="8.5" r="1.2" fill="#bdc3c7" stroke="#2d3436" strokeWidth="0.3" />
        <rect x="3" y="9.5" width="1.2" height="2" fill="#a1887f" />
        <rect x="5.5" y="11.5" width="2" height="3" fill="#2d3436" />
        <rect x="5.5" y="14.5" width="2" height="0.5" fill="black" />
      </g>
      <g id="sherlock_set_b">
        <rect x="11.8" y="9.5" width="1.2" height="2.5" fill="#a1887f" />
        <rect x="11.8" y="11.5" width="1.2" height="0.5" fill="#d4a373" />
        <rect x="8.5" y="11.5" width="2" height="3" fill="#2d3436" />
        <rect x="8.5" y="14.5" width="2" height="0.5" fill="black" />
      </g>
    </defs>
    <rect x="4" y="15" width="8" height="0.5" fill="black" opacity="0.1" />
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 -1; 0 0" dur="0.6s" repeatCount="indefinite" />
      <use href="#sherlock_set_a" />
    </g>
    <g transform="translate(0, -1)">
      <animateTransform attributeName="transform" type="translate" values="0 -1; 0 0; 0 -1" dur="0.6s" repeatCount="indefinite" />
      <use href="#sherlock_set_b" />
    </g>
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 0.2; 0 0" dur="0.3s" repeatCount="indefinite" />
      <use href="#sherlock_torso" />
    </g>
  </svg>
);

const CleopatraSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: "pixelated" }}>
    <defs>
      <g id="cleopatra_torso">
        <rect x="6" y="3.5" width="4" height="3" fill="#e0ac69" />
        <rect x="6.5" y="4.5" width="1" height="1" fill="#2d3436" />
        <rect x="8.5" y="4.5" width="1" height="1" fill="#2d3436" />
        <rect x="6.5" y="5.5" width="1" height="0.3" fill="black" opacity="0.6" />
        <rect x="8.5" y="5.5" width="1" height="0.3" fill="black" opacity="0.6" />
        <rect x="7" y="6" width="2" height="0.3" fill="#bc8a5f" />
        <rect x="5" y="1.5" width="6" height="2" fill="black" />
        <rect x="4.5" y="3.5" width="1" height="5" fill="black" />
        <rect x="10.5" y="3.5" width="1" height="5" fill="black" />
        <rect x="5" y="3" width="6" height="0.5" fill="#f1c40f" />
        <rect x="7.5" y="1.5" width="1" height="1.5" fill="#f1c40f" />
        <rect x="7.5" y="1" width="1" height="0.5" fill="#e74c3c" />
        <rect x="4" y="7.5" width="8" height="4.5" fill="white" />
        <rect x="3" y="7.5" width="1" height="2" fill="white" />
        <rect x="12" y="7.5" width="1" height="2" fill="white" />
        <rect x="5" y="7.5" width="6" height="1.5" fill="#f1c40f" />
        <rect x="5.5" y="8" width="0.5" height="1" fill="#3498db" />
        <rect x="7.7" y="8" width="0.5" height="1" fill="#e74c3c" />
        <rect x="9.9" y="8" width="0.5" height="1" fill="#3498db" />
        <rect x="7.7" y="7" width="0.5" height="0.5" fill="#f1c40f" />
      </g>
      <g id="cleopatra_set_a">
        <rect x="2" y="5.5" width="0.5" height="8.5" fill="#f1c40f" />
        <rect x="1.5" y="5.5" width="1.5" height="1.5" fill="#f1c40f" />
        <rect x="1.7" y="6" width="1.1" height="0.5" fill="#bdc3c7" opacity="0.3" />
        <rect x="3" y="9.5" width="1.2" height="2" fill="white" />
        <rect x="3" y="11" width="1.2" height="0.5" fill="#e0ac69" />
        <rect x="5.5" y="11.5" width="2" height="3" fill="#e0ac69" />
        <rect x="5.5" y="14.5" width="2" height="0.5" fill="#f1c40f" />
      </g>
      <g id="cleopatra_set_b">
        <rect x="11.8" y="9.5" width="1.2" height="2.5" fill="white" />
        <rect x="11.8" y="11.5" width="1.2" height="0.5" fill="#e0ac69" />
        <rect x="11.8" y="10.5" width="1.2" height="0.3" fill="#f1c40f" />
        <rect x="8.5" y="11.5" width="2" height="3" fill="#e0ac69" />
        <rect x="8.5" y="14.5" width="2" height="0.5" fill="#f1c40f" />
      </g>
    </defs>
    <rect x="4" y="15" width="8" height="0.5" fill="black" opacity="0.1" />
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 -1; 0 0" dur="0.6s" repeatCount="indefinite" />
      <use href="#cleopatra_set_a" />
    </g>
    <g transform="translate(0, -1)">
      <animateTransform attributeName="transform" type="translate" values="0 -1; 0 0; 0 -1" dur="0.6s" repeatCount="indefinite" />
      <use href="#cleopatra_set_b" />
    </g>
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 0.2; 0 0" dur="0.3s" repeatCount="indefinite" />
      <use href="#cleopatra_torso" />
    </g>
  </svg>
);

const AstronautSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: "pixelated", background: "#000" }}>
    <defs>
      <g id="astronaut_torso">
        <rect x="5" y="1" width="6" height="5" fill="#ecf0f1" />
        <rect x="5.5" y="4.5" width="5" height="1" fill="#bdc3c7" />
        <rect x="6" y="2" width="4" height="2.5" fill="#f39c12" />
        <rect x="6.5" y="2.5" width="1" height="1" fill="white" opacity="0.3" />
        <rect x="4" y="6" width="8" height="5" fill="#ecf0f1" />
        <rect x="3" y="6" width="1" height="3" fill="#ecf0f1" />
        <rect x="12" y="6" width="1" height="3" fill="#ecf0f1" />
        <rect x="3" y="5" width="1" height="5" fill="#bdc3c7" />
        <rect x="12" y="5" width="1" height="5" fill="#bdc3c7" />
        <rect x="4" y="5" width="8" height="1" fill="#bdc3c7" />
        <rect x="7" y="5.5" width="2" height="0.5" fill="#e74c3c" opacity="0.7" />
        <rect x="6.5" y="7" width="3" height="2" fill="#7f8c8d" />
        <rect x="7" y="7.5" width="0.5" height="0.5" fill="#e74c3c" />
        <rect x="8.5" y="7.5" width="0.5" height="0.5" fill="#3498db" />
      </g>
      <g id="astronaut_set_a">
        <rect x="2" y="5" width="0.5" height="10" fill="#7f8c8d" />
        <rect x="0.5" y="5" width="1.5" height="3" fill="#e74c3c" />
        <rect x="0.5" y="5" width="0.7" height="1.5" fill="#2980b9" />
        <rect x="0.7" y="5.5" width="0.2" height="0.2" fill="white" />
        <rect x="0.5" y="6.5" width="1.5" height="0.3" fill="white" />
        <rect x="0.5" y="7.5" width="1.5" height="0.3" fill="white" />
        <rect x="0.5" y="5" width="1.5" height="3" fill="white">
          <animate attributeName="opacity" values="0;0.5;0" dur="2s" repeatCount="indefinite" />
        </rect>
        <rect x="3" y="8" width="1.2" height="2" fill="#ecf0f1" />
        <rect x="3" y="9.5" width="1.2" height="1" fill="#bdc3c7" />
        <rect x="5.5" y="11" width="2" height="3.5" fill="#ecf0f1" />
        <rect x="5.5" y="14.5" width="2" height="0.5" fill="#bdc3c7" />
      </g>
      <g id="astronaut_set_b">
        <rect x="11.8" y="8" width="1.2" height="3" fill="#ecf0f1" />
        <rect x="11.8" y="10.5" width="1.2" height="1" fill="#bdc3c7" />
        <rect x="8.5" y="11" width="2" height="3.5" fill="#ecf0f1" />
        <rect x="8.5" y="14.5" width="2" height="0.5" fill="#bdc3c7" />
      </g>
    </defs>
    <rect x="0" y="14" width="16" height="2" fill="#7f8c8d" />
    <rect x="2" y="14.5" width="0.5" height="0.5" fill="white" opacity="0.3" />
    <rect x="12" y="15" width="0.5" height="0.5" fill="white" opacity="0.2" />
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 -1; 0 0" dur="0.6s" repeatCount="indefinite" />
      <use href="#astronaut_set_a" />
    </g>
    <g transform="translate(0, -1)">
      <animateTransform attributeName="transform" type="translate" values="0 -1; 0 0; 0 -1" dur="0.6s" repeatCount="indefinite" />
      <use href="#astronaut_set_b" />
    </g>
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 0.2; 0 0" dur="0.3s" repeatCount="indefinite" />
      <use href="#astronaut_torso" />
    </g>
    <circle cx="2" cy="2" r="0.1" fill="white">
      <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite" />
    </circle>
    <circle cx="14" cy="4" r="0.1" fill="white">
      <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
    </circle>
  </svg>
);

const TeslaSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: "pixelated" }}>
    <defs>
      <g id="tesla_torso">
        <rect x="6" y="2.5" width="4" height="4" fill="#d4a373" />
        <rect x="6.5" y="3.5" width="1" height="1" fill="#2d3436" />
        <rect x="8.5" y="3.5" width="1" height="1" fill="#2d3436" />
        <rect x="6" y="5.5" width="4" height="0.5" fill="#2d3436" />
        <rect x="5.5" y="1.5" width="5" height="1.5" fill="#2d3436" />
        <rect x="7.8" y="1.5" width="0.4" height="1" fill="#4a4a4a" />
        <rect x="4" y="6.5" width="8" height="5" fill="#2c3e50" />
        <rect x="7" y="6.5" width="2" height="4" fill="#ecf0f1" />
        <rect x="7.5" y="7.5" width="1" height="1" fill="#2d3436" />
        <rect x="3" y="6.5" width="1" height="2.5" fill="#2c3e50" />
        <rect x="12" y="6.5" width="1" height="2.5" fill="#2c3e50" />
      </g>
      <g id="tesla_set_a">
        <rect x="2.5" y="7.5" width="1" height="1" fill="#bdc3c7" />
        <rect x="2" y="6" width="2" height="2" fill="#f1c40f">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="1s" repeatCount="indefinite" />
        </rect>
        <rect x="3" y="9" width="1.2" height="2.5" fill="#2c3e50" />
        <rect x="5.5" y="11.5" width="2" height="3.5" fill="#2d3436" />
        <rect x="5.5" y="14.5" width="2" height="0.5" fill="black" />
      </g>
      <g id="tesla_set_b">
        <rect x="11.8" y="9" width="1.2" height="2.5" fill="#2c3e50" />
        <rect x="11.8" y="11" width="1.2" height="0.5" fill="#d4a373" />
        <rect x="8.5" y="11.5" width="2" height="3.5" fill="#2d3436" />
        <rect x="8.5" y="14.5" width="2" height="0.5" fill="black" />
      </g>
    </defs>
    <rect x="4" y="15" width="8" height="0.5" fill="black" opacity="0.2" />
    <rect x="13" y="5" width="0.3" height="1" fill="#3498db">
      <animate attributeName="opacity" values="0;1;0" dur="0.5s" repeatCount="indefinite" />
    </rect>
    <rect x="2" y="12" width="1" height="0.3" fill="#3498db">
      <animate attributeName="opacity" values="0;1;0" dur="0.8s" repeatCount="indefinite" />
    </rect>
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 -1; 0 0" dur="0.6s" repeatCount="indefinite" />
      <use href="#tesla_set_a" />
    </g>
    <g transform="translate(0, -1)">
      <animateTransform attributeName="transform" type="translate" values="0 -1; 0 0; 0 -1" dur="0.6s" repeatCount="indefinite" />
      <use href="#tesla_set_b" />
    </g>
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 0.2; 0 0" dur="0.3s" repeatCount="indefinite" />
      <use href="#tesla_torso" />
    </g>
  </svg>
);

const HelmsDeepSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: "pixelated", background: "#0a101f" }}>
    <defs>
      <g id="helmsdeep_bg">
        <path d="M0 6 L3 3 L6 5 L9 2 L12 4 L16 1 V14 H0 Z" fill="#050810" />
        <rect x="0" y="11" width="16" height="3" fill="#34495e" />
        <rect x="0" y="10" width="1" height="1" fill="#34495e" />
        <rect x="3" y="10" width="2" height="1" fill="#34495e" />
        <rect x="7" y="10" width="1" height="1" fill="#34495e" />
        <rect x="11" y="10" width="2" height="1" fill="#34495e" />
        <rect x="15" y="10" width="1" height="1" fill="#34495e" />
        <rect x="1" y="11" width="0.5" height="3" fill="#2c3e50" opacity="0.4" />
        <rect x="5" y="11" width="0.5" height="3" fill="#2c3e50" opacity="0.4" />
        <rect x="9" y="11" width="0.5" height="3" fill="#2c3e50" opacity="0.4" />
        <rect x="13" y="11" width="0.5" height="3" fill="#2c3e50" opacity="0.4" />
        <g>
          <rect x="2" y="1" width="0.3" height="1.5" fill="#3498db" opacity="0.6" />
          <rect x="6" y="0" width="0.3" height="1.5" fill="#3498db" opacity="0.6" />
          <rect x="10" y="2" width="0.3" height="1.5" fill="#3498db" opacity="0.6" />
          <rect x="14" y="1" width="0.3" height="1.5" fill="#3498db" opacity="0.6" />
          <rect x="4" y="4" width="0.3" height="1.5" fill="#3498db" opacity="0.6" />
          <rect x="8" y="3" width="0.3" height="1.5" fill="#3498db" opacity="0.6" />
          <rect x="12" y="5" width="0.3" height="1.5" fill="#3498db" opacity="0.6" />
          <animateTransform attributeName="transform" type="translate" values="1 -1; -1 1; 1 -1" dur="0.1s" repeatCount="indefinite" />
        </g>
      </g>
      <g id="rohirrim_torso">
        <rect x="6" y="2.5" width="4" height="4" fill="#7f8c8d" />
        <rect x="6" y="2.5" width="4" height="0.5" fill="#bdc3c7" />
        <rect x="6.5" y="4.5" width="1" height="1" fill="#2d3436" />
        <rect x="8.5" y="4.5" width="1" height="1" fill="#2d3436" />
        <rect x="5.5" y="1.5" width="5" height="1.5" fill="#27ae60" />
        <rect x="7" y="1.5" width="2" height="1" fill="#f1c40f" opacity="0.7" />
        <rect x="4" y="6.5" width="8" height="5" fill="#4a4a4a" />
        <rect x="5.5" y="7" width="1" height="1" fill="#bdc3c7" opacity="0.4" />
        <rect x="9.5" y="7" width="1" height="1" fill="#bdc3c7" opacity="0.4" />
        <rect x="3" y="6.5" width="1" height="2.5" fill="#4a4a4a" />
        <rect x="12" y="6.5" width="1" height="2.5" fill="#4a4a4a" />
      </g>
      <g id="rohirrim_set_a">
        <rect x="1.5" y="2" width="0.5" height="13" fill="#8e6e46" />
        <rect x="1" y="2" width="1.5" height="1" fill="#bdc3c7" />
        <rect x="1.2" y="2.2" width="1.1" height="0.6" fill="white">
          <animate attributeName="opacity" values="0;1;0" dur="1s" repeatCount="indefinite" />
        </rect>
        <rect x="3" y="9" width="1.2" height="2.5" fill="#4a4a4a" />
        <rect x="3" y="11" width="1.2" height="0.5" fill="#bdc3c7" opacity="0.6" />
        <rect x="5.5" y="11.5" width="2" height="3.5" fill="#2d3436" />
        <rect x="5.5" y="14.5" width="2" height="0.5" fill="#8e6e46" />
      </g>
      <g id="rohirrim_set_b">
        <rect x="12.5" y="6.5" width="3" height="4" fill="#27ae60" />
        <rect x="13.5" y="7.5" width="1" height="2" fill="#f1c40f" opacity="0.7" />
        <rect x="11.8" y="9" width="1.2" height="2.5" fill="#4a4a4a" />
        <rect x="11.8" y="11.5" width="1.2" height="0.5" fill="#d4a373" />
        <rect x="8.5" y="11.5" width="2" height="3.5" fill="#2d3436" />
        <rect x="8.5" y="14.5" width="2" height="0.5" fill="#8e6e46" />
      </g>
    </defs>
    <rect x="4" y="15" width="8" height="0.5" fill="black" opacity="0.1" />
    <use href="#helmsdeep_bg" />
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 -1; 0 0" dur="0.6s" repeatCount="indefinite" />
      <use href="#rohirrim_set_a" />
    </g>
    <g transform="translate(0, -1)">
      <animateTransform attributeName="transform" type="translate" values="0 -1; 0 0; 0 -1" dur="0.6s" repeatCount="indefinite" />
      <use href="#rohirrim_set_b" />
    </g>
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 0.2; 0 0" dur="0.3s" repeatCount="indefinite" />
      <use href="#rohirrim_torso" />
    </g>
    <circle cx="2" cy="2" r="0.1" fill="white">
      <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite" />
    </circle>
    <circle cx="14" cy="4" r="0.1" fill="white">
      <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
    </circle>
  </svg>
);

const ConstantinopleSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: "pixelated", background: "#1a1a1a" }}>
    <defs>
      <g id="constantinople_bg">
        <path d="M0 13 H16 V16 H0 Z" fill="#2980b9" />
        <g>
          <rect x="2" y="14" width="1" height="0.3" fill="white" opacity="0.3" />
          <rect x="7" y="15" width="1.5" height="0.3" fill="white" opacity="0.2" />
          <rect x="12" y="14" width="1" height="0.3" fill="white" opacity="0.4" />
          <animateTransform attributeName="transform" type="translate" values="0 0; 1 0; 0 0" dur="1s" repeatCount="indefinite" />
        </g>
        <rect x="0" y="7" width="16" height="6" fill="#7f8c8d" />
        <rect x="1" y="7" width="0.5" height="6" fill="#34495e" opacity="0.4" />
        <rect x="5" y="7" width="0.5" height="6" fill="#34495e" opacity="0.4" />
        <rect x="9" y="7" width="0.5" height="6" fill="#34495e" opacity="0.4" />
        <rect x="13" y="7" width="0.5" height="6" fill="#34495e" opacity="0.4" />
        <rect x="2" y="6" width="2" height="1" fill="#7f8c8d" />
        <rect x="6" y="5" width="2" height="2" fill="#7f8c8d" />
        <rect x="10" y="6" width="2" height="1" fill="#7f8c8d" />
        <path d="M0 7 L2 4 L4 6 L6 3 L8 5 L10 2 L12 4 L14 1 L16 3 V7 H0 Z" fill="#050810" />
        <circle cx="10" cy="2" r="1.5" fill="#f1c40f" opacity="0.7" />
      </g>
      <g id="byzantine_torso">
        <rect x="6" y="2.5" width="4" height="4" fill="#7f8c8d" />
        <rect x="6" y="2.5" width="4" height="0.5" fill="#bdc3c7" />
        <rect x="6.5" y="4.5" width="1" height="1" fill="#2d3436" />
        <rect x="8.5" y="4.5" width="1" height="1" fill="#2d3436" />
        <rect x="5.5" y="1.5" width="5" height="1.5" fill="#e74c3c" />
        <rect x="7" y="1.5" width="2" height="1" fill="#f1c40f" opacity="0.7" />
        <rect x="4" y="6.5" width="8" height="5" fill="#4a4a4a" />
        <rect x="5.5" y="7" width="1" height="1" fill="#bdc3c7" opacity="0.4" />
        <rect x="9.5" y="7" width="1" height="1" fill="#bdc3c7" opacity="0.4" />
        <rect x="3" y="6.5" width="1" height="2.5" fill="#4a4a4a" />
        <rect x="12" y="6.5" width="1" height="2.5" fill="#4a4a4a" />
      </g>
      <g id="byzantine_set_a">
        <rect x="1.5" y="2" width="0.5" height="13" fill="#8e6e46" />
        <rect x="1" y="2" width="1.5" height="1" fill="#bdc3c7" />
        <rect x="1.2" y="2.2" width="1.1" height="0.6" fill="white">
          <animate attributeName="opacity" values="0;1;0" dur="1s" repeatCount="indefinite" />
        </rect>
        <rect x="3" y="9" width="1.2" height="2.5" fill="#4a4a4a" />
        <rect x="3" y="11" width="1.2" height="0.5" fill="#bdc3c7" opacity="0.6" />
        <rect x="5.5" y="11.5" width="2" height="3.5" fill="#2d3436" />
        <rect x="5.5" y="14.5" width="2" height="0.5" fill="#8e6e46" />
      </g>
      <g id="byzantine_set_b">
        <rect x="12.5" y="6.5" width="3" height="4" fill="#e74c3c" />
        <rect x="13.5" y="7.5" width="1" height="2" fill="#f1c40f" opacity="0.7" />
        <rect x="11.8" y="9" width="1.2" height="2.5" fill="#4a4a4a" />
        <rect x="11.8" y="11.5" width="1.2" height="0.5" fill="#d4a373" />
        <rect x="8.5" y="11.5" width="2" height="3.5" fill="#2d3436" />
        <rect x="8.5" y="14.5" width="2" height="0.5" fill="#8e6e46" />
      </g>
    </defs>
    <rect x="4" y="15" width="8" height="0.5" fill="black" opacity="0.1" />
    <use href="#constantinople_bg" />
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 -1; 0 0" dur="0.6s" repeatCount="indefinite" />
      <use href="#byzantine_set_a" />
    </g>
    <g transform="translate(0, -1)">
      <animateTransform attributeName="transform" type="translate" values="0 -1; 0 0; 0 -1" dur="0.6s" repeatCount="indefinite" />
      <use href="#byzantine_set_b" />
    </g>
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 0.2; 0 0" dur="0.3s" repeatCount="indefinite" />
      <use href="#byzantine_torso" />
    </g>
    <circle cx="2" cy="2" r="0.1" fill="white">
      <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite" />
    </circle>
    <circle cx="14" cy="4" r="0.1" fill="white">
      <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
    </circle>
  </svg>
);

const characterMap: Record<string, () => JSX.Element> = {
  gandalf: GandalfSVG,
  sherlock: SherlockSVG,
  cleopatra: CleopatraSVG,
  astronaut: AstronautSVG,
  tesla: TeslaSVG,
  helmsdeep: HelmsDeepSVG,
  constantinople: ConstantinopleSVG,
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
