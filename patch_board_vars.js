const fs = require('fs');
let s = fs.readFileSync('app.js', 'utf8');

// Locate the second openBoardExamInPage (the active one)
const startMarker = "window.openBoardExamInPage = function (file, key) {";
const startIdx = s.lastIndexOf(startMarker);
if (startIdx < 0) { console.log('Board renderer start not found'); process.exit(1); }

// Find the end of this IIFE — look for "console.log('StudyBridge in-page runners READY:"
const endMarker = "console.log('StudyBridge in-page runners READY:";
const endIdx = s.indexOf(endMarker, startIdx);
if (endIdx < 0) { console.log('End marker not found'); process.exit(1); }

let block = s.slice(startIdx, endIdx);

// Replace neutral dark colors with CSS vars
const map = {
  '#141b17': 'var(--card-bg)',
  '#151b18': 'var(--card-bg)',
  '#181f1b': 'var(--card-bg)',
  '#111813': 'var(--card-bg)',
  '#1b241f': 'var(--btn-secondary-bg)',
  '#1f2923': 'var(--btn-secondary-bg)',
  '#223128': 'var(--btn-secondary-bg)',
  '#23322a': 'var(--btn-secondary-bg)',
  '#23342a': 'var(--btn-secondary-bg)',
  '#101512': 'var(--input-bg)',
  '#2b3a31': 'var(--border-color)',
  '#2a3830': 'var(--border-color)',
  '#2d3e34': 'var(--border-color)',
  '#2e3d34': 'var(--border-color)',
  '#2e3f35': 'var(--border-color)',
  '#2f4036': 'var(--border-color)',
  '#28362e': 'var(--border-color)',
  '#3a5042': 'var(--border-color)',
  '#e8f1eb': 'var(--text-color)',
  '#d6e6dc': 'var(--text-color)',
  '#cfe3d6': 'var(--text-color)',
  '#a8b8ae': 'var(--text-color)',
  '#8ee6ae': 'var(--accent-color)',
  '#4fd37a': 'var(--accent-color)'
};

let count = 0;
for (const [k, v] of Object.entries(map)) {
  const re = new RegExp(k, 'gi');
  block = block.replace(re, () => { count++; return v; });
}

s = s.slice(0, startIdx) + block + s.slice(endIdx);
fs.writeFileSync('app.js', s, 'utf8');
console.log('Replaced', count, 'color tokens in board renderer with CSS vars');
