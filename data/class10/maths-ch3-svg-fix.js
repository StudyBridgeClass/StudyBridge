window.class10MathsCh3 = window.class10MathsCh3 || {};

const threeCasesSvg = `
<svg viewBox="0 0 960 340" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- ================= PANEL 1: INTERSECTING ================= -->
  <g>
    <text x="160" y="26" fill="#4fd37a" font-size="16" text-anchor="middle">1. Intersecting</text>
    <text x="160" y="46" fill="#c9d1d9" font-size="12" text-anchor="middle">a₁/a₂ ≠ b₁/b₂ → unique solution</text>
    <line x1="30" y1="200" x2="290" y2="200" stroke="#666" stroke-width="1.5"/>
    <line x1="160" y1="255" x2="160" y2="75" stroke="#666" stroke-width="1.5"/>
    <line x1="50" y1="245" x2="270" y2="95" stroke="#4da3ff" stroke-width="3"/>
    <line x1="50" y1="100" x2="270" y2="230" stroke="#ff6b6b" stroke-width="3"/>
    <circle cx="160" cy="165" r="5" fill="#4fd37a"/>
    <text x="172" y="162" fill="#4fd37a" font-size="13">P (one point)</text>
    <text x="78" y="228" fill="#4da3ff" font-size="13">a₁x + b₁y + c₁ = 0</text>
    <text x="78" y="115" fill="#ff6b6b" font-size="13">a₂x + b₂y + c₂ = 0</text>
  </g>

  <!-- ================= PANEL 2: PARALLEL ================= -->
  <g>
    <text x="480" y="26" fill="#f5c542" font-size="16" text-anchor="middle">2. Parallel</text>
    <text x="480" y="46" fill="#c9d1d9" font-size="12" text-anchor="middle">a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → no solution</text>
    <line x1="350" y1="200" x2="610" y2="200" stroke="#666" stroke-width="1.5"/>
    <line x1="480" y1="255" x2="480" y2="75" stroke="#666" stroke-width="1.5"/>
    <line x1="370" y1="215" x2="590" y2="115" stroke="#4da3ff" stroke-width="3"/>
    <line x1="370" y1="175" x2="590" y2="75" stroke="#ff6b6b" stroke-width="3"/>
    <text x="500" y="132" fill="#f5c542" font-size="13" transform="rotate(-24 500 132)">never meet</text>
    <text x="600" y="130" fill="#4da3ff" font-size="14">∥</text>
  </g>

  <!-- ================= PANEL 3: COINCIDENT ================= -->
  <g>
    <text x="800" y="26" fill="#4da3ff" font-size="16" text-anchor="middle">3. Coincident</text>
    <text x="800" y="46" fill="#c9d1d9" font-size="12" text-anchor="middle">a₁/a₂ = b₁/b₂ = c₁/c₂ → infinite solutions</text>
    <line x1="670" y1="200" x2="930" y2="200" stroke="#666" stroke-width="1.5"/>
    <line x1="800" y1="255" x2="800" y2="75" stroke="#666" stroke-width="1.5"/>
    <!-- same line drawn twice, slightly offset so overlap is visible -->
    <line x1="690" y1="240" x2="910" y2="95" stroke="#4da3ff" stroke-width="5" opacity="0.55"/>
    <line x1="690" y1="240" x2="910" y2="95" stroke="#ff6b6b" stroke-width="3" stroke-dasharray="10 6"/>
    <text x="742" y="248" fill="#c9d1d9" font-size="13">same line (overlap)</text>
  </g>
</svg>`;

if (window.class10MathsCh3.understand && window.class10MathsCh3.understand[1]) window.class10MathsCh3.understand[1].svg = threeCasesSvg;
