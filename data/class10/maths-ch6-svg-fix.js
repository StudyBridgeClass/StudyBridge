window.class10MathsCh6 = window.class10MathsCh6 || {};

const bptSvg = `
<svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- Big triangle ABC: A top, B bottom-left, C bottom-right -->
  <polygon points="80,270 520,270 300,40" fill="rgba(79,211,122,0.06)" stroke="#4fd37a" stroke-width="3"/>
  <!-- D on AB, E on AC -->
  <line x1="80" y1="270" x2="300" y2="40" stroke="#4fd37a" stroke-width="3"/>
  <line x1="520" y1="270" x2="300" y2="40" stroke="#4fd37a" stroke-width="3"/>
  <line x1="190" y1="155" x2="410" y2="155" stroke="#f5c542" stroke-width="3" stroke-dasharray="8 6"/>
  <!-- points -->
  <circle cx="80" cy="270" r="5" fill="#fff"/>
  <circle cx="520" cy="270" r="5" fill="#fff"/>
  <circle cx="300" cy="40" r="5" fill="#fff"/>
  <circle cx="190" cy="155" r="5" fill="#f5c542"/>
  <circle cx="410" cy="155" r="5" fill="#f5c542"/>
  <!-- labels -->
  <text x="300" y="28" fill="#fff" font-size="18" text-anchor="middle">A</text>
  <text x="60" y="290" fill="#fff" font-size="18">B</text>
  <text x="528" y="290" fill="#fff" font-size="18">C</text>
  <text x="164" y="150" fill="#f5c542" font-size="18">D</text>
  <text x="420" y="150" fill="#f5c542" font-size="18">E</text>
  <!-- caption -->
  <text x="300" y="300" fill="#4fd37a" font-size="15" text-anchor="middle">DE ∥ BC  ⟹  AD/DB = AE/EC  (BPT / Thales)</text>
  <text x="300" y="18" fill="#fff" font-size="14" text-anchor="middle">△ADE ∼ △ABC  (AA similarity)</text>
</svg>`;

if (window.class10MathsCh6.understand && window.class10MathsCh6.understand[1]) window.class10MathsCh6.understand[1].svg = bptSvg;
if (window.class10MathsCh6.examples && window.class10MathsCh6.examples[0]) window.class10MathsCh6.examples[0].svg = bptSvg;
