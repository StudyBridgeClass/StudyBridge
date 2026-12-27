window.class10ScienceCh10 = window.class10ScienceCh10 || {};

const eyeSVG = `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- eye outline almond -->
  <path d="M 110 160 Q 320 70 530 160 Q 320 250 110 160 Z" fill="rgba(79,211,122,0.06)" stroke="#4fd37a" stroke-width="3"/>
  <!-- cornea bulge left -->
  <path d="M 110 130 Q 55 160 110 190" fill="none" stroke="#4fd37a" stroke-width="3"/>
  <!-- iris flaps -->
  <line x1="185" y1="115" x2="185" y2="145" stroke="#fff" stroke-width="3"/>
  <line x1="185" y1="175" x2="185" y2="205" stroke="#fff" stroke-width="3"/>
  <!-- lens -->
  <ellipse cx="240" cy="160" rx="16" ry="42" fill="none" stroke="#fff" stroke-width="3"/>
  <!-- retina arc inside right -->
  <path d="M 500 118 Q 558 160 500 202" fill="none" stroke="#4fd37a" stroke-width="4"/>
  <!-- optic nerve -->
  <line x1="525" y1="160" x2="615" y2="160" stroke="#4fd37a" stroke-width="3"/>
  <!-- light rays bending at lens to retina -->
  <line x1="20" y1="135" x2="240" y2="135" stroke="#fff" stroke-width="2"/>
  <line x1="20" y1="185" x2="240" y2="185" stroke="#fff" stroke-width="2"/>
  <line x1="240" y1="135" x2="500" y2="160" stroke="#fff" stroke-width="2"/>
  <line x1="240" y1="185" x2="500" y2="160" stroke="#fff" stroke-width="2"/>
  <!-- labels -->
  <text x="30" y="55" fill="#fff" font-size="13">Light rays</text>
  <text x="45" y="105" fill="#fff" font-size="13">Cornea</text>
  <line x1="80" y1="112" x2="95" y2="135" stroke="#aaa" stroke-width="1"/>
  <text x="150" y="105" fill="#fff" font-size="13">Iris</text>
  <text x="150" y="225" fill="#fff" font-size="12">Pupil</text>
  <text x="215" y="220" fill="#fff" font-size="13">Lens</text>
  <text x="470" y="110" fill="#fff" font-size="13">Retina</text>
  <text x="550" y="150" fill="#fff" font-size="13">Optic Nerve</text>
  <text x="20" y="25" fill="#4fd37a" font-size="14">Human Eye — labelled structure</text>
</svg>`;

const myopiaSVG = `
<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <!-- eye outline on right -->
  <path d="M 280 90 Q 450 40 600 150 Q 450 260 280 210 Q 230 150 280 90 Z" fill="rgba(79,211,122,0.06)" stroke="#4fd37a" stroke-width="3"/>
  <!-- retina arc -->
  <path d="M 540 105 Q 600 150 540 195" fill="none" stroke="#4fd37a" stroke-width="4"/>
  <!-- concave lens outside left -->
  <path d="M 180 110 Q 160 150 180 190 Q 200 150 180 110 Z" fill="none" stroke="#4fd37a" stroke-width="3"/>
  <text x="140" y="100" fill="#4fd37a" font-size="13">Concave lens</text>
  <!-- parallel rays from far left -->
  <line x1="20" y1="130" x2="180" y2="130" stroke="#fff" stroke-width="2"/>
  <line x1="20" y1="170" x2="180" y2="170" stroke="#fff" stroke-width="2"/>
  <!-- after concave lens diverge slightly then converge at retina -->
  <line x1="180" y1="130" x2="540" y2="150" stroke="#fff" stroke-width="2"/>
  <line x1="180" y1="170" x2="540" y2="150" stroke="#fff" stroke-width="2"/>
  <!-- without lens, dashed red converging earlier -->
  <line x1="20" y1="130" x2="450" y2="150" stroke="#ff5c5c" stroke-width="1.5" stroke-dasharray="6 5"/>
  <line x1="20" y1="170" x2="450" y2="150" stroke="#ff5c5c" stroke-width="1.5" stroke-dasharray="6 5"/>
  <circle cx="450" cy="150" r="4" fill="#ff5c5c"/>
  <text x="380" y="130" fill="#ff5c5c" font-size="12">Image before retina (without lens)</text>
  <text x="560" y="210" fill="#fff" font-size="12">Retina</text>
  <text x="20" y="25" fill="#4fd37a" font-size="14">Myopia — concave lens shifts image onto retina</text>
</svg>`;

const hyperSVG = `
<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#1e1e1e;border-radius:8px;">
  <path d="M 280 90 Q 450 40 600 150 Q 450 260 280 210 Q 230 150 280 90 Z" fill="rgba(79,211,122,0.06)" stroke="#4fd37a" stroke-width="3"/>
  <path d="M 540 105 Q 600 150 540 195" fill="none" stroke="#4fd37a" stroke-width="4"/>
  <!-- convex lens outside left -->
  <path d="M 180 105 Q 210 150 180 195 Q 150 150 180 105 Z" fill="none" stroke="#4fd37a" stroke-width="3"/>
  <text x="140" y="95" fill="#4fd37a" font-size="13">Convex lens</text>
  <!-- diverging rays from near object -->
  <line x1="20" y1="110" x2="180" y2="140" stroke="#fff" stroke-width="2"/>
  <line x1="20" y1="190" x2="180" y2="160" stroke="#fff" stroke-width="2"/>
  <!-- after convex lens converge at retina -->
  <line x1="180" y1="140" x2="540" y2="150" stroke="#fff" stroke-width="2"/>
  <line x1="180" y1="160" x2="540" y2="150" stroke="#fff" stroke-width="2"/>
  <!-- without lens, dashed red converging behind retina -->
  <line x1="20" y1="110" x2="620" y2="150" stroke="#ff5c5c" stroke-width="1.5" stroke-dasharray="6 5"/>
  <line x1="20" y1="190" x2="620" y2="150" stroke="#ff5c5c" stroke-width="1.5" stroke-dasharray="6 5"/>
  <circle cx="610" cy="150" r="4" fill="#ff5c5c"/>
  <text x="430" y="135" fill="#ff5c5c" font-size="12">Image behind retina (without lens)</text>
  <text x="560" y="210" fill="#fff" font-size="12">Retina</text>
  <text x="20" y="25" fill="#4fd37a" font-size="14">Hypermetropia — convex lens shifts image onto retina</text>
</svg>`;

if (window.class10ScienceCh10.understand) {
  if (window.class10ScienceCh10.understand[0]) window.class10ScienceCh10.understand[0].svg = eyeSVG;
  if (window.class10ScienceCh10.understand[2]) window.class10ScienceCh10.understand[2].svg = myopiaSVG + hyperSVG;
}
