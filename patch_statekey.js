const fs = require('fs');
let s = fs.readFileSync('app.js', 'utf8');
s = s.replace(/const stateKey = 'sb_board_' \+ key;/g, "const stateKey = 'sb_board_v2_' + key;");
fs.writeFileSync('app.js', s, 'utf8');
console.log('Changed stateKey to sb_board_v2_ (forces fresh state)');
