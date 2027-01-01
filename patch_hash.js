const fs = require('fs');
let s = fs.readFileSync('app.js', 'utf8');

const oldBlock = `    const st = {};
    if (m.unit && m.subject && m.class) st.level = 'unit';
    else if (m.subject && m.class) st.level = 'subject';
    else if (m.class) st.level = 'class';
    else st.level = 'home';
    st.classId = m.class; st.subjectId = m.subject; st.unitId = m.unit;
    if (st.level !== 'home') { _restoredOnce = true; applyHashState(st); }`;

const newBlock = `    const st = {};
    if (m.board) { st.level = 'board'; st.file = m.board; st.key = m.boardKey || ''; }
    else if (m.mock) { st.level = 'mock'; st.file = m.mock; st.key = m.mockKey || ''; }
    else if (m.unit && m.subject && m.class) st.level = 'unit';
    else if (m.subject && m.class) st.level = 'subject';
    else if (m.class) st.level = 'class';
    else st.level = 'home';
    st.classId = m.class; st.subjectId = m.subject; st.unitId = m.unit;
    if (st.level !== 'home') { _restoredOnce = true; applyHashState(st); }`;

if (s.includes(oldBlock)) {
  s = s.replace(oldBlock, newBlock);
  fs.writeFileSync('app.js', s, 'utf8');
  console.log('Patched _restoreFromHash to support board & mock routes');
} else {
  console.log('Old block not found — check formatting');
}
