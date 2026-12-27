# Tasks

- [x] Create `data/class1-english-unit1.js` with full content.
- [x] Create `index.html` structure.
- [x] Create `style.css` with theme variables and responsive layout.
- [x] Create `app.js` with core logic, quiz handlers, and theme switching.
- [x] Add horizontal tab bar with 9 tabs (Summary, Characters, MCQs, Fill in the Blanks, True/False, Important Questions, Word Meanings, Quick Revision, My Mistakes) - single visible section with smooth fade/slide animation.
- [x] Subtle low-opacity repeating doodle background + centered white/theme card (max-width 900px, margin 24px auto, padding 24px, border-radius 16px, box-shadow) - 100% readable in Light, Dark, Sepia.
- [x] Style tabs: flex-wrap, rounded pill buttons, active tab highlighted with accent color.
- [x] Wire up MCQs: clickable options, correct=green, wrong=red, feedback box + explanation.
- [x] Wire up Fill in the Blanks: typing input + Check button, empty input warning, case-insensitive UPPERCASE comparison, ✅/❌ feedback.
- [x] Wire up True/False: clickable buttons, clear green/red feedback in all themes.
- [x] My Mistakes: saves mistakes in localStorage with `sb_` prefix in real time.
- [x] Settings drawer: gear icon opens smooth right-side slide-in drawer with Light/Dark/Sepia theme, Font Size Small/Medium/Large. "Reset My Answers" button with confirmation clears MCQ/Fill/TrueFalse/Mistakes from localStorage, keeps theme/font settings.
- [x] Fix Settings icon to use `assets/gear.png`.
- [x] Fix sidebar "Settings" button to open Settings drawer.
- [x] Fix sidebar "Theme" button to open Theme selector.
- [x] CSS variables for all colors - no hardcoded white boxes in dark mode.
- [x] Validate with `node --check` commands.
- [x] Process `assets/book-logo.png` to `assets/logo.png` (transparency).
- [x] Redesigned the Gen-Z quote at the top of the StudyBridge Dashboard into a main attractive hero element: outlined box with accent border and accent-tinted background, larger bold italic multi-line text in `var(--accent)` color. Verified syntax with `node --check` and tested successfully.
- [x] Left sidebar (collapsible/top bar on mobile): StudyBridge logo + name, Home/Search/My Progress & Mistakes nav, Theme switcher + Settings gear (existing drawer works), badge "100% Free · No Login · Works Offline".
- [x] Dashboard hero banner: greeting "What do you want to study today?", instant Search input with dropdown results across Classes/Subjects/Units/keywords, "Continue Studying" button (shows only with sb_ progress), live progress summary from sb_ localStorage keys (MCQs answered / Fill-in-the-blanks / True/False / Mistakes).
- [x] Class cards grid (3x2 desktop, 2 cols tablet, 1-2 mobile): Class 1 Available green accent clickable; Class 2-6 Coming Soon muted cards with friendly toast (NO fake chapters).
- [x] Navigation hierarchy: Class 1 View (subject grid: English Available, Maths/EVS/Hindi Coming Soon) → English View (units list: Unit 1 Available with Start Studying + progress; other units Coming Soon) → Unit 1 opens EXISTING study tab interface (9 tabs all work).
- [x] Breadcrumb / Back buttons at every level: Home > Class 1 > English > Unit 1 with smooth slide/fade transitions.
- [x] Clean curriculum catalog `data/curriculum.js` defining Classes → Subjects → Units with ONLY Class 1 → English → Unit 1 available:true, everything else available:false Coming Soon; NO content generated for other classes/subjects/chapters.
- [x] Keep data/class1-english-unit1.js intact and reused; existing sb_ localStorage prefix reused for progress/mistakes; no new non-sb_ keys.
- [x] All colors via CSS variables for Light/Dark/Sepia; Sepia theme colors unchanged; no hardcoded white boxes in dark mode; cards friendly for young students (rounded corners, emoji icons, big click targets).
- [x] Search empty-state "No results found — try Class 1 English" present.
- [x] Removed duplicate sidebar expand toggle button and duplicate sidebar elements; ensured a single clean sidebar rail with centered icons and single toggle button when collapsed.
- [x] Fixed study view tab bar layout (non-sticky normal flow with solid background, z-index, and proper top spacing so content cards and True/False questions never get covered or overlap).
- [x] Fixed sidebar collapse/expand toggle button position and design (clean button with ◀/▶ icon, proper size and click target, not cramped next to logo).
- [x] Validation: node --check app.js && node --check data/class1-english-unit1.js both pass; Playwright browser_snapshot verified study view rendering and tab layout without overlap.
- [x] Fix the Search navigation bug ensuring sidebar stays visible when clicking Search (app.js: removed sidebar.classList.add('hidden-sidebar') from nav-item click handlers so sidebar remains visible in all views)
- [x] Verify sidebar stays visible in all views (Home, Search, My Progress & Mistakes, Class/Subject/Unit, Study tabs)
- [x] Confirm expand/collapse toggle works in every view
- [x] Use Playwright browser_snapshot to verify: Click "Search" in sidebar -> sidebar still visible and search view opens; Click "Home"/"My Progress & Mistakes" -> verify sidebar stays visible
- [x] Enhance getUnitProgress to return percent/answered/total breakdown and display in unit card as "X% complete · X of Y questions answered"
- [x] Add per-tab progress badges in Study view showing answered/total (e.g., "MCQs 0/14") that update dynamically
- [x] Inject "Continue where you left off" banner in Study view jumping to most recent activity tab via lastActiveTab from localStorage
- [x] Enlarged dashboard quote box into a hero banner: padding 40px 32px, min-height 200px, text clamp(2.2rem, 4.5vw, 3rem) bold italic centered, accent border + accent-soft tinted bg, all via CSS variables; Light/Dark work, Sepia untouched. Syntax OK with `node --check` on app.js and data/class1-english-unit1.js.
- [x] Dashboard hero is now a 2-column row: left ~60% green quote box (`.dashboard-hero-quote`), right ~35% "My Progress" placeholder card (`.dashboard-hero-progress`, card bg/border/radius via theme vars, no fake data); equal height via flex align-items: stretch; stacks under 768
- [x] Fix blank English tabs: add getUnitRawData() window-then-eval resolver in app.js and subject guards in renderStudyView/renderStudyTab so all 9 English chapters render their 9 tabs and Maths still renders its own tabs; validated with node --check app.js and VM-in-context test confirming all 9 English units resolve with full data (10 MCQs, 10 fill, 10 true/false, 2–10 characters each, 8–10 word meanings, summary present); Math math-ch1 resolves with 8 MCQs, 10 fill, 5 true/False.
- [x] px with quote on top. Placeholder is a future feature — personal record, test scores and history not yet implemented (placeholder only).
- [x] Wire 5 images into Math Ch 1 Examples (Examples 1–4, train image shared by Examples 5–6); updated Examples 5–6 text/answers to match the train image (engine + 1 blue + red + 2 blue bogies); added `.example-image` CSS (max-width 220px, theme-safe) and `img` rendering in `app.js` renderMathExamples above the steps with lazy load + onerror hide. Validated with `node --check app.js` and `node --check data/math-1-ch1.js`. English chapters and other Math tabs untouched.
- [x] Tab badges update dynamically from mcqAnswers/fillAnswers/tfAnswers objects
- [x] Create `data/class1-english-unit2.js` with Unit 2 content (After a Bath & The Bubble, the Straw and the Shoe).
- [x] Wire Unit 2 into `data/curriculum.js` (available:true under Class 1 English).
- [x] Add `<script src="data/class1-english-unit2.js"></script>` to `index.html` after unit1.
- [x] Update `app.js` unit loading to use window.unitData2 for Unit 2 and per-unit localStorage keys (sb_mcq_unit2_, sb_fb_unit2_, sb_tf_unit2_, sb_mistake_unit2_).
- [x] Validate app.js, curriculum.js, class1-english-unit2.js with node --check
- [x] Phase 4: Rewrite curriculum to list 9 chapters, new ch1 data file, remove old units, update index.html.
- [x] Update app.js to dynamically load unit data (class1EnglishCh1, class1EnglishCh2) based on currentUnitId instead of hardcoding Ch 1.
- [x] Update getUnitProgress to work for any unit by loading data dynamically
- [x] Wire Ch 3 ("Picture Time") into the app: `app.js` loadUnitData loads `class1EnglishCh3`; per-chapter localStorage keys (sb_mcq_ch3_/sb_fb_ch3_/sb_tf_ch3_) keep Ch 3 separate from Ch 1 and Ch 2
- [x] Wire Ch 4 ("The Cap-seller and the Monkeys") into the app: `app.js` loadUnitData loads `class1EnglishCh4`; per-chapter localStorage keys (sb_mcq_ch4_/sb_fb_ch4_/sb_tf_ch4_) keep Ch 4 separate from Ch 1, Ch 2, and Ch 3
- [x] Wire Ch 5 ("A Farm") into the app: created `data/class1-english-ch5.js`; `data/curriculum.js` Ch 5 available:true; `index.html` loads `data/class1-english-ch5.js` after ch4; `app.js` loadUnitData and getUnitProgress load `class1EnglishCh5`; per-chapter localStorage keys (sb_ch5_mcq/sb_ch5_fill/sb_ch5_tf) keep Ch 5 separate from Ch 1–Ch 4
- [x] Wire Ch 6 ("Fun with Pictures") into the app: created `data/class1-english-ch6.js`; `data/curriculum.js` Ch 6 available:true with dataFile data/class1-english-ch6.js; `index.html` loads `data/class1-english-ch6.js` after ch5; `app.js` loadUnitData and getUnitProgress load `class1EnglishCh6`; per-chapter localStorage keys (sb_mcq_ch6_/sb_fb_ch6_/sb_tf_ch6_/sb_mistake_ch6_) keep Ch 6 separate from Ch 1–Ch 5; Ch 1–Ch 5 untouched and validated intact
- [x] Wire Ch 7 ("The Food We Eat") into the app: created `data/class1-english-ch7.js`; `data/curriculum.js` Ch 7 available:true with dataFile data/class1-english-ch7.js; `index.html` loads `data/class1-english-ch7.js` after ch6; `app.js` loadUnitData and getUnitProgress load `class1EnglishCh7`; per-chapter localStorage keys (sb_mcq_ch7_/sb_fb_ch7_/sb_tf_ch7_) keep Ch 7 separate from Ch 1–Ch 6; Ch 1–Ch 6 untouched and validated intact
- [x] Wire Ch 8 ("The Four Seasons") into the app: `data/class1-english-ch8.js` created; `data/curriculum.js` Ch 8 set available:true with dataFile data/class1-english-ch8.js; `index.html` loads `data/class1-english-ch8.js` after ch7; `app.js` loadUnitData and getUnitProgress load `class1EnglishCh8`; per-chapter localStorage keys (sb_mcq_ch8_/sb_fb_ch8_/sb_tf_ch8_) keep Ch 8 separate from Ch 1–Ch 7; Ch 1–Ch 7 untouched and validated intact
- [x] Wire Ch 9 ("Anandi's Rainbow") into the app: `data/class1-english-ch9.js` created; `data/curriculum.js` Ch 9 set available:true with dataFile data/class1-english-ch9.js; `index.html` loads `data/class1-english-ch9.js` after ch8; `app.js` loadUnitData and getUnitProgress load `class1EnglishCh9`; per-chapter localStorage keys (sb_mcq_ch9_/sb_fb_ch9_/sb_tf_ch9_) keep Ch 9 separate from Ch 1–Ch 8; Ch 1–Ch 8 untouched and validated intact
- [x] Add Mathematics under Class 1 (available:true, empty units array) in data/curriculum.js; replace hardcoded loadUnitData/getUnitProgress if/else chains in app.js with dynamic window[unit.dataRef] lookup; add tabs array on English subject and render tab bar from currentSubject.tabs via buildTabNav in renderUnitView/renderStudyView; English keeps all 9 tabs, Math declares its own later; validated with node --check on both files.
- [x] Rewrite Math Ch 1 "Learn" section: headings changed to "What this chapter teaches" / "Let's understand", position-word explanations + 9-word vocabulary (on, under, inside, outside, above, below, before, after, group) + recap added; `app.js` renderMathLearn renders vocab/recap and uses new headings
- [x] Replace Math Ch 1 "Examples" with the 6 CBSE Ch 1 step-by-step examples (red ball on bed, cat on car, man under tree, cow outside house, before/after red bogie); each with Step 1/2/3
- [x] Validate data/math-1-ch1.js and app.js with node --check
- [x] Wire Class 1 Math Ch 1 ("Finding the Furry Cat") into the app: `data/curriculum.js` Maths units set to [{id: 'math-ch1', name: 'Ch 1: Finding the Furry Cat', dataFile: 'data/math-1-ch1.js', dataRef: 'mathClass1Ch1', available: true}] plus tabs array ['learn','examples','visual','practice','quiz','revision','mymistakes']; `index.html` loads `data/math-1-ch1.js` after ch9; `app.js` buildTabNav handles plain-string Math tabs via MATH_TAB_LABELS map; renderStudyTab switches to renderMathLearn/renderMathExamples/renderMathVisual/renderMathPractice/renderMathQuiz/renderMathRevision; Math uses separate localStorage keys (sb_math_practice_<unit>_, sb_math_quiz_<unit>_) and reuses addMistake; English 9-tab behavior unchanged; validated with node --check on app.js, data/curriculum.js, data/math-1-ch1.js.
- [x] Update Math Ch 1 "Quiz" section in `data/math-1-ch1.js`: replaced the old 10 MCQs with 8 MCQs (each: question, 3 options, correct index, short explanation) covering position words, before/after, above/below, near/far; replaced the old 5 True/False statements with 5 statements each carrying answer + short explanation. Validated with `node --check data/math-1-ch1.js`.
- [x] Update Math Ch 1 "Revision" section in `data/math-1-ch1.js`: rewrote `quickRevision` to 6 bullet points summarizing position words (on/under/inside/outside/above/below) and when to use each, before/after ordering, grouping/sorting similar things together, and a short recap. Validated with `node --check data/math-1-ch1.js`.
- [x] Fix Ch 9 ("Anandi's Rainbow") True/False tab rendering in `app.js`: `renderTrueFalse` now emits plain `class="tf-btn"` on first render (no `.correct`/`.wrong`), and `handleTFClick` is the only place that adds `correct`/`wrong` after a user click. Verified `data/class1-english-ch9.js` trueFalse already has correct mixed answers (7 true / 3 false, not 5/5) incl. the three cited False items, so no data edit was needed. A VM harness on the shipped `renderTrueFalse` confirmed: with empty `tfAnswers` it emits 20 plain `tf-btn` buttons and 0 `.correct`/`.wrong`/disabled; with restored string answers it renders `.correct` on the answer-matching button, `.wrong` on a wrong pick, and disables both buttons of that item. Badge verified: `updateTabBadges` reads `Object.keys(tfAnswers).length` over `TAB_TOTALS.truefalse`, so a fresh chapter shows 0/10. `node --check` passes on app.js and data/class1-english-ch9.js.
- [x] Fix blank English tabs: add getUnitRawData() window-then-eval resolver in app.js and subject guards in renderStudyView/renderStudyTab so all 9 English chapters render their 9 tabs and Maths still renders its own tabs; validated with node --check app.js and VM-in-context test confirming all 9 English units resolve with full data (10 MCQs, 10 fill, 10 true/false, 2–10 characters each, 8–10 word meanings, summary present); Math math-ch1 resolves with 8 MCQs, 10 fill, 5 true/False.
- [x] px with quote on top. Placeholder is a future feature — personal record, test scores and history not yet implemented (placeholder only).
- [x] Transform Math Chapter 1 "Visual" tab into a flashcard section with 5 items `{ image, text }` in `data/math-1-ch1.js`, `.visual-grid` rendering in `app.js`, and responsive grid CSS in `style.css`. Validated with `node --check`.
- [x] Wire 5 images into Math Ch 1 Examples (Examples 1–4, train image shared by Examples 5–6); updated Examples 5–6 text/answers to match the train image (engine + 1 blue + red + 2 blue bogies); added `.example-image` CSS (max-width 220px, theme-safe) and `img` rendering in `app.js` renderMathExamples above the steps with lazy load + onerror hide. Validated with `node --check app.js` and `node --check data/math-1-ch1.js`. English chapters and other Math tabs untouched.
- [x] Math Ch 1 "Visual" tab: wrapped key position words in asterisks in all 5 `visual` item texts in `data/math-1-ch1.js`, rendered via `escapeHtml` + `*word*` to `<span class="visual-highlight">$1</span>` swap in `app.js` renderMathVisual, and added `.visual-highlight { color: var(--accent-color); font-weight: 700; }` to `style.css`. Validated with `node --check app.js && node --check data/math-1-ch1.js`.
- [x] Fix Math Practice Check logic in app.js.
- [x] Fix "Reset My Answers" handler in app.js to clear both English and Math localStorage keys (all keys starting with `sb_` except settings like theme, font, sidebar collapsed, and last active tab), ensuring full reset of quizzes, practice, and mistakes across subjects.
- [x] Class 1 Math Ch 1 "Finding the Furry Cat" (DONE)

## Class 1 Mathematics — Chapters

### Ch 1: Finding the Furry Cat (DONE)
- [x] data/math-1-ch1.js created (Learn, Examples, Visual, Practice, Quiz, Revision)
- [x] 5 images in assets/math/ch1/ (ball-on-bed, cat-on-car, man-under-tree, cow-outside-house, train-before-after — all .webp)
- [x] Examples tab shows 6 cards with image + steps + answer badge
- [x] Visual tab shows 5 big flashcards with *word* green highlighting via .visual-highlight
- [x] Practice tab: type + Check works, empty warns, ✅/❌ feedback + locks input
- [x] Quiz tab: MCQs only (True/False removed), click → feedback + explanation + badge updates
- [x] Revision tab works
- [x] Reset My Answers clears Math keys (sb_math_ch1_*) and re-renders UI
- [x] normalizeUnitData preserves math fields (examples, visual, practice, quiz, revision)

### Ch 2: What is Long? What is Round? (DONE)
- [x] data/math-1-ch2.js created (Learn, Examples, Visual, Practice, Quiz, Revision)
- [x] 5 images in assets/math/ch2/ (long-pencil, long-bottle, round-ball, round-face, match-shapes — all .webp)
- [x] Wired into curriculum.js, index.html, and app.js
- [x] Validated with node --check
- [x] Add proper mobile responsiveness in style.css and app.js for 320px+ phone screens (quote box, sidebar drawer, main content width 100%, class/subject/unit cards, horizontal scrolling tab bar, overflow-x hidden).

### Ch 3: Mango Treat (DONE)

### Ch 4: Make 10 (DONE)
- [x] data/math-1-ch4.js updated with Learn, Examples, Visual, Practice, Quiz, and Revision sections matching Ch 3 structure
- [x] Validated with `node --check data/math-1-ch4.js`
- [x] Update visual array to use CSS ten-frames instead of images (5 items with {filled, empty, text})
- [x] Update examples to remove image paths and add filled/empty fields
- [x] Add CSS ten-frame styling in style.css
- [x] Update app.js Math Visual and Examples renderers to support both CSS ten-frames and images
- [x] Add 'Start Practice' button to top of every chapter view (Unit View) in `app.js` and wire it to navigate to MCQs (English) or Practice (Maths).
- [x] Numbers 1-9 and 'one more' logic implemented
- [x] 6 Examples + 5 Visual flashcards + 10 Practice + 8 MCQs + 6 Revision bullets
- [x] Wired into curriculum.js, index.html, and app.js
- [x] localStorage keys sb_math_ch3_quiz_/practice_/mistakes_ plus legacy fallback reads
- [x] Validated with node --check app.js && node --check data/curriculum.js && node --check data/math-1-ch3.js
- [x] Math Practice check accepts number words + digits; Ch 3 practice questions add "(write a number: 1, 2, 3...)" hint.
- [x] Auto-collapse sidebar when Settings drawer opens and restore previous sidebar state when Settings drawer closes.
- [x] Math Practice question number styling: wrap in `.q-num` span with 10px right margin and accent color so Q1/Q2/Q3 don't visually merge with the question text; applies to all Math chapters via single renderer; English practice left unchanged.

### Ch 5: How Many? (DONE)
- [x] data/math-1-ch5.js created (Learn, Examples, Visual, Practice, Quiz, Revision)
- [x] Wired into curriculum.js and index.html
- [x] app.js loads Ch 5 via existing dynamic window[dataRef] resolver (no app.js change needed)
- [x] localStorage keys sb_math_ch5_quiz_/practice_/mistakes_ auto-resolved via currentUnitId.replace('math-', '')
- [x] Validated with node --check app.js && node --check data/curriculum.js && node --check data/math-1-ch5.js

### Ch 6: Vegetable Farm (DONE)
- [x] data/math-1-ch6.js created (Learn, Examples, Visual, Practice, Quiz, Revision)
- [x] Wired into curriculum.js (math-ch6 unit, dataRef mathClass1Ch6) and index.html
- [x] Validated with node --check app.js && node --check data/curriculum.js && node --check data/math-1-ch6.js
- [x] Upgraded CSS ten-frame renderer to 20 cells (4 rows × 5) and fixed Ch 6 visual array with filled/empty values

### Ch 7: Lina's Family (Measurement) (DONE)
- [x] data/math-1-ch7.js created (Learn, Examples, Visual, Practice, Quiz, Revision)
- [x] Wired into curriculum.js (math-ch7 unit, dataRef mathClass1Ch7) and index.html
- [x] app.js loads Ch 7 via existing dynamic window[dataRef] resolver (no app.js change needed)
- [x] localStorage keys sb_math_ch7_quiz_/practice_/mistakes_ auto-resolved via currentUnitId.replace('math-', '')
- [x] Validated with node --check app.js && node --check data/curriculum.js && node --check data/math-1-ch7.js
- [x] Fix Example 6 image path in Math Ch 7 (pencil-ruler.webp -> long-short.webp)

### Ch 8: Fun with Numbers (Numbers 21 to 99) (DONE)
- [x] data/math-1-ch8.js created (Learn, Examples, Visual, Practice, Quiz, Revision)
- [x] Wired into curriculum.js (math-ch8 unit, dataRef mathClass1Ch8) and index.html
- [x] Validated with node --check app.js && node --check data/curriculum.js && node --check data/math-1-ch8.js
- [x] Replace Ch 8 image placeholders with CSS place-value blocks (tens sticks + ones dots); updated `renderMathVisual` and `renderMathExamples` in `app.js` with `tens`/`ones` field support; added `.place-value-blocks` CSS in `style.css` (orange sticks, blue dots).

### Ch 9: Utsav (Patterns) (DONE)
- [x] data/math-1-ch9.js created (Learn, Examples, Visual, Practice, Quiz, Revision)
- [x] Wired into curriculum.js (math-ch9 unit, dataRef mathClass1Ch9) and index.html
- [x] Validated with node --check app.js && node --check data/curriculum.js && node --check data/math-1-ch9.js
- [x] Conditionally hide "Practice" tab for math-1-ch9 in app.js tab rendering logic.

### Ch 10: How do I Spend my Day? (Time) (DONE)
- [x] data/math-1-ch10.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Exposed as window.mathClass1Ch10 (module.exports fixed to match)
- [x] Wired into curriculum.js (math-1-ch10 unit, dataRef mathClass1Ch10) and index.html
- [x] Hidden Practice tab + Start Practice button for math-1-ch10 in app.js
- [x] Validated with node --check app.js && node --check data/curriculum.js && node --check data/math-1-ch10.js

### Ch 11: How Many Times? (Multiplication) (DONE)
- [x] data/math-1-ch11.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Exposed as window.mathClass1Ch11 (module.exports fixed to match)
- [x] Wired into curriculum.js (math-1-ch11 unit, dataRef mathClass1Ch11) and index.html
- [x] Hidden Practice tab + Start Practice button for math-1-ch11 in app.js
- [x] Validated with node --check app.js && node --check data/curriculum.js && node --check data/math-1-ch11.js

### Ch 12: How Much Can We Spend? (Money) (DONE)
- [x] data/math-1-ch12.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Exposed as window.mathClass1Ch12
- [x] Wired into curriculum.js (math-1-ch12 unit, dataRef mathClass1Ch12) and index.html
- [x] Hidden Practice tab + Start Practice button for math-1-ch12 in app.js
- [x] Validated with node --check app.js && node --check data/curriculum.js && node --check data/math-1-ch12.js

### Ch 13: So Many Toys (Data Handling) (DONE)
- [x] data/math-1-ch13.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (math-1-ch13 unit, dataRef mathClass1Ch13) and index.html
- [x] Hidden Practice tab + Start Practice button for math-1-ch13 in app.js
- [x] Validated with node --check data/math-1-ch13.js && node --check data/curriculum.js && node --check data/app.js
- [x] TASKS.md updated — Class 1 Math (Ch 1–13) complete.

## Class 1 Hindi — Chapters

### Ch 1: मीना का परिवार (DONE)
- [x] data/hindi-1-ch1.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch1 unit, dataRef hindiClass1Ch1, available: true, tabs learn/examples/visual/quiz/revision/mymistakes)
- [x] Added <script src="data/hindi-1-ch1.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Math Ch 10–13)
- [x] Validated with node --check data/hindi-1-ch1.js && node --check data/curriculum.js && node --check app.js

### Ch 2: दादा-दादी (DONE)
- [x] data/hindi-1-ch2.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch2 unit, dataRef hindiClass1Ch2, available: true)
- [x] Added <script src="data/hindi-1-ch2.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1)
- [x] Validated with node --check data/hindi-1-ch2.js && node --check data/curriculum.js && node --check app.js

### Ch 3: रीना का दिन (DONE)
- [x] data/hindi-1-ch3.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch3 unit, dataRef hindiClass1Ch3, available: true)
- [x] Added <script src="data/hindi-1-ch3.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1)
- [x] Validated with node --check data/hindi-1-ch3.js && node --check data/curriculum.js && node --check app.js

### Ch 4: रानी भी (DONE)
- [x] data/hindi-1-ch4.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch4 unit, dataRef hindiClass1Ch4, available: true)
- [x] Added <script src="data/hindi-1-ch4.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1)
- [x] Validated with node --check data/hindi-1-ch4.js && node --check data/curriculum.js && node --check app.js

### Ch 5: मिठाई (DONE)
- [x] data/hindi-1-ch5.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch5 unit, dataRef hindiClass1Ch5, available: true)
- [x] Added <script src="data/hindi-1-ch5.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1)
- [x] Validated with node --check data/hindi-1-ch5.js && node --check data/curriculum.js && node --check app.js

### Ch 6: तीन साथी (DONE)
- [x] data/hindi-1-ch6.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch6 unit, dataRef hindiClass1Ch6, available: true)
- [x] Added <script src="data/hindi-1-ch6.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1-5)
- [x] Validated with node --check data/hindi-1-ch6.js && node --check data/curriculum.js && node --check app.js

### Ch 7: वाह, मेरे घोड़े! (DONE)
- [x] data/hindi-1-ch7.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch7 unit, dataRef hindiClass1Ch7, available: true)
- [x] Added <script src="data/hindi-1-ch7.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1-6)
- [x] Validated with node --check data/hindi-1-ch7.js && node --check data/curriculum.js && node --check app.js

### Ch 8: खतरे में साँप (DONE)
- [x] data/hindi-1-ch8.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch8 unit, dataRef hindiClass1Ch8, available: true)
- [x] Added <script src="data/hindi-1-ch8.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1-7)
- [x] Validated with node --check data/hindi-1-ch8.js && node --check data/curriculum.js && node --check app.js

### Ch 9: आलू की सड़क (DONE)
- [x] data/hindi-1-ch9.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch9 unit, dataRef hindiClass1Ch9, available: true)
- [x] Added <script src="data/hindi-1-ch9.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1-8)
- [x] Validated with node --check data/hindi-1-ch9.js && node --check data/curriculum.js && node --check app.js

### Ch 10: झूलम-झूली (DONE)
- [x] data/hindi-1-ch10.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch10 unit, dataRef hindiClass1Ch10, available: true)
- [x] Added <script src="data/hindi-1-ch10.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1-9)
- [x] Validated with node --check data/hindi-1-ch10.js && node --check data/curriculum.js && node --check app.js

### Ch 11: भुट्टे (DONE)
- [x] data/hindi-1-ch11.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch11 unit, dataRef hindiClass1Ch11, available: true)
- [x] Added <script src="data/hindi-1-ch11.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1-10)
- [x] Validated with node --check data/hindi-1-ch11.js && node --check data/curriculum.js && node --check app.js

### Ch 12: फूली रोटी (DONE)
- [x] data/hindi-1-ch12.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch12 unit, dataRef hindiClass1Ch12, available: true)
- [x] Added <script src="data/hindi-1-ch12.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1-11)
- [x] Validated with node --check data/hindi-1-ch12.js && node --check data/curriculum.js && node --check app.js

### Ch 13: मेला (DONE)
- [x] data/hindi-1-ch13.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch13 unit, dataRef hindiClass1Ch13, available: true)
- [x] Added <script src="data/hindi-1-ch13.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1-12)
- [x] Validated with node --check data/hindi-1-ch13.js && node --check data/curriculum.js && node --check app.js

### Ch 14: बरखा और मेघा (DONE)
- [x] data/hindi-1-ch14.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch14 unit, dataRef hindiClass1Ch14, available: true)
- [x] Added <script src="data/hindi-1-ch14.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1-13)
- [x] Validated with node --check data/hindi-1-ch14.js && node --check data/curriculum.js && node --check app.js

### Ch 15: होली (DONE)
- [x] data/hindi-1-ch15.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch15 unit, dataRef hindiClass1Ch15, available: true)
- [x] Added <script src="data/hindi-1-ch15.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1-14)
- [x] Validated with node --check data/hindi-1-ch15.js && node --check data/curriculum.js && node --check app.js

### Ch 16: जन्मदिवस पर पेड़ लगाओ (DONE)
- [x] data/hindi-1-ch16.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch16 unit, dataRef hindiClass1Ch16, available: true)
- [x] Added <script src="data/hindi-1-ch16.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1-15)
- [x] Validated with node --check data/hindi-1-ch16.js && node --check data/curriculum.js && node --check app.js

### Ch 17: हवा (DONE)
- [x] data/hindi-1-ch17.js wired into curriculum.js (hindi-1-ch17 unit, dataRef hindiClass1Ch17, available: true)
- [x] Added <script src="data/hindi-1-ch17.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1-16)
- [x] Validated with node --check data/hindi-1-ch17.js && node --check data/curriculum.js && node --check app.js

### Ch 18: कितनी प्यारी है दुनिया (DONE)
- [x] data/hindi-1-ch18.js created (Learn, Examples, Visual, Quiz, Revision; no practice key)
- [x] Wired into curriculum.js (hindi-1-ch18 unit, dataRef hindiClass1Ch18, available: true)
- [x] Added <script src="data/hindi-1-ch18.js"></script> to index.html
- [x] Practice tab + Start Practice button hidden automatically (no practice key in Hindi data, same as Ch 1-17)
- [x] Validated with node --check data/hindi-1-ch18.js && node --check data/curriculum.js && node --check app.js

## Class 10 Science — Chapters

### Ch 1: Chemical Reactions and Equations (DONE)
- [x] Clean old Class 10 completely and add fresh empty Class 10 card with `id: "class10"`, `name: "Class 10 CBSE (Mega Practice)"`, `subjects: []`
- [x] Created `data/class10/science-ch1.js` with full content (Understand, Examples, Practice, Revision).
- [x] Created `data/class10/science-ch1-pyq.js` with PYQ practice (MCQs, Assertion-Reason, Short Answers).
- [x] Added `<script src="data/class10/science-ch1.js"></script>` to `index.html`.
- [x] Validated with `node --check data/class10/science-ch1.js` and `data/curriculum.js`.

### Ch 2: Acids, Bases and Salts
- [x] Created `data/class10/science-ch2-exam.js` with 20 MCQs, 5 Assertion-Reason, 5 Short Answers, and 3 Long Answers. Validated with `node --check`.
- [x] Created `data/class10/science-ch2-exam3.js` and `data/class10/science-ch2-exam4.js`, and wired them into `index.html` and `app.js` (`renderClass10Pyqs`) for Class 10 Science Chapter 2 Exam-Style tab. Validated with `node --check`.
- [x] Created `data/class10/science-ch4-exam4.js` with 10 short and 9 long answers for Class 10 Science Ch 4, and validated with `node --check`.

### Ch 5: Life Processes (DONE)
- [x] Created `data/class10/science-ch5.js` with full content (Understand, Examples, Practice, Revision).
- [x] Created `data/class10/science-ch5-exam.js` with 20 MCQs, 5 Assertion-Reason, 5 Short Answers, and 3 Long Answers. Validated with `node --check`.
- [x] Created `data/class10/science-ch5-exam3.js` with 10 Assertion-Reason items. Validated with `node --check`.
- [x] Validated with `node --check data/class10/science-ch5.js`.

