# Daily Spark ✨

A tiny, dependency-free habit and mood tracker. Log your daily mood, check off habits, and watch your streak grow — all stored locally in your browser.

## Run it

Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Features

- Daily mood check-in (5-point scale)
- Add/remove/check off custom habits
- Streak counter (consecutive days with 100% habit completion)
- 7-day completion history strip
- Data persists locally via `localStorage` — no backend required
