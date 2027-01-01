const fs = require('fs');
let s = fs.readFileSync('data/curriculum.js', 'utf8');

// Normalize line endings so anchor matches
s = s.replace(/\r\n/g, '\n');

const anchor = "\n  ],\n  getClass:";
const idx = s.indexOf(anchor);
if (idx < 0) { console.log('ANCHOR_NOT_FOUND'); process.exit(1); }

const class11 = `,
    {
      id: 'class-11',
      name: 'Class 11',
      emoji: '🎓',
      available: true,
      subjects: [
        {
          id: 'physics11',
          name: 'Physics',
          emoji: '⚛️',
          available: true,
          units: [
            { id: 'class11-physics-ch1', name: 'Ch 1: Units and Measurements', dataFile: 'data/class11/physics-ch1.js', dataRef: 'class11PhysicsCh1', available: true }
          ],
          tabs: [
            { id: 'startfromzero', label: 'Start From Zero' },
            { id: 'understand', label: 'Understand' },
            { id: 'examples', label: 'Examples' },
            { id: 'practice', label: 'Practice' },
            { id: 'exam', label: 'Exam-Style Qs' },
            { id: 'revision', label: 'Revision' },
            { id: 'mymistakes', label: 'My Mistakes' }
          ]
        },
        { id: 'chemistry11', name: 'Chemistry', emoji: '🧪', available: false, units: [] },
        { id: 'maths11', name: 'Maths', emoji: '📐', available: false, units: [] },
        { id: 'biology11', name: 'Biology', emoji: '🧬', available: false, units: [] },
        { id: 'accountancy11', name: 'Accountancy', emoji: '💼', available: false, units: [] },
        { id: 'business11', name: 'Business Studies', emoji: '📊', available: false, units: [] },
        { id: 'economics11', name: 'Economics', emoji: '💹', available: false, units: [] },
        { id: 'history11', name: 'History', emoji: '🏛️', available: false, units: [] },
        { id: 'political11', name: 'Political Science', emoji: '🗳️', available: false, units: [] },
        { id: 'geography11', name: 'Geography', emoji: '🌍', available: false, units: [] },
        { id: 'psychology11', name: 'Psychology', emoji: '🧠', available: false, units: [] }
      ]
    }`;

s = s.slice(0, idx) + class11 + s.slice(idx);
fs.writeFileSync('data/curriculum.js', s, 'utf8');
console.log('Class 11 inserted OK');
