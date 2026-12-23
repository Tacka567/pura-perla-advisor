# Project Plan and Final Test Record

## Project goals

- Continue the existing Pura Perla advisor rather than replace it.
- Keep the implementation to HTML, CSS, and understandable vanilla JavaScript.
- Keep the original questionnaire, product catalogue, rules, and routine test cases unchanged.
- Present the application in Macedonian and make it usable on mobile, tablet, and desktop.
- Provide understandable, personalised routine results without inventing product facts or unverified prices.

## Development stages

| Stage | Goal | Status |
|---|---|---|
| 1 | Create and approve the welcome screen | Completed and approved |
| 2 | Implement all 16 questions, answer selection, navigation, validation, and normal-skin early stop | Completed and approved |
| 3 | Calculate and verify all 15 flags | Completed; 16 flag checks passed |
| 4 | Match answers to the original routine sets | Completed; 14 original tests passed |
| 5 | Display the selected routine, product cards, missing products, and disclaimer | Completed and approved |
| 6 | Responsive checks, final testing, and project documentation | Completed |

Routine sets retain the supplied order: 1, 2, 3, 4, 6, 5.

## Completed features

- A Macedonian welcome screen and 16-question flow.
- Back and forward navigation, required-answer validation, and single- and multiple-answer selections.
- The Basic routine for normal skin and for answers that match no special set.
- The original 15 flags and routine decision matrix.
- Product cards using the original product names, images, descriptions, categories, and URLs.
- A missing-product notice and a stock label based on the catalogue.
- A responsive one-column mobile and two-column larger-screen product grid.
- No price amounts in the interface because the catalogue warns its prices may be outdated and no current prices were verified.
- Four project documents: `README.md`, `plan.md`, `AI-USAGE-REPORT.md`, and `REFLECTION.md`.

## Testing plan and actual results

| Check | Result |
|---|---|
| Visit every question from 1 through 16 and reach results | Passed in the browser |
| Return from results and check single-answer selection retention | Passed |
| Return to the multiple-answer question and check both selections | Passed |
| Normal-skin early stop, Basic routine, and return to skin-type question | Passed |
| Original routine test cases | 14/14 passed with `runTests(getRoutine)` |
| Stage 3 flag checks | 16/16 passed with `runFlagTests()` |
| All six routine sets and Basic routine show the expected product IDs | Passed |
| Routine 6 precedence over routine 5 | Passed |
| Product-card name, image URL, product link, category, stock label, and reason match catalogue/routine data | Passed |
| Product links for all 12 distinct routine products use the official domain and matching product ID | Passed |
| Official product pages for all 12 distinct products return HTTP 200 | Passed |
| Product images for all 12 distinct products load successfully | Passed |
| Pura Perla logo loads successfully | Passed |
| Mobile (375 px), tablet (768 px), desktop (1440 px): no horizontal overflow | Passed |
| Product grid is one column on mobile and two columns at tablet and desktop widths | Passed |
| Result buttons are at least 48 px high (measured 49 px) | Passed |
| Browser JavaScript console/page errors during the tested flows | None observed |
| Original files `products.js`, `questions.js`, `rules.js`, and `test-cases.js` modified | No |

### Price and stock limitations

No product price is shown. The original catalogue warns that prices may be outdated; therefore no number is represented as a verified current or orientation price. The product stock label is explicitly identified as the status in the catalogue. It is not a live stock lookup.

The product links were checked against the catalogue and all 12 official product pages returned HTTP 200 during this verification. This confirms those page URLs responded at test time; it does not guarantee future availability.

## Netlify publishing steps

1. Sign in to Netlify.
2. Choose **Add new site** and then **Deploy manually** (or the current manual deploy/drop-zone option).
3. For a manual deploy, upload only the files inside `netlify-site/`. Do not upload the project root or its Markdown documentation.
4. For a Git-connected deploy, leave the base directory at the project root, leave the build command empty, and set the publish directory to `netlify-site`.
5. No build command is needed. The site is static.
6. The publish folder's `index.html` is served automatically at the root Netlify URL, so visitors do not need to add a page filename to the URL.
7. Open the generated Netlify URL and test the questionnaire and product links.
8. To publish later changes, upload the updated `netlify-site/` contents to the same Netlify site.

The official Pura Perla assets and product links require internet access.

## Connect to a separate Module 2 portfolio later

Keep the portfolio and this advisor as separate projects. After deploying this advisor:

1. Copy its public Netlify URL.
2. In the portfolio project, add a link in the appropriate project card or project-details section. For example:

   ```html
   <a href="https://YOUR-ADVISOR-SITE.netlify.app/"
      target="_blank"
      rel="noopener noreferrer">
     Open the Pura Perla advisor
   </a>
   ```

3. Replace the example URL with the real Netlify URL.
4. Deploy the portfolio separately and test the link from the published portfolio.

No portfolio or EverLearn files were changed as part of this project work.
