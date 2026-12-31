window.class10MathsCh3 = window.class10MathsCh3 || {};

// 1. Graphical Method (Full 3-panel with equations)
const threeCasesSvg = `
<svg viewBox="0 0 960 380" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- PANEL 1: INTERSECTING -->
  <g>
    <text x="160" y="26" fill="#4fd37a" font-size="16" text-anchor="middle">1. Intersecting</text>
    <text x="160" y="46" fill="#c9d1d9" font-size="12" text-anchor="middle">a₁/a₂ ≠ b₁/b₂ → unique solution</text>
    <line x1="30" y1="200" x2="290" y2="200" stroke="#666" stroke-width="1.5"/>
    <line x1="160" y1="255" x2="160" y2="75" stroke="#666" stroke-width="1.5"/>
    <line x1="50" y1="245" x2="270" y2="95" stroke="#4da3ff" stroke-width="3"/>
    <line x1="50" y1="100" x2="270" y2="230" stroke="#ff6b6b" stroke-width="3"/>
    <circle cx="160" cy="165" r="5" fill="#4fd37a"/>
    <text x="172" y="162" fill="#4fd37a" font-size="12">P (one point)</text>
    <text x="60" y="225" fill="#4da3ff" font-size="12">a₁x + b₁y + c₁ = 0</text>
    <text x="60" y="115" fill="#ff6b6b" font-size="12">a₂x + b₂y + c₂ = 0</text>
  </g>
  <line x1="330" y1="70" x2="330" y2="260" stroke="#333" stroke-width="1" stroke-dasharray="4 4"/>

  <!-- PANEL 2: PARALLEL -->
  <g>
    <text x="480" y="26" fill="#f5c542" font-size="16" text-anchor="middle">2. Parallel</text>
    <text x="480" y="46" fill="#c9d1d9" font-size="12" text-anchor="middle">a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → no solution</text>
    <line x1="350" y1="200" x2="610" y2="200" stroke="#666" stroke-width="1.5"/>
    <line x1="480" y1="255" x2="480" y2="75" stroke="#666" stroke-width="1.5"/>
    <line x1="370" y1="215" x2="590" y2="115" stroke="#4da3ff" stroke-width="3"/>
    <line x1="370" y1="175" x2="590" y2="75" stroke="#ff6b6b" stroke-width="3"/>
    <text x="490" y="135" fill="#f5c542" font-size="12" transform="rotate(-24 490 135)">never meet</text>
    <text x="600" y="130" fill="#4da3ff" font-size="14">∥</text>
  </g>
  <line x1="650" y1="70" x2="650" y2="260" stroke="#333" stroke-width="1" stroke-dasharray="4 4"/>

  <!-- PANEL 3: COINCIDENT -->
  <g>
    <text x="800" y="26" fill="#4da3ff" font-size="16" text-anchor="middle">3. Coincident</text>
    <text x="800" y="46" fill="#c9d1d9" font-size="12" text-anchor="middle">a₁/a₂ = b₁/b₂ = c₁/c₂ → infinite solutions</text>
    <line x1="670" y1="200" x2="930" y2="200" stroke="#666" stroke-width="1.5"/>
    <line x1="800" y1="255" x2="800" y2="75" stroke="#666" stroke-width="1.5"/>
    <line x1="690" y1="240" x2="910" y2="95" stroke="#4da3ff" stroke-width="5" opacity="0.55"/>
    <line x1="690" y1="240" x2="910" y2="95" stroke="#ff6b6b" stroke-width="3" stroke-dasharray="10 6"/>
    <text x="742" y="248" fill="#c9d1d9" font-size="12">same line (overlap)</text>
  </g>

  <!-- DISCLAIMER -->
  <text x="480" y="362" fill="#999" font-size="11" text-anchor="middle">*Note: This diagram is for concept reference only. Please refer to your textbook image for exact details.</text>
</svg>`;

// 2. Three Cases of Lines (Compact strip without equation text + disclaimer)
const threeCasesCompactSvg = `
<svg viewBox="0 0 960 260" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- 1. INTERSECTING -->
  <g>
    <text x="160" y="28" fill="#4fd37a" font-size="15" text-anchor="middle">Intersecting</text>
    <line x1="40" y1="110" x2="280" y2="110" stroke="#555" stroke-width="1.5"/>
    <line x1="160" y1="160" x2="160" y2="60" stroke="#555" stroke-width="1.5"/>
    <line x1="70" y1="150" x2="250" y2="70" stroke="#4da3ff" stroke-width="3"/>
    <line x1="70" y1="80" x2="250" y2="145" stroke="#ff6b6b" stroke-width="3"/>
    <circle cx="160" cy="115" r="4" fill="#4fd37a"/>
    <text x="168" y="105" fill="#4fd37a" font-size="11">P(3,2)</text>
  </g>

  <!-- 2. PARALLEL -->
  <g>
    <text x="480" y="28" fill="#f5c542" font-size="15" text-anchor="middle">Parallel</text>
    <line x1="360" y1="110" x2="600" y2="110" stroke="#555" stroke-width="1.5"/>
    <line x1="480" y1="160" x2="480" y2="60" stroke="#555" stroke-width="1.5"/>
    <line x1="390" y1="140" x2="570" y2="75" stroke="#4da3ff" stroke-width="3"/>
    <line x1="390" y1="155" x2="570" y2="90" stroke="#ff6b6b" stroke-width="3"/>
    <text x="565" y="95" fill="#f5c542" font-size="14">∥</text>
  </g>

  <!-- 3. COINCIDENT -->
  <g>
    <text x="800" y="28" fill="#4da3ff" font-size="15" text-anchor="middle">Coincident</text>
    <line x1="680" y1="110" x2="920" y2="110" stroke="#555" stroke-width="1.5"/>
    <line x1="800" y1="160" x2="800" y2="60" stroke="#555" stroke-width="1.5"/>
    <line x1="710" y1="140" x2="890" y2="70" stroke="#4da3ff" stroke-width="5" opacity="0.6"/>
    <line x1="710" y1="140" x2="890" y2="70" stroke="#ff6b6b" stroke-width="3" stroke-dasharray="8 5"/>
  </g>

  <!-- DISCLAIMER -->
  <text x="480" y="242" fill="#999" font-size="11" text-anchor="middle">*Note: This diagram is for concept reference only. Please refer to your textbook image for exact details.</text>
</svg>`;

if (window.class10MathsCh3.understand && window.class10MathsCh3.understand[1]) window.class10MathsCh3.understand[1].svg = threeCasesSvg;
if (window.class10MathsCh3.understand && window.class10MathsCh3.understand[2]) window.class10MathsCh3.understand[2].svg = threeCasesCompactSvg;
