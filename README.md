# AlgoBridge

[Open AlgoBridge in your browser](https://ayman99zraida-ux.github.io/AlgoBridge/)

Explore ten interactive lessons in English, French and Arabic. Each lesson has editable inputs, replay controls, highlighted code or pseudocode, and short explanations. The app is entirely client-side. No account, API key, dependency installation or internet connection is needed.

## Start here

1. Open `dist/index.html` in a current browser. Keep the other files in that folder.
2. Under Bubble Sort, choose **Edit array** and enter `3, 1, 2`.
3. Use **Next step** to compare the pair and see the swap. Drag the slider to check the final order, `1, 2, 3`. Choose C, Python or JavaScript in the code panel.
4. Switch languages in the top bar. Language and theme preferences are stored locally when browser settings allow it.

Press Space to play or pause, left or right to move one step, R to restart and Escape to exit the expanded view. Focused controls also support their native keyboard actions.

## Lessons

| Section | Coverage |
| --- | --- |
| Sorting | Bubble sort with early exit, selection sort, insertion sort using adjacent swaps |
| Search | Binary search on an automatically sorted copy of the input |
| Data structures | Append to a singly linked list, stack push/pop, queue enqueue/dequeue, binary search tree insertion |
| Memory | Simulated C addresses, assignment through a pointer, redirection and null pointers |
| Optimization | Simplex tableaux with a symbolic Big M penalty and a pivot at each step |

Example for the simplex lesson: choose Min Z, enter coefficients 2 and 3, and add the constraints x₁ + x₂ ≥ 4 and x₁ + 2x₂ ≥ 6. The solution is x₁ = 2, x₂ = 2, Z = 10. The **Example** control alternates between this model and a maximization problem.

## Design and limits

- The visualizer accepts positive integers from 1 to 99. Arrays contain 2–12 values. Structures accept 2–6 values, or up to 9 for a tree. Equal keys go right in the tree. The pointer lesson accepts two initial values.
- Complexity labels refer to the demonstrated algorithm. Recording every frame uses additional memory. Linked list append assumes a tail pointer. Binary search excludes sorting. C examples are snippets for study. The app does not execute submitted code.
- Simplex supports two nonnegative continuous variables, 1–5 constraints and coefficients from −999 to 999 with up to two decimal places. It converts the sign of minimization costs internally while reporting the original objective. The pivot rule uses the first improving variable and breaks ratio ties by basic variable index. The M coefficient and the constant are compared separately. Floating-point arithmetic, a tolerance of 1e−9, 80 pivots and rounding to five decimal places make this a teaching tool for small examples.
- No analytics or network requests. Only the theme and language persist. Reloading restores the examples.

## Development

The deployable source lives directly in `dist/`. Edit those files in place and refresh the browser.

| File | Responsibility |
| --- | --- |
| dist/index.html, dist/style.css, dist/brand.svg | Page structure, responsive themes and icon |
| dist/engine.js | Pure algorithms and snapshots for the timeline |
| dist/lessons.js | Translated text, examples and code listings |
| dist/app.js | Navigation, diagrams, input forms and playback |
| test/engine.test.js | Regression checks using the built-in Node.js test runner |
| bundle.js | Optional single-file offline export |

With Node.js 20 or later, run `node --test` from the project root. Run `node bundle.js` to create a portable AlgoBridge.html in this folder. To host on a static server, serve the contents of `dist/` together.

## Contributing

Start with a small change, such as a clearer explanation or a test case. For new lessons, generate immutable snapshots in the engine, add all three translations and map each action to its code line. Check playback, stepping backward, narrow screens and right-to-left layout. Include an example input and expected outcome in your pull request.

## License

MIT. See LICENSE.
