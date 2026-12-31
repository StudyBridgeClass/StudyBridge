window.class10MathsCh8 = window.class10MathsCh8 || {};

// 1. Main Trigonometry Right Triangle (Hyp / Opp / Adj + ratios)
const trigTriangleSvg = `
<svg viewBox="0 0 760 360" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- Title -->
  <text x="280" y="26" fill="#ffffff" font-size="16" text-anchor="middle">Right Triangle with angle θ</text>

  <!-- Right triangle: A top-left, B bottom-left (90°), C bottom-right -->
  <polygon points="90,70 90,270 490,270" fill="rgba(79,211,122,0.06)" stroke="#4fd37a" stroke-width="3" stroke-linejoin="round"/>

  <!-- Right angle square at B -->
  <polyline points="90,245 115,245 115,270" fill="none" stroke="#fff" stroke-width="2.5"/>

  <!-- Angle arc at A (θ) -->
  <path d="M 90 135 A 65 65 0 0 1 148 95" fill="none" stroke="#f5c542" stroke-width="2.5"/>
  <text x="128" y="128" fill="#f5c542" font-size="20" font-weight="bold">θ</text>

  <!-- Vertices -->
  <circle cx="90" cy="70" r="5" fill="#fff"/>
  <circle cx="90" cy="270" r="5" fill="#fff"/>
  <circle cx="490" cy="270" r="5" fill="#fff"/>

  <!-- Vertex labels -->
  <text x="74" y="62" fill="#fff" font-size="18">A</text>
  <text x="72" y="290" fill="#fff" font-size="18">B</text>
  <text x="500" y="290" fill="#fff" font-size="18">C</text>

  <!-- Side labels -->
  <text x="66" y="180" fill="#f5c542" font-size="15" text-anchor="middle" transform="rotate(-90 66 180)">Adjacent (AB)</text>
  <text x="290" y="298" fill="#4da3ff" font-size="15" text-anchor="middle">Opposite (BC)</text>
  <text x="320" y="150" fill="#ff8a65" font-size="15" text-anchor="middle" transform="rotate(26.5 320 150)">Hypotenuse (AC)</text>

  <!-- Ratios panel on the right -->
  <rect x="530" y="80" width="210" height="200" rx="10" fill="#252a31" stroke="#3a4149" stroke-width="1.5"/>
  <text x="635" y="108" fill="#4fd37a" font-size="15" text-anchor="middle" font-weight="bold">Ratios</text>
  <text x="545" y="142" fill="#c9d1d9" font-size="14">sin θ = Opposite / Hypotenuse</text>
  <text x="545" y="174" fill="#c9d1d9" font-size="14">cos θ = Adjacent / Hypotenuse</text>
  <text x="545" y="206" fill="#c9d1d9" font-size="14">tan θ = Opposite / Adjacent</text>
  <text x="545" y="248" fill="#f5c542" font-size="13">Remember: SOH · CAH · TOA</text>
</svg>`;

// 2. Standard Angles Table (0°, 30°, 45°, 60°, 90°)
const standardAnglesSvg = `
<svg viewBox="0 0 760 260" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <text x="380" y="26" fill="#ffffff" font-size="16" text-anchor="middle">Trigonometric Ratios of Standard Angles</text>

  <!-- Header row -->
  <rect x="20" y="46" width="140" height="40" fill="#2e8b57" stroke="#3a4149"/>
  <rect x="160" y="46" width="120" height="40" fill="#2e8b57" stroke="#3a4149"/>
  <rect x="280" y="46" width="120" height="40" fill="#2e8b57" stroke="#3a4149"/>
  <rect x="400" y="46" width="120" height="40" fill="#2e8b57" stroke="#3a4149"/>
  <rect x="520" y="46" width="120" height="40" fill="#2e8b57" stroke="#3a4149"/>
  <rect x="640" y="46" width="100" height="40" fill="#2e8b57" stroke="#3a4149"/>

  <text x="90" y="72" fill="#fff" font-size="14" text-anchor="middle" font-weight="bold">Ratio</text>
  <text x="220" y="72" fill="#fff" font-size="14" text-anchor="middle" font-weight="bold">0°</text>
  <text x="340" y="72" fill="#fff" font-size="14" text-anchor="middle" font-weight="bold">30°</text>
  <text x="460" y="72" fill="#fff" font-size="14" text-anchor="middle" font-weight="bold">45°</text>
  <text x="580" y="72" fill="#fff" font-size="14" text-anchor="middle" font-weight="bold">60°</text>
  <text x="690" y="72" fill="#fff" font-size="14" text-anchor="middle" font-weight="bold">90°</text>

  <!-- Row: sin -->
  <rect x="20" y="86" width="140" height="38" fill="#252a31" stroke="#3a4149"/>
  <rect x="160" y="86" width="120" height="38" fill="#252a31" stroke="#3a4149"/>
  <rect x="280" y="86" width="120" height="38" fill="#252a31" stroke="#3a4149"/>
  <rect x="400" y="86" width="120" height="38" fill="#252a31" stroke="#3a4149"/>
  <rect x="520" y="86" width="120" height="38" fill="#252a31" stroke="#3a4149"/>
  <rect x="640" y="86" width="100" height="38" fill="#252a31" stroke="#3a4149"/>
  <text x="90" y="111" fill="#4da3ff" font-size="14" text-anchor="middle" font-weight="bold">sin θ</text>
  <text x="220" y="111" fill="#fff" font-size="14" text-anchor="middle">0</text>
  <text x="340" y="111" fill="#fff" font-size="14" text-anchor="middle">1/2</text>
  <text x="460" y="111" fill="#fff" font-size="14" text-anchor="middle">1/√2</text>
  <text x="580" y="111" fill="#fff" font-size="14" text-anchor="middle">√3/2</text>
  <text x="690" y="111" fill="#fff" font-size="14" text-anchor="middle">1</text>

  <!-- Row: cos -->
  <rect x="20" y="124" width="140" height="38" fill="#1e1e1e" stroke="#3a4149"/>
  <rect x="160" y="124" width="120" height="38" fill="#1e1e1e" stroke="#3a4149"/>
  <rect x="280" y="124" width="120" height="38" fill="#1e1e1e" stroke="#3a4149"/>
  <rect x="400" y="124" width="120" height="38" fill="#1e1e1e" stroke="#3a4149"/>
  <rect x="520" y="124" width="120" height="38" fill="#1e1e1e" stroke="#3a4149"/>
  <rect x="640" y="124" width="100" height="38" fill="#1e1e1e" stroke="#3a4149"/>
  <text x="90" y="149" fill="#4fd37a" font-size="14" text-anchor="middle" font-weight="bold">cos θ</text>
  <text x="220" y="149" fill="#fff" font-size="14" text-anchor="middle">1</text>
  <text x="340" y="149" fill="#fff" font-size="14" text-anchor="middle">√3/2</text>
  <text x="460" y="149" fill="#fff" font-size="14" text-anchor="middle">1/√2</text>
  <text x="580" y="149" fill="#fff" font-size="14" text-anchor="middle">1/2</text>
  <text x="690" y="149" fill="#fff" font-size="14" text-anchor="middle">0</text>

  <!-- Row: tan -->
  <rect x="20" y="162" width="140" height="38" fill="#252a31" stroke="#3a4149"/>
  <rect x="160" y="162" width="120" height="38" fill="#252a31" stroke="#3a4149"/>
  <rect x="280" y="162" width="120" height="38" fill="#252a31" stroke="#3a4149"/>
  <rect x="400" y="162" width="120" height="38" fill="#252a31" stroke="#3a4149"/>
  <rect x="520" y="162" width="120" height="38" fill="#252a31" stroke="#3a4149"/>
  <rect x="640" y="162" width="100" height="38" fill="#252a31" stroke="#3a4149"/>
  <text x="90" y="187" fill="#f5c542" font-size="14" text-anchor="middle" font-weight="bold">tan θ</text>
  <text x="220" y="187" fill="#fff" font-size="14" text-anchor="middle">0</text>
  <text x="340" y="187" fill="#fff" font-size="14" text-anchor="middle">1/√3</text>
  <text x="460" y="187" fill="#fff" font-size="14" text-anchor="middle">1</text>
  <text x="580" y="187" fill="#fff" font-size="14" text-anchor="middle">√3</text>
  <text x="690" y="187" fill="#fff" font-size="14" text-anchor="middle">∞</text>

  <text x="380" y="232" fill="#999" font-size="12" text-anchor="middle">Tip: sin increases 0 → 1, cos decreases 1 → 0</text>
</svg>`;

// 3. Example 1 — 3-4-5 right triangle
const example345Svg = `
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <text x="280" y="26" fill="#ffffff" font-size="15" text-anchor="middle">△ABC: ∠B = 90°, AB = 3, BC = 4, AC = 5</text>
  <polygon points="90,60 90,240 410,240" fill="rgba(79,211,122,0.06)" stroke="#4fd37a" stroke-width="3" stroke-linejoin="round"/>
  <polyline points="90,216 114,216 114,240" fill="none" stroke="#fff" stroke-width="2.5"/>
  <circle cx="90" cy="60" r="5" fill="#fff"/>
  <circle cx="90" cy="240" r="5" fill="#fff"/>
  <circle cx="410" cy="240" r="5" fill="#fff"/>
  <text x="72" y="52" fill="#fff" font-size="17">A</text>
  <text x="72" y="260" fill="#fff" font-size="17">B</text>
  <text x="420" y="260" fill="#fff" font-size="17">C</text>
  <text x="70" y="160" fill="#f5c542" font-size="15" text-anchor="middle" transform="rotate(-90 70 160)">AB = 3</text>
  <text x="250" y="268" fill="#4da3ff" font-size="15" text-anchor="middle">BC = 4</text>
  <text x="275" y="140" fill="#ff8a65" font-size="15" text-anchor="middle" transform="rotate(28.6 275 140)">AC = 5</text>
  <text x="440" y="150" fill="#c9d1d9" font-size="13">sin A = 4/5</text>
  <text x="440" y="175" fill="#c9d1d9" font-size="13">cos A = 3/5</text>
  <text x="440" y="200" fill="#c9d1d9" font-size="13">tan A = 4/3</text>
</svg>`;

if (window.class10MathsCh8.understand && window.class10MathsCh8.understand[0]) window.class10MathsCh8.understand[0].svg = trigTriangleSvg;
if (window.class10MathsCh8.understand && window.class10MathsCh8.understand[2]) window.class10MathsCh8.understand[2].svg = standardAnglesSvg;
if (window.class10MathsCh8.examples && window.class10MathsCh8.examples[0]) window.class10MathsCh8.examples[0].svg = example345Svg;
