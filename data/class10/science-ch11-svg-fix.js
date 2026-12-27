window.class10ScienceCh11 = window.class10ScienceCh11 || {};

const simpleCircuitSVG = `
<svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- wires loop -->
  <rect x="90" y="80" width="480" height="160" fill="none" stroke="#4fd37a" stroke-width="3"/>

  <!-- cell at top center -->
  <line x1="300" y1="58" x2="300" y2="102" stroke="#fff" stroke-width="2"/>
  <line x1="320" y1="68" x2="320" y2="92" stroke="#fff" stroke-width="2"/>
  <text x="285" y="48" fill="#fff" font-size="13">Cell (+ −)</text>

  <!-- switch on right -->
  <line x1="570" y1="140" x2="540" y2="170" stroke="#fff" stroke-width="3"/>
  <text x="550" y="200" fill="#fff" font-size="13">Switch</text>

  <!-- ammeter on left -->
  <circle cx="90" cy="160" r="18" fill="none" stroke="#fff" stroke-width="3"/>
  <text x="84" y="165" fill="#fff" font-size="12">A</text>
  <text x="20" y="205" fill="#fff" font-size="12">Ammeter (in series)</text>

  <!-- bulb bottom center -->
  <circle cx="330" cy="240" r="18" fill="none" stroke="#fff" stroke-width="3"/>
  <text x="318" y="245" fill="#fff" font-size="13">B</text>
  <text x="360" y="235" fill="#fff" font-size="12">Bulb</text>

  <!-- voltmeter parallel across bulb (below) -->
  <path d="M 250 240 L 250 310 L 410 310 L 410 240" fill="none" stroke="#aaa" stroke-dasharray="5 4"/>
  <circle cx="330" cy="310" r="18" fill="none" stroke="#fff" stroke-width="3"/>
  <text x="324" y="315" fill="#fff" font-size="12">V</text>
  <text x="360" y="325" fill="#fff" font-size="12">Voltmeter (in parallel)</text>

  <text x="20" y="28" fill="#4fd37a" font-size="14">Simple electric circuit: ammeter in series, voltmeter in parallel across bulb</text>
</svg>`;

const seriesResistorsSVG = `
<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <line x1="40" y1="130" x2="120" y2="130" stroke="#4fd37a" stroke-width="3"/>
  <!-- resistor boxes -->
  <rect x="120" y="105" width="90" height="50" fill="none" stroke="#fff" stroke-width="3"/>
  <text x="150" y="135" fill="#fff" font-size="14">R1</text>
  <line x1="210" y1="130" x2="250" y2="130" stroke="#4fd37a" stroke-width="3"/>
  <rect x="250" y="105" width="90" height="50" fill="none" stroke="#fff" stroke-width="3"/>
  <text x="280" y="135" fill="#fff" font-size="14">R2</text>
  <line x1="340" y1="130" x2="380" y2="130" stroke="#4fd37a" stroke-width="3"/>
  <rect x="380" y="105" width="90" height="50" fill="none" stroke="#fff" stroke-width="3"/>
  <text x="410" y="135" fill="#fff" font-size="14">R3</text>
  <line x1="470" y1="130" x2="600" y2="130" stroke="#4fd37a" stroke-width="3"/>
  <!-- current arrows -->
  <polygon points="70,124 70,136 82,130" fill="#4fd37a"/>
  <text x="60" y="110" fill="#4fd37a" font-size="13">I</text>
  <text x="60" y="165" fill="#fff" font-size="13">Same current in all</text>
  <text x="20" y="30" fill="#4fd37a" font-size="14">Series resistors: Rs = R1 + R2 + R3; current same</text>
</svg>`;

const parallelResistorsSVG = `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <line x1="80" y1="60" x2="560" y2="60" stroke="#4fd37a" stroke-width="3"/>
  <line x1="80" y1="260" x2="560" y2="260" stroke="#4fd37a" stroke-width="3"/>
  <!-- 3 branches -->
  <line x1="180" y1="60" x2="180" y2="110" stroke="#4fd37a" stroke-width="3"/>
  <rect x="150" y="110" width="60" height="100" fill="none" stroke="#fff" stroke-width="3"/>
  <text x="170" y="165" fill="#fff" font-size="14">R1</text>
  <line x1="180" y1="210" x2="180" y2="260" stroke="#4fd37a" stroke-width="3"/>

  <line x1="320" y1="60" x2="320" y2="110" stroke="#4fd37a" stroke-width="3"/>
  <rect x="290" y="110" width="60" height="100" fill="none" stroke="#fff" stroke-width="3"/>
  <text x="310" y="165" fill="#fff" font-size="14">R2</text>
  <line x1="320" y1="210" x2="320" y2="260" stroke="#4fd37a" stroke-width="3"/>

  <line x1="460" y1="60" x2="460" y2="110" stroke="#4fd37a" stroke-width="3"/>
  <rect x="430" y="110" width="60" height="100" fill="none" stroke="#fff" stroke-width="3"/>
  <text x="450" y="165" fill="#fff" font-size="14">R3</text>
  <line x1="460" y1="210" x2="460" y2="260" stroke="#4fd37a" stroke-width="3"/>

  <text x="80" y="45" fill="#4fd37a" font-size="13">Same voltage across all branches</text>
  <text x="80" y="295" fill="#fff" font-size="13">Current divides: I = I1 + I2 + I3</text>
  <text x="20" y="30" fill="#4fd37a" font-size="14">Parallel resistors: 1/Rp = 1/R1 + 1/R2 + 1/R3</text>
</svg>`;

const ohmsLawGraphSVG = `
<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- axes -->
  <line x1="80" y1="260" x2="500" y2="260" stroke="#fff" stroke-width="2"/>
  <line x1="80" y1="260" x2="80" y2="40" stroke="#fff" stroke-width="2"/>
  <text x="460" y="290" fill="#fff" font-size="13">I (A)</text>
  <text x="40" y="50" fill="#fff" font-size="13">V (V)</text>
  <!-- straight line through origin (slope = R) -->
  <line x1="80" y1="260" x2="440" y2="70" stroke="#4fd37a" stroke-width="3"/>
  <text x="300" y="110" fill="#4fd37a" font-size="13">V ∝ I</text>
  <text x="320" y="140" fill="#4fd37a" font-size="13">slope = R</text>
  <circle cx="80" cy="260" r="4" fill="#fff"/>
  <text x="60" y="280" fill="#fff" font-size="12">O</text>
  <text x="20" y="30" fill="#4fd37a" font-size="14">Ohm's law V–I graph: straight line through origin</text>
</svg>`;

// attach to understand cards
if (window.class10ScienceCh11.understand) {
  if (window.class10ScienceCh11.understand[0]) window.class10ScienceCh11.understand[0].svg = simpleCircuitSVG;
  if (window.class10ScienceCh11.understand[3]) window.class10ScienceCh11.understand[3].svg = seriesResistorsSVG + parallelResistorsSVG;
  if (window.class10ScienceCh11.understand[1]) window.class10ScienceCh11.understand[1].svg = ohmsLawGraphSVG;
}
