window.class10ScienceCh9 = window.class10ScienceCh9 || {};

const concaveMirrorSVG = `
<svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <line x1="20" y1="150" x2="580" y2="150" stroke="#ffffff" stroke-width="2"/>
  <text x="500" y="138" fill="#fff" font-size="13">Principal Axis</text>
  <!-- concave mirror facing left, reflective side left: arc bulging right -->
  <path d="M 450 50 Q 390 150 450 250" fill="none" stroke="#4fd37a" stroke-width="4"/>
  <!-- hatching back side (right) optional -->
  <!-- parallel incident rays from left -->
  <line x1="40" y1="100" x2="430" y2="100" stroke="#4fd37a" stroke-width="2"/>
  <line x1="40" y1="125" x2="415" y2="125" stroke="#4fd37a" stroke-width="2"/>
  <line x1="40" y1="175" x2="415" y2="175" stroke="#4fd37a" stroke-width="2"/>
  <line x1="40" y1="200" x2="430" y2="200" stroke="#4fd37a" stroke-width="2"/>
  <!-- reflected rays to F at (330,150) -->
  <line x1="430" y1="100" x2="330" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <line x1="415" y1="125" x2="330" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <line x1="415" y1="175" x2="330" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <line x1="430" y1="200" x2="330" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <!-- arrowheads (triangles) -->
  <polygon points="420,95 420,105 432,100" fill="#4fd37a"/>
  <polygon points="340,148 340,152 330,150" fill="#4fd37a"/>
  <!-- Points -->
  <circle cx="450" cy="150" r="4" fill="#fff"/>
  <text x="455" y="170" fill="#fff" font-size="16">P</text>
  <circle cx="330" cy="150" r="4" fill="#fff"/>
  <text x="325" y="170" fill="#fff" font-size="16">F</text>
  <circle cx="210" cy="150" r="4" fill="#fff"/>
  <text x="205" y="170" fill="#fff" font-size="16">C</text>
  <text x="20" y="30" fill="#4fd37a" font-size="14">Concave Mirror (facing left): parallel rays converge at F</text>
</svg>`;

const convexLensSVG = `
<svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <line x1="20" y1="150" x2="580" y2="150" stroke="#fff" stroke-width="2"/>
  <text x="500" y="138" fill="#fff" font-size="13">Principal Axis</text>
  <!-- convex lens at x=300 -->
  <path d="M 300 60 Q 340 150 300 240 Q 260 150 300 60" fill="none" stroke="#4fd37a" stroke-width="4"/>
  <!-- parallel rays from left -->
  <line x1="40" y1="110" x2="300" y2="110" stroke="#4fd37a" stroke-width="2"/>
  <line x1="40" y1="150" x2="300" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <line x1="40" y1="190" x2="300" y2="190" stroke="#4fd37a" stroke-width="2"/>
  <!-- converging to F at 420,150 -->
  <line x1="300" y1="110" x2="420" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <line x1="300" y1="190" x2="420" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <!-- arrowheads -->
  <polygon points="415,148 425,150 415,152" fill="#4fd37a"/>
  <circle cx="300" cy="150" r="4" fill="#fff"/>
  <text x="295" y="170" fill="#fff" font-size="16">O</text>
  <circle cx="420" cy="150" r="4" fill="#fff"/>
  <text x="415" y="170" fill="#fff" font-size="16">F</text>
  <circle cx="540" cy="150" r="4" fill="#fff"/>
  <text x="535" y="170" fill="#fff" font-size="16">2F</text>
  <text x="20" y="30" fill="#4fd37a" font-size="14">Convex Lens: parallel rays converge at F</text>
</svg>`;

const glassSlabSVG = `
<svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <rect x="200" y="60" width="200" height="180" fill="rgba(79,211,122,0.10)" stroke="#4fd37a" stroke-width="2"/>
  <text x="265" y="150" fill="#fff" font-size="13">Glass Slab</text>
  <!-- normal at entry (200,110) vertical -->
  <line x1="200" y1="40" x2="200" y2="260" stroke="#888" stroke-dasharray="5 5"/>
  <!-- normal at exit (400,160) vertical -->
  <line x1="400" y1="40" x2="400" y2="260" stroke="#888" stroke-dasharray="5 5"/>
  <!-- incident ray from top-left to (200,110) -->
  <line x1="70" y1="40" x2="200" y2="110" stroke="#fff" stroke-width="2"/>
  <!-- refracted inside glass, bends towards normal (vertical) -->
  <line x1="200" y1="110" x2="400" y2="160" stroke="#fff" stroke-width="2"/>
  <!-- emergent ray parallel to incident from (400,160) -->
  <line x1="400" y1="160" x2="530" y2="230" stroke="#fff" stroke-width="2"/>
  <text x="55" y="35" fill="#fff" font-size="13">Incident ray</text>
  <text x="430" y="245" fill="#fff" font-size="13">Emergent ray</text>
  <text x="150" y="282" fill="#4fd37a" font-size="13">Refraction through glass slab — emergent ray parallel to incident ray (lateral shift)</text>
</svg>`;

// Attach SVGs to Understand cards
if (window.class10ScienceCh9.understand && window.class10ScienceCh9.understand[1]) window.class10ScienceCh9.understand[1].svg = concaveMirrorSVG;
if (window.class10ScienceCh9.understand && window.class10ScienceCh9.understand[3]) window.class10ScienceCh9.understand[3].svg = glassSlabSVG;
if (window.class10ScienceCh9.understand && window.class10ScienceCh9.understand[4]) window.class10ScienceCh9.understand[4].svg = convexLensSVG;

// Examples
if (window.class10ScienceCh9.examples && window.class10ScienceCh9.examples[0]) window.class10ScienceCh9.examples[0].svg = concaveMirrorSVG;
if (window.class10ScienceCh9.examples && window.class10ScienceCh9.examples[1]) window.class10ScienceCh9.examples[1].svg = convexLensSVG;
