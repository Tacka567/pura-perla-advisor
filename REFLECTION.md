# Project Reflection

> **Personalization note:** I was not given the student's personal account of this project. This document records verifiable project outcomes and learning opportunities, not invented personal feelings. Before submitting it as a personal reflection, add truthful examples in the prompts below.

## What the project demonstrates

This project practices separating data from application logic. The question text, product catalogue, and routine rules are stored in separate JavaScript files, while `app.js` reads those values to display the interface.

The application also demonstrates:

- Using objects and arrays to represent answers, questions, products, and routines.
- Using loops and conditions to validate answers and choose a routine.
- Creating interface elements with `document.createElement()` and inserting text with `textContent`.
- Saving and restoring single and multiple selections while navigating questions.
- Using CSS Grid and media queries to change the product layout across screen sizes.
- Checking results against provided test cases rather than relying only on appearance.

## Technical challenges and how the project addressed them

### Keep the original client data unchanged

The rules, questions, products, and routine tests were treated as read-only data. Application logic was added around those files instead of changing their contents.

### Preserve routine precedence

Routine 6 must be checked before routine 5. The selector iterates the original `ROUTINE_SETS` array without rearranging it, and the supplied test suite includes an overlapping case to check that priority.

### Keep product details accurate

Product cards read the name, image, URL, description, collection, and stock status from the catalogue. Current prices were not verified, so the interface does not show price amounts. The stock label says that it reflects the catalogue rather than promising a live inventory result.

### Support different screens and questionnaire paths

The product grid uses one column on small screens and two columns on wider screens. Browser checks covered a complete 16-question run, back navigation, retained answers, and the normal-skin Basic result.

## Future improvements

- Add a trusted process for verifying and updating product prices and stock before displaying them.
- Add a clear fallback card if a future routine references a product ID missing from the catalogue.
- Add automated browser tests that can be run repeatedly without manually selecting each answer.
- Review the content and visual design with the project teacher and intended users.

## Personal reflection prompts

Complete these using your own experience:

- The most important thing I learned while working on this project was: **[write your own answer]**
- The coding task I can now explain most confidently is: **[write your own answer]**
- A difficulty I personally experienced and how I handled it was: **[write your own answer]**
- If I had more time, I would improve: **[write your own answer]**
