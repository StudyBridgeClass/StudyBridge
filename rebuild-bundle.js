// rebuild-bundle.js — rebuilds bundle-all.js from existing file list + any new data files
const fs = require('fs');
const path = require('path');

const bundlePath = 'bundle-all.js';
const oldBundle = fs.readFileSync(bundlePath, 'utf8');

// Extract current file list from old bundle markers
const files = [];
const re = /^\/\* ===== (.+) ===== \*\/$/gm;
let m;
while ((m = re.exec(oldBundle)) !== null) files.push(m[1]);

// Add any new data/**/*.js files that aren't in the list yet
function walk(dir, out) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (name.endsWith('.js')) out.push(p.replace(/\\/g, '/'));
  }
}
const dataFiles = [];
walk('data', dataFiles);

for (const f of dataFiles) {
  if (!files.includes(f)) files.push(f);
}

// Rebuild
let bundle = '// AUTO-GENERATED bundle-all.js — do not edit by hand\n\n';
for (const f of files) {
  if (!fs.existsSync(f)) { console.warn('MISSING:', f); continue; }
  bundle += '\n/* ===== ' + f + ' ===== */\n' + fs.readFileSync(f, 'utf8') + '\n';
}
fs.writeFileSync(bundlePath, bundle, 'utf8');
console.log('Rebuilt bundle-all.js with', files.length, 'files,', (fs.statSync(bundlePath).size/1048576).toFixed(2), 'MB');
