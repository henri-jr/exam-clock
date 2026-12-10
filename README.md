# Exam Clock

A simple clock for exams. Show the current time, or set the exam's end time and
switch to a countdown. After the end time passes, the countdown turns into
elapsed time. Settings persist in `localStorage`.

## Run

```bash
npm install
npm run dev      # development
npm test         # unit tests for the Model
npm run build    # production build in dist/
```

## Architecture (MVC)

| Layer | Files | Responsibility |
|-------|-------|----------------|
| Model | `src/model/ClockModel.js`, `timeUtils.js` | State, business rules (remaining vs elapsed, urgency), persistence, subscriber notification. No React or DOM. |
| View | `src/view/*.jsx` | Presentational React components. Render from Model snapshots, forward user actions to the Controller. |
| Controller | `src/controller/ClockController.js` | Owns the 250 ms tick, parses and validates user input, updates the Model. |

`src/hooks/useModel.js` is the small adapter that subscribes React to the Model.
`src/main.jsx` creates the Model and Controller and wires them to the View.

## Deploy to GitHub Pages

```bash
git init && git add . && git commit -m "Exam clock"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
npm run deploy   # publishes dist/ to the gh-pages branch
```

Then in the repo: Settings → Pages → Source: "Deploy from a branch" → `gh-pages` / root.
The site will be at `https://<you>.github.io/<repo>/`.
