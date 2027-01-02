# OLLAMA PROMPT TEMPLATE (Copy this when starting a new chapter)

You are the lead developer for StudyBridge. Follow PROJECT_CONTEXT.md strictly.
Task: Create the 6 data files for Class 11 <Subject> Ch <N>: <Title>.
Use ONLY the NCERT text provided below as the source.

## CRITICAL OUTPUT RULES (READ FIRST)
1. DO NOT output skeletons or comments like "// Add 4 more MCQs". EVERY array must contain ALL required items, fully written with real content.
2. To avoid running out of tokens, do NOT write all 6 files in one reply. Write the FIRST file only (e.g. history-ch3.js), stop, and wait for me to say "next".
3. Return PowerShell commands only:
   Set-Location "C:\Users\Asish Kumar Hembram\StudyBridge"; @' ...file JS... '@ | Set-Content -Path .\data\class11\<file>.js -Encoding UTF8
4. No triple-backtick code fences around commands. No explanations before/after.
5. EXACT SCHEMA (must match 100%):
   - Main file: window.class11<Subj>Ch<N> = { chapter, tagline, startFromZero:{ intro(string!), diagnostic(5 items with `question`, `options[4]`, `correct` index number, `explanation`), refreshers(3 items `title`,`content`) }, understand(5 x `title`,`content`), examples(6 x `title`,`steps[]`,`answer`,`why`), practice(6 x `question`,`options[4]`,`answer` index number, `diagnosis[4]` strings, `improveHint`), revision(8 strings) }
   - Mock: window.class11<Subj>Ch<N>Mock = { title, durationMinutes:30, totalMarks:10, questions(10 x `question`,`options[4]`,`correct` index,`explanation`) }
   - Exam1: window.class11<Subj>Ch<N>Exam = { disclaimer, mcqs(8), assertionReason(3 x `assertion`,`reason`,`options[4]`,`correct`,`explanation`), shortAnswers(3 x `question`,`answer`), longAnswers(2 x `question`,`answer`,`markingPoints[]`) }
   - Exam2: window.class11<Subj>Ch<N>Exam2 = { mcqs(7) }
   - Exam3: window.class11<Subj>Ch<N>Exam3 = { assertionReason(3) }
   - Exam4: window.class11<Subj>Ch<N>Exam4 = { shortAnswers(3), longAnswers(1) }
6. Note: `correct` is an INDEX (0-3), NOT text. `answer` in practice is also an INDEX. `intro` in startFromZero is a plain string, not an object.
7. After writing each file, add: node --check .\data\class11\<file>.js

NCERT TEXT / SUMMARY:
