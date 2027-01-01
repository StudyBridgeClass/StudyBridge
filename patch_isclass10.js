const fs = require('fs');
let s = fs.readFileSync('app.js', 'utf8');

const oldFn = `  function isClass10Chapter() {
    if (!currentUnitId) return false;
    return currentUnitId.startsWith('class10-science-') || currentUnitId.startsWith('class10-maths-');
  }`;

const newFn = `  function isClass10Chapter() {
    if (!currentUnitId) return false;
    return currentUnitId.startsWith('class10-science-')
      || currentUnitId.startsWith('class10-maths-')
      || currentUnitId.startsWith('class11-physics-')
      || currentUnitId.startsWith('class11-chemistry-')
      || currentUnitId.startsWith('class11-maths-')
      || currentUnitId.startsWith('class11-biology-');
  }`;

if (s.includes(oldFn)) {
  s = s.replace(oldFn, newFn);
  fs.writeFileSync('app.js', s, 'utf8');
  console.log('Patched isClass10Chapter for Class 11');
} else {
  console.log('old isClass10Chapter not found — check formatting');
}
