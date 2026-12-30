const fs = require('fs');
const BT = String.fromCharCode(96); // backtick
let s = fs.readFileSync('app.js', 'utf8');

// 1) Remove Science/Maths full mock blocks from renderSubjectView
const sciStart = s.indexOf("  if (currentClassId === 'class10' && currentSubjectId === 'science') {");
const engStart = s.indexOf('  // === CLASS 10 ENGLISH MOCKS ===');
if (sciStart >= 0 && engStart > sciStart) {
  s = s.slice(0, sciStart) + s.slice(engStart);
  console.log('Removed Science/Maths mock blocks');
}

// 2) Find renderClassView start and end
const fnStart = s.indexOf('function renderClassView() {');
const fnEnd = s.indexOf('function renderSubjectView() {');
if (fnStart < 0 || fnEnd < 0) { console.log('renderClassView anchors not found'); process.exit(1); }

// Build new renderClassView function body using plain strings + BT for template literals
const newFn = [
'function renderClassView() {',
'  const cls = curriculum.getClass(currentClassId);',
'  if (!cls) return;',
'',
'  content.innerHTML = ',
'    \'<div class="level-view">\' +',
'    \'  <div class="level-header">\' +',
'    \'    <button type="button" class="back-btn" id="back-from-class"><span class="back-icon">◀</span> Back</button>\' +',
'    \'    <div><h1>\' + escapeHtml(cls.name) + \'</h1><div class="level-subtitle">Choose a subject</div></div>\' +',
'    \'  </div>\' +',
'    \'  <div class="sections-title">📘 Subjects</div>\' +',
'    \'  <div class="entity-grid" id="subject-grid"></div>\' +',
'    \'  <div class="sections-title" id="mock-title" style="display:none;margin-top:24px;">📝 Mock Tests</div>\' +',
'    \'  <div class="entity-grid" id="mock-grid" style="display:none;"></div>\' +',
'    \'</div>\';',
'',
'  document.getElementById(\'back-from-class\').addEventListener(\'click\', () => goBack());',
'',
'  const grid = document.getElementById(\'subject-grid\');',
'  const hiddenMockSubjects = [\'english-fullmocks\', \'hindi-fullmocks\', \'sst-fullmocks\'];',
'  const visibleSubjects = currentClassId === \'class10\' ? cls.subjects.filter(s => !hiddenMockSubjects.includes(s.id)) : cls.subjects;',
'  grid.innerHTML = visibleSubjects.map(sub => {',
'    return \'<div class="entity-card \' + (sub.available ? \'available\' : \'coming-soon\') + \'" data-subject="\' + sub.id + \'" \' + (sub.available ? \'\' : \'disabled\') + \'>\' +',
'      \'<span class="entity-emoji">\' + sub.emoji + \'</span>\' +',
'      \'<div class="entity-name">\' + escapeHtml(sub.name) + \'</div>\' +',
'      \'<div class="entity-status">\' + (sub.available ? \'Available\' : \'Coming Soon\') + \'</div>\' +',
'      (sub.available ? \'<button type="button" class="start-btn">Open</button>\' : \'\') +',
'      \'</div>\';',
'  }).join(\'\');',
'',
'  if (currentClassId === \'class10\') {',
'    const mockGrid = document.getElementById(\'mock-grid\');',
'    const mockTitle = document.getElementById(\'mock-title\');',
'    if (mockGrid && mockTitle) {',
'      const mockList = [',
'        { href: \'fullmock.html\', name: \'Science Full Mock 1 (80 marks)\', sub: \'3 hours • Sections A/B/C\', emoji: \'🧪\' },',
'        { href: \'fullmock2.html\', name: \'Science Full Mock 2 (80 marks)\', sub: \'3 hours • Sections A/B/C\', emoji: \'🧪\' },',
'        { href: \'mathsfullmock.html\', name: \'Maths Full Mock 1 (80 marks)\', sub: \'3 hours • Sections A–E\', emoji: \'🧮\' },',
'        { href: \'mathsfullmock2.html\', name: \'Maths Full Mock 2 (80 marks)\', sub: \'3 hours • Sections A–E\', emoji: \'🧮\' },',
'        { href: \'fullmock.html?file=data/class10/english-fullmock1.js&key=class10EnglishFullMock1\', name: \'English Full Mock 1 (80 marks)\', sub: \'3 hours • First Flight + Footprints\', emoji: \'📘\' },',
'        { href: \'fullmock.html?file=data/class10/english-fullmock2.js&key=class10EnglishFullMock2\', name: \'English Full Mock 2 (80 marks)\', sub: \'3 hours • First Flight + Footprints\', emoji: \'📘\' },',
'        { href: \'fullmock.html?file=data/class10/hindi-fullmock1.js&key=class10HindiFullMock1\', name: \'Hindi Full Mock 1 (80 marks)\', sub: \'3 hours • Sparsh + Sanchayan\', emoji: \'📕\' },',
'        { href: \'fullmock.html?file=data/class10/hindi-fullmock2.js&key=class10HindiFullMock2\', name: \'Hindi Full Mock 2 (80 marks)\', sub: \'3 hours • Sparsh + Sanchayan\', emoji: \'📕\' },',
'        { href: \'fullmock.html?file=data/class10/sst-fullmock1.js&key=class10SstFullMock1\', name: \'SST Full Mock 1 (80 marks)\', sub: \'3 hours • Hist + Geo + Pol + Eco\', emoji: \'🌍\' },',
'        { href: \'fullmock.html?file=data/class10/sst-fullmock2.js&key=class10SstFullMock2\', name: \'SST Full Mock 2 (80 marks)\', sub: \'3 hours • Hist + Geo + Pol + Eco\', emoji: \'🌍\' },',
'        { href: \'fullmock.html?file=data/class10/english-grammar-mock.js&key=class10EnglishGrammarMock1\', name: \'English Grammar Mock (40 marks)\', sub: \'90 min • Grammar + Writing\', emoji: \'✍️\' }',
'      ];',
'      mockTitle.style.display = \'block\';',
'      mockGrid.style.display = \'grid\';',
'      mockGrid.innerHTML = mockList.map(m => {',
'        return \'<a href="\' + m.href + \'" class="entity-card" style="border:2px solid #4fd37a;background:rgba(79,211,122,0.08);text-decoration:none;">\' +',
'          \'<div class="entity-emoji" style="font-size:42px;">\' + m.emoji + \'</div>\' +',
'          \'<div class="entity-name" style="color:#4fd37a;">\' + m.name + \'</div>\' +',
'          \'<div class="entity-status" style="color:#4fd37a;">\' + m.sub + \'</div>\' +',
'          \'<div style="margin-top:10px;"><span class="start-btn" style="display:inline-block;background:#4fd37a;color:#111;padding:6px 14px;border-radius:6px;font-weight:bold;">Start Test</span></div>\' +',
'          \'</a>\';',
'      }).join(\'\');',
'    }',
'  }',
'',
'  grid.querySelectorAll(\'.entity-card\').forEach(card => {',
'    card.addEventListener(\'click\', () => {',
'      const subjectId = card.dataset.subject;',
'      const sub = cls.subjects.find(s => s.id === subjectId);',
'      if (!sub) return;',
'      if (!sub.available) { toast(sub.name + \' is coming soon!\'); return; }',
'      switchLevel(\'subject\', currentClassId, subjectId);',
'    });',
'  });',
'}',
''
].join('\n');

s = s.slice(0, fnStart) + newFn + s.slice(fnEnd);
fs.writeFileSync('app.js', s, 'utf8');
console.log('SUCCESS: renderClassView replaced with clean Subjects + Mock Tests layout');
