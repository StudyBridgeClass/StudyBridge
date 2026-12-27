window.class10ScienceCh12 = window.class10ScienceCh12 || {};

const barMagnetSVG = `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- bar magnet -->
  <rect x="240" y="140" width="80" height="40" fill="#e14b4b" stroke="#fff" stroke-width="2"/>
  <rect x="320" y="140" width="80" height="40" fill="#4b7be1" stroke="#fff" stroke-width="2"/>
  <text x="270" y="167" fill="#fff" font-size="16">N</text>
  <text x="350" y="167" fill="#fff" font-size="16">S</text>
  <!-- field lines outside: curved from N to S (top & bottom arcs) -->
  <path d="M 280 140 Q 320 60 400 140" fill="none" stroke="#4fd37a" stroke-width="2"/>
  <path d="M 280 180 Q 320 260 400 180" fill="none" stroke="#4fd37a" stroke-width="2"/>
  <path d="M 260 140 Q 200 80 120 110 Q 60 140 120 190 Q 200 220 260 180" fill="none" stroke="#4fd37a" stroke-width="2"/>
  <path d="M 420 140 Q 480 80 560 110 Q 620 140 560 190 Q 480 220 420 180" fill="none" stroke="#4fd37a" stroke-width="2"/>
  <!-- arrows N to S -->
  <polygon points="330,70 320,78 332,82" fill="#4fd37a"/>
  <polygon points="330,250 320,242 332,238" fill="#4fd37a"/>
  <polygon points="330,70 320,78 332,82" fill="#4fd37a"/>
  <text x="20" y="30" fill="#4fd37a" font-size="14">Magnetic field lines around a bar magnet (N → S outside)</text>
</svg>`;

const straightWireSVG = `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- straight wire vertical -->
  <line x1="320" y1="30" x2="320" y2="290" stroke="#fff" stroke-width="3"/>
  <polygon points="314,60 326,60 320,45" fill="#fff"/>
  <text x="330" y="50" fill="#fff" font-size="13">Current I (upward)</text>
  <!-- concentric circles (ellipses for perspective) -->
  <ellipse cx="320" cy="160" rx="50" ry="18" fill="none" stroke="#4fd37a" stroke-width="2"/>
  <ellipse cx="320" cy="160" rx="95" ry="32" fill="none" stroke="#4fd37a" stroke-width="2"/>
  <ellipse cx="320" cy="160" rx="140" ry="48" fill="none" stroke="#4fd37a" stroke-width="2"/>
  <!-- arrow on circle -->
  <polygon points="370,158 380,162 370,166" fill="#4fd37a"/>
  <text x="20" y="30" fill="#4fd37a" font-size="14">Magnetic field due to straight current-carrying wire (concentric circles)</text>
</svg>`;

const solenoidSVG = `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- solenoid coil as series of loops -->
  <g stroke="#4fd37a" stroke-width="3" fill="none">
    <ellipse cx="180" cy="160" rx="18" ry="60"/>
    <ellipse cx="230" cy="160" rx="18" ry="60"/>
    <ellipse cx="280" cy="160" rx="18" ry="60"/>
    <ellipse cx="330" cy="160" rx="18" ry="60"/>
    <ellipse cx="380" cy="160" rx="18" ry="60"/>
    <ellipse cx="430" cy="160" rx="18" ry="60"/>
  </g>
  <!-- axis line -->
  <line x1="100" y1="160" x2="540" y2="160" stroke="#fff" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- N and S -->
  <text x="110" y="150" fill="#fff" font-size="16">S</text>
  <text x="510" y="150" fill="#fff" font-size="16">N</text>
  <!-- uniform field lines inside -->
  <line x1="160" y1="130" x2="460" y2="130" stroke="#4fd37a" stroke-width="2"/>
  <line x1="160" y1="160" x2="460" y2="160" stroke="#4fd37a" stroke-width="2"/>
  <line x1="160" y1="190" x2="460" y2="190" stroke="#4fd37a" stroke-width="2"/>
  <text x="280" y="240" fill="#4fd37a" font-size="13">Uniform field inside</text>
  <text x="20" y="30" fill="#4fd37a" font-size="14">Solenoid: uniform field inside like a bar magnet</text>
</svg>`;

const flemingsLeftSVG = `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- palm / three fingers schematic -->
  <line x1="220" y1="220" x2="220" y2="80" stroke="#4fd37a" stroke-width="4"/>
  <polygon points="214,95 226,95 220,70" fill="#4fd37a"/>
  <text x="230" y="100" fill="#fff" font-size="13">Thumb: Force (F)</text>
  <line x1="220" y1="180" x2="380" y2="180" stroke="#4dd2ff" stroke-width="4"/>
  <polygon points="365,174 365,186 385,180" fill="#4dd2ff"/>
  <text x="300" y="170" fill="#fff" font-size="13">Index: Field (B)</text>
  <line x1="220" y1="180" x2="120" y2="280" stroke="#ff9a3d" stroke-width="4"/>
  <polygon points="128,265 136,274 116,282" fill="#ff9a3d"/>
  <text x="40" y="300" fill="#fff" font-size="13">Middle: Current (I)</text>
  <text x="20" y="30" fill="#4fd37a" font-size="14">Fleming's left-hand rule (thumb F, index B, middle I)</text>
</svg>`;

const motorSVG = `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- poles -->
  <rect x="60" y="90" width="40" height="140" fill="#e14b4b" stroke="#fff" stroke-width="2"/>
  <text x="72" y="165" fill="#fff" font-size="18">N</text>
  <rect x="540" y="90" width="40" height="140" fill="#4b7be1" stroke="#fff" stroke-width="2"/>
  <text x="552" y="165" fill="#fff" font-size="18">S</text>
  <!-- coil -->
  <rect x="220" y="120" width="200" height="80" fill="none" stroke="#4fd37a" stroke-width="3"/>
  <text x="290" y="165" fill="#fff" font-size="13">Coil</text>
  <!-- commutator split ring -->
  <circle cx="320" cy="220" r="22" fill="none" stroke="#fff" stroke-width="3"/>
  <line x1="320" y1="198" x2="320" y2="242" stroke="#fff" stroke-width="2"/>
  <text x="250" y="270" fill="#fff" font-size="13">Split ring commutator</text>
  <!-- brushes -->
  <rect x="290" y="245" width="10" height="30" fill="#fff"/>
  <rect x="340" y="245" width="10" height="30" fill="#fff"/>
  <text x="350" y="295" fill="#fff" font-size="13">Brushes</text>
  <text x="20" y="30" fill="#4fd37a" font-size="14">Electric motor: coil in N-S field + split ring commutator</text>
</svg>`;

const domesticSVG = `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- three wires -->
  <line x1="40" y1="70" x2="600" y2="70" stroke="#e14b4b" stroke-width="3"/>
  <text x="20" y="60" fill="#fff" font-size="12">Live (Red/Brown)</text>
  <line x1="40" y1="160" x2="600" y2="160" stroke="#4b7be1" stroke-width="3"/>
  <text x="20" y="150" fill="#fff" font-size="12">Neutral (Black/Blue)</text>
  <line x1="40" y1="250" x2="600" y2="250" stroke="#4fd37a" stroke-width="3"/>
  <text x="20" y="240" fill="#fff" font-size="12">Earth (Green/Yellow)</text>
  <!-- appliances in parallel -->
  <rect x="200" y="100" width="80" height="80" fill="none" stroke="#fff" stroke-width="2"/>
  <text x="225" y="145" fill="#fff" font-size="12">Bulb</text>
  <rect x="380" y="100" width="80" height="80" fill="none" stroke="#fff" stroke-width="2"/>
  <text x="405" y="145" fill="#fff" font-size="12">Fan</text>
  <text x="20" y="30" fill="#4fd37a" font-size="14">Domestic wiring: live, neutral, earth; appliances in parallel</text>
</svg>`;

if (window.class10ScienceCh12.understand) {
  if (window.class10ScienceCh12.understand[0]) window.class10ScienceCh12.understand[0].svg = barMagnetSVG;
  if (window.class10ScienceCh12.understand[1]) window.class10ScienceCh12.understand[1].svg = straightWireSVG + solenoidSVG;
  if (window.class10ScienceCh12.understand[2]) window.class10ScienceCh12.understand[2].svg = flemingsLeftSVG + motorSVG;
  if (window.class10ScienceCh12.understand[4]) window.class10ScienceCh12.understand[4].svg = domesticSVG;
}
