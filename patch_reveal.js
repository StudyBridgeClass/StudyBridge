const fs = require('fs');
let s = fs.readFileSync('app.js', 'utf8');
const oldLine = "if (qState.revealed) { rBox.style.display = 'block'; rBox.textContent = rubricHtml; se.style.display = 'flex'; }";
if (s.includes(oldLine)) {
  s = s.replace(oldLine, "// auto-reveal disabled: only button click shows rubric");
  fs.writeFileSync('app.js', s, 'utf8');
  console.log('Removed auto-reveal line');
} else {
  console.log('Auto-reveal line not found');
}
