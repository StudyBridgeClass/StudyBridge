window.class10MathsCh6 = window.class10MathsCh6 || {};

const bptSvg = `
<svg viewBox="0 0 620 300" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <text x="310" y="26" fill="#ffffff" font-size="15" text-anchor="middle">△ADE ∼ △ABC  (AA similarity)</text>
  <polygon points="90,230 530,230 310,60" fill="rgba(79,211,122,0.06)" stroke="#4fd37a" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="200" cy="145" r="5" fill="#f5c542"/>
  <circle cx="420" cy="145" r="5" fill="#f5c542"/>
  <line x1="200" y1="145" x2="420" y2="145" stroke="#f5c542" stroke-width="3" stroke-dasharray="8 6"/>
  <text x="283" y="140" fill="#f5c542" font-size="14">▸▸</text>
  <text x="284" y="225" fill="#4fd37a" font-size="14">▸▸</text>
  <circle cx="310" cy="60" r="5" fill="#fff"/>
  <circle cx="90" cy="230" r="5" fill="#fff"/>
  <circle cx="530" cy="230" r="5" fill="#fff"/>
  <text x="310" y="50" fill="#fff" font-size="18" text-anchor="middle">A</text>
  <text x="72" y="248" fill="#fff" font-size="18">B</text>
  <text x="538" y="248" fill="#fff" font-size="18">C</text>
  <text x="176" y="140" fill="#f5c542" font-size="18">D</text>
  <text x="430" y="140" fill="#f5c542" font-size="18">E</text>
  <text x="310" y="278" fill="#4fd37a" font-size="15" text-anchor="middle">DE ∥ BC  ⟹  AD/DB = AE/EC  (BPT / Thales)</text>
<text x="310" y="294" fill="#999" font-size="11" text-anchor="middle">*Note: Concept diagram only. Refer to textbook image.</text></svg>`;

const similarTrianglesSvg = `
<svg viewBox="0 0 620 260" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <polygon points="40,210 240,210 140,50" fill="none" stroke="#4da3ff" stroke-width="3" stroke-linejoin="round"/>
  <text x="140" y="42" fill="#4da3ff" font-size="17" text-anchor="middle">A</text>
  <text x="22" y="228" fill="#4da3ff" font-size="17">B</text>
  <text x="246" y="228" fill="#4da3ff" font-size="17">C</text>
  <text x="140" y="244" fill="#4da3ff" font-size="14" text-anchor="middle">△ABC</text>
  <polygon points="330,210 590,210 460,40" fill="none" stroke="#ff6b6b" stroke-width="3" stroke-linejoin="round"/>
  <text x="460" y="32" fill="#ff6b6b" font-size="17" text-anchor="middle">D</text>
  <text x="312" y="228" fill="#ff6b6b" font-size="17">E</text>
  <text x="596" y="228" fill="#ff6b6b" font-size="17">F</text>
  <text x="460" y="244" fill="#ff6b6b" font-size="14" text-anchor="middle">△DEF</text>
  <path d="M 118 92 A 30 30 0 0 1 162 92" fill="none" stroke="#4da3ff" stroke-width="2"/>
  <path d="M 430 92 A 30 30 0 0 1 490 92" fill="none" stroke="#ff6b6b" stroke-width="2"/>
  <text x="310" y="135" fill="#4fd37a" font-size="14" text-anchor="middle">AA / SSS / SAS</text>
<text x="310" y="294" fill="#999" font-size="11" text-anchor="middle">*Note: Concept diagram only. Refer to textbook image.</text></svg>`;

if (window.class10MathsCh6.understand && window.class10MathsCh6.understand[1]) window.class10MathsCh6.understand[1].svg = bptSvg;
if (window.class10MathsCh6.understand && window.class10MathsCh6.understand[2]) window.class10MathsCh6.understand[2].svg = similarTrianglesSvg;
if (window.class10MathsCh6.examples && window.class10MathsCh6.examples[0]) window.class10MathsCh6.examples[0].svg = bptSvg;

