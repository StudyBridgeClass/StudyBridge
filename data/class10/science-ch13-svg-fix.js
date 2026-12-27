window.class10ScienceCh13 = window.class10ScienceCh13 || {};

const foodChainSVG = `
<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- boxes: Grass, Deer, Lion -->
  <rect x="40" y="90" width="140" height="80" fill="rgba(79,211,122,0.10)" stroke="#4fd37a" stroke-width="2"/>
  <text x="80" y="135" fill="#fff" font-size="15">Grass</text>
  <text x="70" y="155" fill="#4fd37a" font-size="12">Producer</text>

  <rect x="250" y="90" width="140" height="80" fill="rgba(79,211,122,0.10)" stroke="#4fd37a" stroke-width="2"/>
  <text x="285" y="135" fill="#fff" font-size="15">Deer</text>
  <text x="270" y="155" fill="#4fd37a" font-size="12">Primary consumer</text>

  <rect x="460" y="90" width="140" height="80" fill="rgba(79,211,122,0.10)" stroke="#4fd37a" stroke-width="2"/>
  <text x="500" y="135" fill="#fff" font-size="15">Lion</text>
  <text x="475" y="155" fill="#4fd37a" font-size="12">Top carnivore</text>

  <!-- arrows -->
  <line x1="180" y1="130" x2="250" y2="130" stroke="#4fd37a" stroke-width="3"/>
  <polygon points="240,124 240,136 252,130" fill="#4fd37a"/>
  <line x1="390" y1="130" x2="460" y2="130" stroke="#4fd37a" stroke-width="3"/>
  <polygon points="450,124 450,136 462,130" fill="#4fd37a"/>

  <text x="40" y="50" fill="#4fd37a" font-size="14">Food chain: energy flows in one direction (10% law)</text>
  <text x="170" y="220" fill="#fff" font-size="13">Energy decreases at each trophic level</text>
</svg>`;

const energyPyramidSVG = `
<svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- Pyramid tiers: bottom wide, top narrow -->
  <polygon points="300,40 360,100 240,100" fill="rgba(79,211,122,0.2)" stroke="#4fd37a" stroke-width="2"/>
  <polygon points="240,100 360,100 410,165 190,165" fill="rgba(79,211,122,0.15)" stroke="#4fd37a" stroke-width="2"/>
  <polygon points="190,165 410,165 470,235 130,235" fill="rgba(79,211,122,0.1)" stroke="#4fd37a" stroke-width="2"/>
  <polygon points="130,235 470,235 540,305 60,305" fill="rgba(79,211,122,0.06)" stroke="#4fd37a" stroke-width="2"/>

  <!-- Labels & energy values per tier -->
  <text x="288" y="85" fill="#fff" font-size="12">Top (1 J)</text>
  <text x="255" y="140" fill="#fff" font-size="12">Secondary (10 J)</text>
  <text x="225" y="205" fill="#fff" font-size="12">Primary (100 J)</text>
  <text x="225" y="275" fill="#fff" font-size="13">Producers (1000 J)</text>

  <text x="20" y="30" fill="#4fd37a" font-size="14">Energy pyramid & 10% law (only 10% passes up each level)</text>
</svg>`;

const ozoneSVG = `
<svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- earth surface -->
  <path d="M 0 300 Q 320 260 640 300 L 640 340 L 0 340 Z" fill="#1f3b2f"/>
  <text x="280" y="325" fill="#fff" font-size="13">Earth</text>

  <!-- ozone layer band -->
  <path d="M 40 130 Q 320 90 600 130" fill="none" stroke="#4fd37a" stroke-width="6" stroke-dasharray="10 6"/>
  <text x="430" y="110" fill="#4fd37a" font-size="13">Ozone layer (O3)</text>

  <!-- ozone hole -->
  <path d="M 240 125 Q 300 105 360 125" fill="none" stroke="#ff5c5c" stroke-width="8"/>
  <text x="230" y="160" fill="#ff5c5c" font-size="12">Ozone hole (Antarctica)</text>

  <!-- CFCs going up -->
  <line x1="520" y1="280" x2="520" y2="150" stroke="#fff" stroke-width="2"/>
  <polygon points="514,170 526,170 520,145" fill="#fff"/>
  <text x="535" y="230" fill="#fff" font-size="12">CFCs rising</text>

  <!-- UV rays coming down through hole -->
  <line x1="300" y1="40" x2="300" y2="280" stroke="#ff5c5c" stroke-width="2" stroke-dasharray="6 4"/>
  <polygon points="294,260 306,260 300,282" fill="#ff5c5c"/>
  <text x="310" y="60" fill="#ff5c5c" font-size="12">UV rays</text>

  <text x="20" y="30" fill="#4fd37a" font-size="14">Ozone depletion: CFCs destroy O3 layer → more UV reaches Earth</text>
</svg>`;

if (window.class10ScienceCh13.understand) {
  if (window.class10ScienceCh13.understand[1]) window.class10ScienceCh13.understand[1].svg = foodChainSVG;
  if (window.class10ScienceCh13.understand[2]) window.class10ScienceCh13.understand[2].svg = energyPyramidSVG;
  if (window.class10ScienceCh13.understand[4]) window.class10ScienceCh13.understand[4].svg = ozoneSVG;
}
