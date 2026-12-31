const fs = require('fs');
const path = require('path');

const html = fs.readFileSync('index.html', 'utf8');

// Match all <script src="..."></script> tags in order
const re = /<script[^>]*src=["']([^"']+)["'][^>]*>\s*<\/script>/g;
const scripts = [];
let m;
while ((m = re.exec(html)) !== null) {
  scripts.push({ match: m[0], src: m[1], index: m.index });
}

console.log('Total script tags:', scripts.length);

// Separate app.js and svg-disclaimer.js (keep them out of the bundle)
const keepSeparate = ['app.js', 'svg-disclaimer.js', 'tab-disclaimer.js'];
const dataScripts = scripts.filter(s => {
  const base = s.src.split('/').pop().split('?')[0];
  return !keepSeparate.some(k => base.startsWith(k.split('.')[0]));
});

console.log('Data scripts to bundle:', dataScripts.length);

// Build bundle
let bundle = '// AUTO-GENERATED bundle-all.js — do not edit by hand\n\n';
for (const s of dataScripts) {
  const file = s.src.split('?')[0]; // strip cache-busting ?v=3
  if (!fs.existsSync(file)) {
    console.warn('MISSING FILE (skipped):', file);
    continue;
  }
  bundle += '\n/* ===== ' + file + ' ===== */\n';
  bundle += fs.readFileSync(file, 'utf8') + '\n';
}
fs.writeFileSync('bundle-all.js', bundle, 'utf8');
console.log('Bundle written:', (fs.statSync('bundle-all.js').size / 1024 / 1024).toFixed(2), 'MB');

// Rewrite index.html: remove all data scripts, keep app.js + svg-disclaimer.js
let newHtml = html;
// Remove the data script tags (in reverse order to keep indexes valid)
for (let i = dataScripts.length - 1; i >= 0; i--) {
  newHtml = newHtml.slice(0, dataScripts[i].index) + newHtml.slice(dataScripts[i].index + dataScripts[i].match.length);
}

// Insert <script src="bundle-all.js"></script> before the first remaining <script src="app.js"
const appScriptRe = /<script[^>]*src=["']app\.js[^"']*["'][^>]*>/;
const appMatch = newHtml.match(appScriptRe);
if (!appMatch) {
  console.error('Could not find app.js tag to insert bundle before — abort');
  process.exit(1);
}
const insertPos = appMatch.index;
newHtml = newHtml.slice(0, insertPos) + '<script src="bundle-all.js"></script>\n    ' + newHtml.slice(insertPos);

fs.writeFileSync('index.html.bak', html, 'utf8');
fs.writeFileSync('index.html', newHtml, 'utf8');
console.log('index.html rewritten (backup saved as index.html.bak)');
