NEVER use Artifact tool or web previews. This gateway session does not support claude.ai Artifacts. Just edit files directly with standard file tools and run node --check.

# StudyBridge — Project Rules

## Before every edit
1. Read TASKS.md and SPEC.md.
2. Read every file you intend to touch, in full.
3. Post a one-line plan naming exact files you will change.
4. Change ONLY those files. No drive-by refactors, no renaming, no extra files.

## Scope
- Subjects: CBSE Class 1 English (Mridang — 9 chapters, Ch 1–9) and CBSE Class 1 Mathematics (Joyful Mathematics — currently Ch 1 only, more coming).
- Do NOT create chapters/classes/subjects that were not asked for in the current prompt.
- One task per turn. Do the first task and stop.

## Hard rules
- Pure HTML/CSS/JS, works offline by double-clicking index.html.
- No backend, no server, no API keys, no multi-loaders, no registerChapterData.
- Do NOT spawn browser testers or local HTTP servers.
- Validate JS after edits with: node --check app.js && node --check data/curriculum.js && node --check data/<changed-file>.js
- Theme colors via CSS variables only. No hardcoded white boxes in Dark/Sepia mode.

## Ponytail Ladder (simplicity first)

Before writing any code, climb this ladder and stop at the first rung that holds:
1. Does this need to exist? No → skip it.
2. Already in this codebase? → reuse it, don't rewrite.
3. Stdlib does it? → use it.
4. Native platform feature? → use it.
5. Installed dependency? → use it.
6. One line? → one line.
7. Only then: write the minimum that works.

Never cut validation, error handling, security, or accessibility.
Lazy about the solution, never about reading. Read the code the change touches first.

Keep my existing CLAUDE.md content intact. Don't touch any other file.

## After every edit
- List changed files.
- Tick finished task in TASKS.md.
- Never leave the project broken.

## No-loop rule (IMPORTANT)
- Apply the fix in ONE edit. Do not re-read the same file twice.
- Do not "verify by reading again". Only run node --check at the end.
- After editing, reply "Done" and STOP.
- If a task is unclear, ASK before editing — do not read files in a loop.
- Max 3 file reads per task. If you need more, ask first.
- Do NOT chase numeric targets (e.g. "200+ lines"). If a goal appears unreachable after 1 attempt, STOP and report what you found instead of looping.
- If a fix is done, reply "Done" with a summary of what changed. Do not re-verify or keep looking for more.
