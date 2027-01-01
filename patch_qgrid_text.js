const fs = require('fs');
let s = fs.readFileSync('app.js', 'utf8');

// Replace the question grid button color expression to use white text when done
const oldExpr = "(done ? 'var(--accent-color)' : 'var(--text-color)')";
const newExpr = "(done ? '#ffffff' : 'var(--text-color)')";

if (s.includes(oldExpr)) {
  s = s.replace(oldExpr, newExpr);
  fs.writeFileSync('app.js', s, 'utf8');
  console.log('Patched done-question text color to white');
} else {
  console.log('Expression not found — might need manual check');
}
