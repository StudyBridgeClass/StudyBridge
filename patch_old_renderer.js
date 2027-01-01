const fs = require('fs');
let s = fs.readFileSync('app.js', 'utf8');

// Target the old renderer line: board-rubric-box without display:none
const oldLine = "'<div class=\"board-rubric-box\"></div><div class=\"board-selfeval\"><span style=\"color:#a8b8ae;font-size:0.88rem;\">Self-evaluate marks:</span></div></div>';";
const newLine = "'<div class=\"board-rubric-box\" style=\"display:none;\"></div><div class=\"board-selfeval\" style=\"display:none;\"><span style=\"color:#a8b8ae;font-size:0.88rem;\">Self-evaluate marks:</span></div></div>';";

if (s.includes(oldLine)) {
  s = s.replace(oldLine, newLine);
  fs.writeFileSync('app.js', s, 'utf8');
  console.log('Patched old renderer: rubric & selfeval hidden by default');
} else {
  console.log('Old renderer line not found — check formatting');
}
