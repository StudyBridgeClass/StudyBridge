const fs = require('fs');
let s = fs.readFileSync('app.js', 'utf8');

// Old renderer: after `const se = card.querySelector('.board-selfeval');`
const oldAnchor = "const se = card.querySelector('.board-selfeval');";
const oldInsert = "const se = card.querySelector('.board-selfeval');\n            rBox.style.display = 'none';\n            se.style.display = 'none';";
let c1 = 0;
if (s.includes(oldAnchor)) { s = s.replace(oldAnchor, oldInsert); c1++; }

// New renderer: after `const se = card.querySelector('div[data-selfeval]');`
const newAnchor = "const se = card.querySelector('div[data-selfeval]');";
const newInsert = "const se = card.querySelector('div[data-selfeval]');\n            rBox.style.display = 'none';\n            se.style.display = 'none';";
let c2 = 0;
if (s.includes(newAnchor)) { s = s.replace(newAnchor, newInsert); c2++; }

fs.writeFileSync('app.js', s, 'utf8');
console.log('Patched force-hide in old renderer:', c1, '| new renderer:', c2);
