const fs = require('fs');
let s = fs.readFileSync('app.js', 'utf8');

const startMarker = "window.openBoardExamInPage = function (file, key) {";
const startIdx = s.lastIndexOf(startMarker);
const endMarker = "console.log('StudyBridge in-page runners READY:";
const endIdx = s.indexOf(endMarker, startIdx);

let block = s.slice(startIdx, endIdx);

// Fix question grid dark colors
block = block.replace(/#1d2722/gi, 'var(--btn-secondary-bg)');
block = block.replace(/#1d472b/gi, 'var(--accent-color)');
block = block.replace(/#2e3f35/gi, 'var(--border-color)');
// Text colors already replaced globally but just in case:
block = block.replace(/#a8b8ae/gi, 'var(--text-color)');
block = block.replace(/#8ee6ae/gi, 'var(--accent-color)');

s = s.slice(0, startIdx) + block + s.slice(endIdx);
fs.writeFileSync('app.js', s, 'utf8');
console.log('Patched question grid colors for light/sepia');
