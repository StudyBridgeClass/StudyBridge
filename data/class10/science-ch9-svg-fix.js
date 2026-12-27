window.class10ScienceCh9 = window.class10ScienceCh9 || {};

const concaveMirrorSVG = `
<svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <line x1="20" y1="150" x2="580" y2="150" stroke="#ffffff" stroke-width="2"/>
  <text x="500" y="138" fill="#fff" font-size="13">Principal Axis</text>

  <!-- Concave mirror facing LEFT: bulges right, inner concave side faces left -->
  <path d="M 450 50 Q 510 150 450 250" fill="none" stroke="#4fd37a" stroke-width="4"/>

  <!-- hatching on right (back) side -->
  <g stroke="#4fd37a" stroke-width="1.5">
    <line x1="456" y1="65" x2="468" y2="71"/>
    <line x1="464" y1="85" x2="476" y2="91"/>
    <line x1="470" y1="105" x2="482" y2="111"/>
    <line x1="475" y1="125" x2="487" y2="131"/>
    <line x1="478" y1="145" x2="490" y2="151"/>
    <line x1="478" y1="155" x2="490" y2="149"/>
    <line x1="475" y1="175" x2="487" y2="169"/>
    <line x1="470" y1="195" x2="482" y2="189"/>
    <line x1="464" y1="215" x2="476" y2="209"/>
    <line x1="456" y1="235" x2="468" y2="229"/>
  </g>

  <!-- parallel rays from left to arc points -->
  <line x1="40" y1="100" x2="472" y2="100" stroke="#4fd37a" stroke-width="2"/>
  <line x1="40" y1="125" x2="478" y2="125" stroke="#4fd37a" stroke-width="2"/>
  <line x1="40" y1="175" x2="478" y2="175" stroke="#4fd37a" stroke-width="2"/>
  <line x1="40" y1="200" x2="472" y2="200" stroke="#4fd37a" stroke-width="2"/>

  <!-- reflected rays to F(360,150) -->
  <line x1="472" y1="100" x2="360" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <line x1="478" y1="125" x2="360" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <line x1="478" y1="175" x2="360" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <line x1="472" y1="200" x2="360" y2="150" stroke="#4fd37a" stroke-width="2"/>

  <!-- incident arrowheads -->
  <polygon points="200,96 200,104 210,100" fill="#4fd37a"/>
  <polygon points="200,196 200,204 210,200" fill="#4fd37a"/>

  <!-- reflected arrowheads toward F -->
  <polygon points="410,124 416,130 420,121" fill="#4fd37a"/>
  <polygon points="410,176 416,170 420,179" fill="#4fd37a"/>

  <!-- P, F, C -->
  <circle cx="480" cy="150" r="4" fill="#fff"/>
  <text x="486" y="170" fill="#fff" font-size="16">P</text>
  <circle cx="360" cy="150" r="4" fill="#fff"/>
  <text x="355" y="170" fill="#fff" font-size="16">F</text>
  <circle cx="240" cy="150" r="4" fill="#fff"/>
  <text x="235" y="170" fill="#fff" font-size="16">C</text>

  <text x="20" y="30" fill="#4fd37a" font-size="14">Concave Mirror: parallel rays converge at F</text>
</svg>`;

const convexLensSVG = `
<svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <line x1="20" y1="150" x2="580" y2="150" stroke="#fff" stroke-width="2"/>
  <text x="500" y="138" fill="#fff" font-size="13">Principal Axis</text>
  <path d="M 300 60 Q 340 150 300 240 Q 260 150 300 60" fill="none" stroke="#4fd37a" stroke-width="4"/>
  <line x1="40" y1="110" x2="300" y2="110" stroke="#4fd37a" stroke-width="2"/>
  <line x1="40" y1="150" x2="300" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <line x1="40" y1="190" x2="300" y2="190" stroke="#4fd37a" stroke-width="2"/>
  <line x1="300" y1="110" x2="420" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <line x1="300" y1="190" x2="420" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <polygon points="240,106 240,114 250,110" fill="#4fd37a"/>
  <polygon points="240,186 240,194 250,190" fill="#4fd37a"/>
  <polygon points="400,144 410,150 400,156" fill="#4fd37a"/>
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
  <rect x="220" y="60" width="140" height="180" fill="rgba(79,211,122,0.10)" stroke="#4fd37a" stroke-width="2"/>
  <text x="250" y="150" fill="#fff" font-size="13">Glass Slab</text>
  <line x1="220" y1="40" x2="220" y2="260" stroke="#888" stroke-dasharray="5 5"/>
  <line x1="360" y1="40" x2="360" y2="260" stroke="#888" stroke-dasharray="5 5"/>
  <!-- incident: (80,50) -> (220,110) slope 0.4286 -->
  <line x1="80" y1="50" x2="220" y2="110" stroke="#fff" stroke-width="2"/>
  <!-- refracted inside: (220,110)->(360,215) slope 0.75 (bends towards vertical normal) -->
  <line x1="220" y1="110" x2="360" y2="215" stroke="#fff" stroke-width="2"/>
  <!-- emergent: (360,215)->(500,275) slope 0.4286 parallel to incident -->
  <line x1="360" y1="215" x2="500" y2="275" stroke="#fff" stroke-width="2"/>
  <!-- arrowheads -->
  <polygon points="150,76 142,82 152,86" fill="#fff"/>
  <polygon points="290,160 280,166 290,170" fill="#fff"/>
  <polygon points="430,240 420,246 430,250" fill="#fff"/>
  <text x="55" y="40" fill="#fff" font-size="13">Incident ray</text>
  <text x="400" y="290" fill="#fff" font-size="13">Emergent ray</text>
  <text x="120" y="285" fill="#4fd37a" font-size="12">Emergent ray parallel to incident ray (lateral shift)</text>
</svg>`;

if (window.class10ScienceCh9.understand && window.class10ScienceCh9.understand[1]) window.class10ScienceCh9.understand[1].svg = concaveMirrorSVG;
if (window.class10ScienceCh9.understand && window.class10ScienceCh9.understand[3]) window.class10ScienceCh9.understand[3].svg = glassSlabSVG;
if (window.class10ScienceCh9.understand && window.class10ScienceCh9.understand[4]) window.class10ScienceCh9.understand[4].svg = convexLensSVG;

if (window.class10ScienceCh9.examples && window.class10ScienceCh9.examples[0]) window.class10ScienceCh9.examples[0].svg = concaveMirrorSVG;
if (window.class10ScienceCh9.examples && window.class10ScienceCh9.examples[1]) window.class10ScienceCh9.examples[1].svg = convexLensSVG;
