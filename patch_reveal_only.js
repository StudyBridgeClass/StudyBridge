const fs = require('fs');
let s = fs.readFileSync('app.js', 'utf8');
const oldLine = "if (qState.revealed) { rBox.style.display = 'block'; rBox.textContent = rubricHtml; se.style.display = 'flex'; }";
const newLine = "/* auto-reveal disabled */";
if (s.includes(oldLine)) {
  s = s.replace(oldLine, newLine);
  fs.writeFileSync('app.js', s, 'utf8');
  console.log('Patched: auto-reveal removed');
} else {
  console.log('Line not found');
}
