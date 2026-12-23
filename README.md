# Pura Perla – Clean Skin Ritual Advisor

A small, browser-based skincare routine advisor for the Pura Perla school project. Visitors answer a Macedonian questionnaire and receive one of the original routines defined by the project data.

The advisor is for general skincare suggestions only. It is not a medical tool.

## Features

- A 16-question questionnaire with progress, answer validation, back navigation, and multiple-choice answers.
- An early stop for normal skin, which returns the original Basic routine.
- Flag calculation and routine matching using the original decision rules.
- Responsive product cards with catalogue names, images, descriptions, categories, links, and recorded stock status.
- A notice for products listed as missing from a routine.
- A medical disclaimer on the results screen.

Product and routine data are kept separate from the application logic. The four original client files are `products.js`, `questions.js`, `rules.js`, and `test-cases.js`; do not edit them.

## Technologies

- HTML
- CSS
- Vanilla JavaScript

There is no build step, framework, package manager, or backend. The page loads the logo and product images from Pura Perla's website and links to its product pages, so an internet connection is needed for those assets. Typography uses local system fonts.

## Project structure

```text
pura-perla-advisor/
├── netlify-site/            Netlify publish root
│   ├── index.html           Application page and script loading order
│   ├── styles.css           Layout, colors, buttons, and responsive styles
│   ├── app.js               Questionnaire, flags, routines, and results
│   ├── products.js          Original product catalogue (do not edit)
│   ├── questions.js         Original questionnaire data (do not edit)
│   ├── rules.js             Original flags and routine sets (do not edit)
│   ├── test-cases.js        Original routine tests (do not edit)
│   └── data.js              Sample weather data; not used by the current interface
├── README.md                Project and run instructions
├── plan.md                  Goals, stages, and testing record
├── AI-USAGE-REPORT.md       Honest account of AI assistance
└── REFLECTION.md            Evidence-based reflection draft
```

## Run locally

1. Open this folder in VS Code or File Explorer.
2. Open `netlify-site/index.html` in a browser. The app is static and has no installation step.
3. If your browser restricts local files, open `netlify-site/index.html` with the VS Code Live Server extension, if installed.

The application does not send questionnaire answers to a server. Answers are held in JavaScript memory while the page is open.

## How the questionnaire works

1. `index.html` loads the data scripts before `app.js`, so the data arrays exist when the application starts.
2. `showWelcome()` creates the welcome screen. `startQuestionnaire()` clears old answers and starts at question one.
3. `showQuestion()` reads the current item from `QUESTIONS`, creates the option buttons, and displays progress.
4. `selectSingleOption()` saves one answer. `selectMultipleOption()` adds or removes selected values in an array.
5. `isAnswered()` checks whether an answer is present. `goNext()` blocks unanswered questions, moves forward, or shows results.
6. `getFlags()` turns answers into the original 15 true/false flags.
7. `getRoutine()` checks the original `ROUTINE_SETS` in their stored order. Routine 6 is intentionally before routine 5. Normal skin and unmatched answers use `BASIC_ROUTINE`.
8. `showResult()` looks up each routine product ID in `PRODUCTS` and creates a product card using the catalogue values.

The product cards show short text taken from the catalogue description. Stock labels reflect the catalogue data; they are not live inventory checks. No prices are displayed because the source catalogue warns that its prices may be outdated, and a current price was not verified. The interface does not claim that prices update automatically.

## Testing

The original test script is loaded by `netlify-site/index.html`. To run its 14 routine cases:

1. Open the browser developer console.
2. Enter `runTests(getRoutine)`.

The Stage 3 flag checks can be run with `runFlagTests()`.

See `plan.md` for the checks completed during final verification and their results.

## Publishing

This is a static website. For Netlify, set the publish directory to `netlify-site` and leave the build command empty. For a manual deploy, upload only the contents of `netlify-site`, not the project root. The Markdown documents remain in the GitHub project root and are not part of the Netlify site. Detailed steps and portfolio-link instructions are included in `plan.md`.
