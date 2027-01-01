const fs = require('fs');
let s = fs.readFileSync('app.js', 'utf8');

const needle = "try { state = JSON.parse(localStorage.getItem(stateKey) || '{}'); } catch {}";
const needle2 = "try { state = JSON.parse(localStorage.getItem(stateKey) || '{}'); } catch (e) {}";

const strip = `
      if (state && state.answers) {
        Object.keys(state.answers).forEach(function(uid) {
          if (state.answers[uid]) delete state.answers[uid].revealed;
        });
      }`;

let count = 0;
if (s.includes(needle)) {
  s = s.split(needle).join(needle + strip);
  count++;
}
if (s.includes(needle2)) {
  s = s.split(needle2).join(needle2 + strip);
  count++;
}

fs.writeFileSync('app.js', s, 'utf8');
console.log('Patched', count, 'state-load locations to strip revealed flags');
