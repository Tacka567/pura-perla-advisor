# AI Usage Report

## How AI was used

An AI coding assistant working in VS Code helped continue the existing Pura Perla project. It inspected the existing files, compared the implementation with the supplied rules, and assisted with JavaScript and CSS changes for routine selection, product results, and responsive layout.

The assistant also helped create this documentation, run browser checks, and perform a read-only privacy/security review. The project owner approved Stages 3, 4, and 5 in the conversation before work continued to the next stage.

## Work assisted by AI

- Reviewing the current project structure and existing implementation.
- Implementing and checking the flag and routine-selection functions.
- Creating the personalized product-results screen from the original catalogue.
- Adjusting responsive product-card styling.
- Running browser-based checks for questionnaire navigation, routine results, product cards, image loading, and viewport layout.
- Checking all 12 product page URLs; each returned HTTP 200 during the final verification.
- Removing the external Google Fonts request after the project owner chose the highest-severity remediation.
- Drafting `README.md`, `plan.md`, `AI-USAGE-REPORT.md`, and this reflection document.

## How the work was checked

- The existing `runTests(getRoutine)` suite was run and reported 14 of 14 cases passing.
- The existing `runFlagTests()` helper reported 16 of 16 checks passing.
- The browser was used to complete all 16 questions, inspect normal-skin results, and test back navigation and saved selections.
- Every routine's displayed product IDs were compared with the original routine data.
- All 12 distinct product images loaded, and the product links matched the official domain and product IDs.
- After removing Google Fonts, a browser network check found no Google Fonts requests; the page used the configured system-font stack.
- Mobile, tablet, and desktop layouts were checked for horizontal overflow.
- Browser console and page errors were monitored during the tested flows; none were observed.
- Git status was checked to ensure the original client data files were not edited.

## Limits and student review

- Product prices are not displayed because the catalogue itself warns that they may be outdated. A current price was not verified.
- Stock text comes from the static catalogue and is not a live inventory check.
- The project still makes expected requests to Pura Perla for the logo and product images, and product links open the Pura Perla site.
- Lower-severity audit suggestions about publishing a restricted directory and public repository metadata were not changed.
- The original `test-cases.js` file was preserved. Its supplied test helper contains arrow-function callbacks; it was not rewritten as part of this work.
- AI-generated code and documentation should be read and understood by the student before presentation or submission. The student should personalize the reflection with their own experience rather than presenting AI's account as a personal memory.
