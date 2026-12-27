window.class10ScienceCh9 = window.class10ScienceCh9 || {};

const concaveMirrorSVG = `
<svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <line x1="20" y1="150" x2="580" y2="150" stroke="#ffffff" stroke-width="2"/>
  <text x="520" y="140" fill="#fff" font-size="14">Principal Axis</text>
  <path d="M 180 50 Q 90 150 180 250" fill="none" stroke="#4fd37a" stroke-width="4"/>
  <line x1="20" y1="110" x2="170" y2="110" stroke="#4fd37a" stroke-width="2"/>
  <line x1="20" y1="130" x2="140" y2="130" stroke="#4fd37a" stroke-width="2"/>
  <line x1="20" y1="170" x2="140" y2="170" stroke="#4fd37a" stroke-width="2"/>
  <line x1="20" y1="190" x2="170" y2="190" stroke="#4fd37a" stroke-width="2"/>
  <line x1="170" y1="110" x2="300" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <line x1="140" y1="130" x2="300" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <line x1="140" y1="170" x2="300" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <line x1="170" y1="190" x2="300" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <circle cx="90" cy="150" r="5" fill="#fff"/>
  <text x="80" y="170" fill="#fff" font-size="16">P</text>
  <circle cx="300" cy="150" r="5" fill="#fff"/>
  <text x="295" y="170" fill="#fff" font-size="16">F</text>
  <circle cx="400" cy="150" r="5" fill="#fff"/>
  <text x="395" y="170" fill="#fff" font-size="16">C</text>
  <text x="20" y="30" fill="#4fd37a" font-size="14">Concave Mirror: parallel rays converge at F</text>
</svg>`;

const convexLensSVG = `
<svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <line x1="20" y1="150" x2="580" y2="150" stroke="#fff" stroke-width="2"/>
  <text x="500" y="140" fill="#fff" font-size="14">Principal Axis</text>
  <path d="M 300 60 Q 340 150 300 240 Q 260 150 300 60" fill="none" stroke="#4fd37a" stroke-width="4"/>
  <line x1="40" y1="110" x2="300" y2="110" stroke="#4fd37a" stroke-width="2"/>
  <line x1="40" y1="150" x2="300" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <line x1="40" y1="190" x2="300" y2="190" stroke="#4fd37a" stroke-width="2"/>
  <line x1="300" y1="110" x2="420" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <line x1="300" y1="150" x2="420" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <line x1="300" y1="190" x2="420" y2="150" stroke="#4fd37a" stroke-width="2"/>
  <circle cx="300" cy="150" r="5" fill="#fff"/>
  <text x="295" y="170" fill="#fff" font-size="16">O</text>
  <circle cx="420" cy="150" r="5" fill="#fff"/>
  <text x="415" y="170" fill="#fff" font-size="16">F</text>
  <circle cx="540" cy="150" r="5" fill="#fff"/>
  <text x="535" y="170" fill="#fff" font-size="16">2F</text>
  <text x="20" y="30" fill="#4fd37a" font-size="14">Convex Lens: parallel rays converge at F</text>
</svg>`;

const glassSlabSVG = `
<svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <rect x="200" y="60" width="200" height="180" fill="rgba(79,211,122,0.15)" stroke="#4fd37a" stroke-width="2"/>
  <text x="255" y="150" fill="#fff" font-size="14">Glass Slab</text>
  <line x1="80" y1="80" x2="200" y2="150" stroke="#fff" stroke-width="2"/>
  <line x1="200" y1="150" x2="400" y2="150" stroke="#fff" stroke-width="2"/>
  <line x1="400" y1="150" x2="520" y2="220" stroke="#fff" stroke-width="2"/>
  <line x1="200" y1="60" x2="200" y2="240" stroke="#888" stroke-dasharray="4 4"/>
  <line x1="400" y1="60" x2="400" y2="240" stroke="#888" stroke-dasharray="4 4"/>
  <line x1="200" y1="150" x2="200" y2="60" stroke="#aaa" stroke-dasharray="3 3"/>
  <line x1="400" y1="150" x2="400" y2="240" stroke="#aaa" stroke-dasharray="3 3"/>
  <text x="60" y="70" fill="#fff" font-size="14">Incident</text>
  <text x="420" y="240" fill="#fff" font-size="14">Emergent</text>
  <text x="250" y="280" fill="#4fd37a" font-size="14">Emergent ray parallel to incident ray (lateral shift)</text>
</svg>`;

// Attach SVGs to Understand cards
window.class10ScienceCh9.understand[1].svg = concaveMirrorSVG;
window.class10ScienceCh9.understand[3].svg = glassSlabSVG;
window.class10ScienceCh9.understand[4].svg = convexLensSVG;

// Also to examples
if (window.class10ScienceCh9.examples && window.class10ScienceCh9.examples[0]) window.class10ScienceCh9.examples[0].svg = concaveMirrorSVG;
if (window.class10ScienceCh9.examples && window.class10ScienceCh9.examples[1]) window.class10ScienceCh9.examples[1].svg = convexLensSVG;
