# Specification: CBSE Class 1 English Unit 1 Website

## Overview
A single-page, offline-first educational web application for CBSE Class 1 English Unit 1 ("A Happy Child" & "Three Little Pigs").

## Components
- **Data**: `data/class1-english-unit1.js` (JSON-like structure).
- **Structure**: `index.html`.
- **Styling**: `style.css` (CSS variables for themes: Light/Dark/Sepia).
- **Logic**: `app.js`.

## Features
- Background: `assets/bg.jpg`.
- Header: `assets/logo.png` (transparent), title, Settings drawer (Theme, Font Size).
- Tabs: Summary, Characters, MCQ Quiz, Fill in the Blanks, True/False, Important Questions, Word Meanings, Quick Revision, My Mistakes.
- Quiz Functionality:
    - MCQs: Interactive, color-coded feedback.
    - Fill in the Blanks: Input validation, case-insensitive, success/error feedback.
    - True/False: Clickable, immediate feedback.
    - Data Persistence: `localStorage` (prefix `sb_`).
    - Reset: 'Reset My Answers' button with confirmation.
