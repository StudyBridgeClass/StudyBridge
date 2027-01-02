# StudyBridge — Project Context (Ollama Cheat Sheet)

## Path & Environment
- Root: C:\Users\Asish Kumar Hembram\StudyBridge
- Windows PowerShell ONLY. Always start commands with: Set-Location "C:\Users\Asish Kumar Hembram\StudyBridge";
- Offline EdTech SPA for CBSE (Class 1, 10, 11).
- User copies/pastes PowerShell commands only. Never edit files manually.

## Architecture (NEVER paste bundle-all.js into AI — it is 2.8MB auto-generated)
- `index.html` loads `bundle-all.js?v=YYYYMMDD`, `app.js?v=YYYYMMDDHHMM`, `svg-disclaimer.js`.
- `data/curriculum.js`: defines classes, subjects, units (dataFile, dataRef), tabs.
- `data/class11/<subject>-ch<N>.js` (+ `-mock`, `-exam`, `-exam2..4`): chapter data files.
- `bundle-all.js`: rebuilt via `node .\rebuild-bundle.js` (auto-includes all data/*.js).
- `app.js`: SPA logic. `isClass10Chapter()` returns true for `class10-science-*`, `class10-maths-*`, `class11-<subject>-*` → uses Class 10 style 6 tabs (Understand, Examples, Practice, Exam-Style Qs, Revision, Mock Test).

## Exact Option B Chapter Pattern (Every Ch has 6 files)
1. `<subj>-ch<N>.js` → `window.class11<Subj>Ch<N>`:
   - `chapter`, `tagline`
   - `startFromZero`: `intro`, `diagnostic` (5 MCQs: question, options[4], correct index, explanation), `refreshers` (3 items: title, content)
   - `understand`: 5 items (title, content)
   - `examples`: 6 items (title, steps[], answer, why)
   - `practice`: 6 MCQs (question, options[4], answer, diagnosis[4], improveHint) — note `answer` (not `correct`) + `diagnosis` array
   - `revision`: 8 strings
2. `<subj>-ch<N>-mock.js` → `window.class11<Subj>Ch<N>Mock` (title, durationMinutes:30, totalMarks:10, questions: 10 MCQs with `correct` & `explanation`)
3. `<subj>-ch<N>-exam.js` → `window.class11<Subj>Ch<N>Exam` (disclaimer, 8 `mcqs`, 3 `assertionReason`, 3 `shortAnswers`, 2 `longAnswers` with `markingPoints`)
4. `<subj>-ch<N>-exam2.js` → `window.class11<Subj>Ch<N>Exam2` (7 `mcqs`)
5. `<subj>-ch<N>-exam3.js` → `window.class11<Subj>Ch<N>Exam3` (3 `assertionReason`)
6. `<subj>-ch<N>-exam4.js` → `window.class11<Subj>Ch<N>Exam4` (3 `shortAnswers`, 1 `longAnswers` with `markingPoints`)

## Curriculum Entry Format
`{ id: 'class11-<subj>-ch<N>', name: 'Ch <N>: <Title>', dataFile: 'data/class11/<subj>-ch<N>.js', dataRef: 'class11<Subj>Ch<N>', available: true }`

## After Creating/Editing Files (ALWAYS DO THIS)
1. Syntax check: `node --check .\data\class11\<file>.js`
2. Rebuild bundle: `node .\rebuild-bundle.js`
3. Bump cache version in index.html (regex replace `bundle-all\.js\?v=[^"]*` with today's `yyyyMMdd`).
4. Backups always go to `.\_backups\` (never clutter root).

## Completed Class 11 Subjects
- Physics: Ch 1–14 complete (84 files).
- Chemistry: Ch 1–9 complete (54 files).
- Maths: Ch 1 (Sets) started; curriculum `maths11` active with tabs.

## OLLAMA PROMPT TEMPLATE (Copy everything from here when starting a new chapter)
You are acting as the lead developer for StudyBridge. Follow PROJECT_CONTEXT.md strictly.
Task: Create the 6 data files for Class 11 <Subject> Ch <N>: <Title>.
Use the NCERT text below (condensed) as the factual source.
Return ONLY PowerShell here-string commands to create the 6 files (main, mock, exam, exam2, exam3, exam4).
STRICT RULES:
- Every command starts with: Set-Location "C:\Users\Asish Kumar Hembram\StudyBridge";
- Use @' ... '@ here-strings at column 0.
- Counts MUST be exact: SfZ(5 diag,3 refreshers), Understand(5), Examples(6), Practice(6 with `answer` + `diagnosis` array), Revision(8), Mock(10), Exam1(8 mcq,3 AR,3 SA,2 LA), Exam2(7 mcq), Exam3(3 AR), Exam4(3 SA,1 LA).
- Do NOT wrap JS in Markdown (```javascript). Output raw JS inside here-strings.
- End each file creation with `node --check .\data\class11\<filename>.js`.
- Do NOT ask questions; just output the commands.
NCERT TEXT / SUMMARY:
