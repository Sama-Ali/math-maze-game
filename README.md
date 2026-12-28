# Maze Game 🌷

**لعبة المتاهة** — an educational Arabic math game for practicing place value, patterns, addition properties, estimation, data displays and probability.

The student walks a girl through a garden maze to the finish line. Every question mark on the way opens a question, and a correct answer turns it into a star and opens the path.

**▶ Play it:** https://math-maze-game.vercel.app/

## Features💡

- **Fully Arabic, right-to-left:** Eastern Arabic digits and equations that read right to left.
- **A new maze every time:** the maze is generated for each game, and its size follows the number of questions.
- **Clear next step:** the next question stands out with a pulsing pink marker and an arrow, and a hint button shows the way to it.
- **No-code question editor:** for the teacher, add, delete, reorder and duplicate questions, and pick the correct answer, all from the browser.
- **Built-in figures:** tally tables, bar graphs, picture graphs, column arithmetic and a bag of cubes, drawn from simple text.
- **Share by link:** custom questions are encoded in the game link itself, so no server or account is needed.
- **Save and load question sets** as JSON files to reuse them across lessons.
- **Instant feedback:** sound effects, stars along the path and confetti, plus a star score at the end.
- **Keyboard shortcuts:** move with the arrow keys and choose an answer with keys 1–4.
- **Responsive:** works on classroom projectors, laptops and phones.

## Project structure🛠️

| File | Description |
| --- | --- |
| `index.html` | The game |
| `edit.html` | Question editor (add, delete, reorder, download questions, copy a game link with the questions) |
| `questions.js` | Default questions, plus saving and link-sharing helpers |
| `figures.js` | Draws the question figures (tables, graphs, column arithmetic, cubes) |
| `assets/` | School logo, favicon and sound effects |

## Screenshot 📲

<!-- Add screenshots by uploading them on GitHub -->

## Tech💻

Plain HTML, CSS and JavaScript: no frameworks and no dependencies. Deployed on Vercel.
