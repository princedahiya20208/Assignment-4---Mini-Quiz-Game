# Web Dev I Lab Assignment 4 — Prompt Quizzer (Console Quiz Game)

## Description
A pure JavaScript quiz game that runs inside the browser developer console using `prompt()` for user input and `alert()` for immediate feedback and final score reporting.

## Features
- Stores 6 question-and-answer objects inside the `quizQuestions` array.
- Encapsulates quiz execution inside `runQuiz()`.
- Iterates over all questions using a `for` loop.
- Normalizes user input with `.toLowerCase().trim()` for case-insensitive and whitespace-tolerant answer checking (and safely handles cancelled prompts).
- Tracks score in a `score` variable and displays the total score at the end.

## How to Run
### Option 1: Using `index.html` (Recommended)
1. Open `index.html` in any web browser or preview pane.
2. Answer each question directly in the on-page quiz form and click **Submit Answer**.
3. Optionally click **Run Prompt/Alert Console Mode** (in a standard browser like Chrome or Edge) to run the `prompt()` / `alert()` dialog version from `quiz.js`.

### Option 2: In Browser Console
1. Open any browser tab (e.g., Chrome, Edge, or Firefox).
2. Open Developer Tools (`F12` or `Ctrl + Shift + I`) and click the **Console** tab.
3. Copy the entire code from `quiz.js`, paste it into the console, and press **Enter**.
4. Answer each `prompt()` dialog, review immediate `alert()` feedback, and view your final score at the end.
