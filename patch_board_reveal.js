const fs = require('fs');
let s = fs.readFileSync('app.js', 'utf8');

// 1) Remove auto-reveal line
const oldLine = "if (qState.revealed) { rBox.style.display = 'block'; rBox.textContent = rubricHtml; se.style.display = 'flex'; }";
if (s.includes(oldLine)) {
  s = s.replace(oldLine, "// auto-reveal removed: rubric hidden until user clicks");
  console.log('Removed auto-reveal line');
} else {
  console.log('Auto-reveal line not found');
}

// 2) On board paper load, clear old revealed flags in localStorage so nothing auto-shows
const marker = "const paper = window[key];";
const cleanup = `
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith('sb_board_')) {
            const obj = JSON.parse(localStorage.getItem(k) || '{}');
            if (obj && obj.answers) {
              Object.keys(obj.answers).forEach(function(uid) {
                if (obj.answers[uid]) delete obj.answers[uid].revealed;
              });
              localStorage.setItem(k, JSON.stringify(obj));
            }
          }
        }
      } catch (e) {}
`;
if (s.includes(marker)) {
  s = s.replace(marker, marker + cleanup);
  console.log('Added localStorage revealed-flag cleanup on board load');
} else {
  console.log('Marker not found');
}

fs.writeFileSync('app.js', s, 'utf8');
console.log('Done: app.js patched');
