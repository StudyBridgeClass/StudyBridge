window.class10ScienceCh12 = window.class10ScienceCh12 || {};

const barMagnetSVG = `
<svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- bar magnet -->
  <rect x="260" y="150" width="60" height="40" fill="#e14b4b" stroke="#fff" stroke-width="2"/>
  <rect x="320" y="150" width="60" height="40" fill="#4b7be1" stroke="#fff" stroke-width="2"/>
  <text x="282" y="176" fill="#fff" font-size="16">N</text>
  <text x="342" y="176" fill="#fff" font-size="16">S</text>

  <!-- field lines from N (left) curving around to S (right): top loops and bottom loops -->
  <path d="M 260 160 Q 200 70 120 90 Q 40 120 120 160 Q 180 190 260 170" fill="none" stroke="#4fd37a" stroke-width="2"/>
  <path d="M 260 160 Q 210 100 150 115 Q 90 140 150 165 Q 200 180 260 170" fill="none" stroke="#4fd37a" stroke-width="2"/>
  <path d="M 260 160 Q 200 250 120 230 Q 40 200 120 160 Q 180 130 260 170" fill="none" stroke="#4fd37a" stroke-width="2"/>
  <path d="M 260 160 Q 210 220 150 205 Q 90 180 150 155 Q 200 140 260 170" fill="none" stroke="#4fd37a" stroke-width="2"/>

  <!-- far right loops from S to N (return path outside) -->
  <path d="M 380 160 Q 440 90 520 110 Q 600 140 520 170 Q 460 195 380 170" fill="none" stroke="#4fd37a" stroke-width="2"/>
  <path d="M 380 160 Q 440 230 520 210 Q 600 180 520 160 Q 460 135 380 170" fill="none" stroke="#4fd37a" stroke-width="2"/>

  <!-- arrows on field lines pointing N to S (rightward on top/bottom curves) -->
  <polygon points="200,90 208,98 214,88" fill="#4fd37a"/>
  <polygon points="200,240 208,232 214,242" fill="#4fd37a"/>

  <!-- inside magnet field S to N (leftward) -->
  <line x1="370" y1="170" x2="270" y2="170" stroke="#4fd37a" stroke-width="1.5" stroke-dasharray="4 3"/>
  <polygon points="285,165 285,175 270,170" fill="#4fd37a"/>

  <text x="20" y="30" fill="#4fd37a" font-size="14">Bar magnet: field lines go N → S outside, S → N inside</text>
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
<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- poles -->
  <rect x="50" y="80" width="40" height="140" fill="#e14b4b" stroke="#fff" stroke-width="2"/>
  <text x="63" y="155" fill="#fff" font-size="18">N</text>
  <rect x="590" y="80" width="40" height="140" fill="#4b7be1" stroke="#fff" stroke-width="2"/>
  <text x="603" y="155" fill="#fff" font-size="18">S</text>

  <!-- coil rectangle -->
  <rect x="220" y="100" width="240" height="100" fill="none" stroke="#4fd37a" stroke-width="3"/>
  <text x="310" y="155" fill="#fff" font-size="14">Coil</text>

  <!-- shaft down from coil -->
  <line x1="340" y1="200" x2="340" y2="240" stroke="#fff" stroke-width="2"/>

  <!-- split ring commutator: two half circles -->
  <path d="M 320 260 A 22 22 0 0 1 360 260" fill="none" stroke="#fff" stroke-width="3"/>
  <path d="M 320 260 A 22 22 0 0 0 360 260" fill="none" stroke="#fff" stroke-width="3"/>

  <!-- brushes left and right touching ring -->
  <rect x="288" y="250" width="14" height="22" fill="#fff"/>
  <rect x="378" y="250" width="14" height="22" fill="#fff"/>

  <!-- labels below -->
  <text x="270" y="305" fill="#fff" font-size="13">Split ring commutator</text>
  <text x="250" y="330" fill="#fff" font-size="13">Brushes</text>

  <text x="20" y="30" fill="#4fd37a" font-size="14">Electric motor: coil in N-S field + split ring commutator + brushes</text>
</svg>`;

const domesticSVG = `
<svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- live wire top -->
  <line x1="40" y1="70" x2="640" y2="70" stroke="#e14b4b" stroke-width="3"/>
  <text x="20" y="55" fill="#fff" font-size="12">Live (Red/Brown)</text>
  <!-- neutral wire bottom -->
  <line x1="40" y1="250" x2="640" y2="250" stroke="#4b7be1" stroke-width="3"/>
  <text x="20" y="235" fill="#fff" font-size="12">Neutral (Black/Blue)</text>
  <!-- earth wire bottommost -->
  <line x1="40" y1="310" x2="640" y2="310" stroke="#4fd37a" stroke-width="3"/>
  <text x="20" y="295" fill="#fff" font-size="12">Earth (Green/Yellow)</text>

  <!-- Branch 1: bulb -->
  <line x1="230" y1="70" x2="230" y2="120" stroke="#fff" stroke-width="2"/>
  <rect x="190" y="120" width="80" height="70" fill="none" stroke="#fff" stroke-width="2"/>
  <text x="215" y="160" fill="#fff" font-size="13">Bulb</text>
  <line x1="230" y1="190" x2="230" y2="250" stroke="#fff" stroke-width="2"/>

  <!-- Branch 2: fan -->
  <line x1="450" y1="70" x2="450" y2="120" stroke="#fff" stroke-width="2"/>
  <rect x="410" y="120" width="80" height="70" fill="none" stroke="#fff" stroke-width="2"/>
  <text x="435" y="160" fill="#fff" font-size="13">Fan</text>
  <line x1="450" y1="190" x2="450" y2="250" stroke="#fff" stroke-width="2"/>

  <!-- earth connections to appliance bodies (dashed) -->
  <line x1="230" y1="310" x2="230" y2="190" stroke="#4fd37a" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="450" y1="310" x2="450" y2="190" stroke="#4fd37a" stroke-width="1.5" stroke-dasharray="4 3"/>

  <text x="20" y="30" fill="#4fd37a" font-size="14">Domestic wiring: live → appliance → neutral (parallel); earth to appliance body</text>
</svg>`;

if (window.class10ScienceCh12.understand) {
  if (window.class10ScienceCh12.understand[0]) window.class10ScienceCh12.understand[0].svg = barMagnetSVG;
  if (window.class10ScienceCh12.understand[1]) window.class10ScienceCh12.understand[1].svg = straightWireSVG + solenoidSVG;
  if (window.class10ScienceCh12.understand[2]) window.class10ScienceCh12.understand[2].svg = flemingsLeftSVG + motorSVG;
  if (window.class10ScienceCh12.understand[4]) window.class10ScienceCh12.understand[4].svg = domesticSVG;
}
