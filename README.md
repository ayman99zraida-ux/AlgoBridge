# Qantra · قنطرة

[Open Qantra](https://ayman99zraida-ux.github.io/AlgoBridge/) · [Probability spaces](https://ayman99zraida-ux.github.io/AlgoBridge/dist/#subject/stats) · [Interactive labs](https://ayman99zraida-ux.github.io/AlgoBridge/dist/#labs)

Qantra is a study companion in English, French and Arabic. Work through 73 short lessons across 14 subjects, experiment in 16 labs and test yourself with practice questions. The former AlgoBridge address stays active so shared links keep working.

## Try it

- In **Probability and statistics**, open the Venn diagram. Enter 3 outcomes in A only, 2 in both, 1 in B only and 4 in neither. Of the 3 outcomes in B, 2 also belong to A. That makes P(A | B) = 2/3. Change the four counts to 1 each to see independent events.
- In **Bubble sort**, enter `3, 1, 2` and use **Next step** to see a swap. Scrub through the trace and compare the highlighted lines of code.
- In **Simplex**, minimize 2x₁ + 3x₂ subject to x₁ + x₂ ≥ 4 and x₁ + 2x₂ ≥ 6. Pick a tableau cell to see the triangle calculation. The optimum is x₁ = x₂ = 2, Z = 10.
- Choose a subject to practice all its questions, or try a five-question mixed round. At the end of a round you can retry just the questions you missed.

Press / to search. During playback, Space plays or pauses, the left and right arrow keys step through the trace and R restarts it. Escape closes the expanded view. Focused controls keep their native keyboard actions.

## What you can study

| Area | Topics |
| --- | --- |
| Linear programming and advanced operations research | Models, feasible regions, bases, pivot rules, triangle method, Big M and solution status |
| Data structures in C and algorithms | Pointers, lists, stacks, queues, trees, four sorting methods and binary search |
| Probability and statistics | Probability spaces, events, counting, independence, conditional probability, Bayes, binomial probabilities and variance |
| Matrices and calculus | Products, inverses, linear systems, calculator steps, limits and differentiability |
| Artificial intelligence | BFS, DFS, Dijkstra, A*, classification, regression and clustering |
| Databases and computer networks | Oracle, transactions, SQL, layers, subnetting and routing |
| UML, object-oriented design and project management | Use cases, class, object, sequence and activity diagrams, composition, critical paths and PERT |
| English and French literature | Grammar, vocabulary, reading, Voltaire, Candide and tolerance |

## Offline use and privacy

Open `dist/index.html` in a modern browser with the rest of the folder intact. Alternatively, run `node bundle.js` to make a self-contained `Qantra.html`. No account, installation or external service is required to study. The app stores language, theme, bookmarks and correct answers in browser storage when available. These settings stay on the current device and can differ between the website and a downloaded copy.

## Scope of the labs

- The visualizer accepts positive integers from 1 to 99. Arrays contain 2–12 values. Structures accept 2–6 values, or up to 9 for a tree. Equal keys go right in the tree. The pointer lesson accepts two initial values.
- Complexity labels refer to the demonstrated algorithm. Recording every frame uses additional memory. Linked list append assumes a tail pointer. Binary search excludes sorting. C examples are snippets for study. The app does not execute submitted code.
- Simplex supports two nonnegative continuous variables, 1–5 constraints and coefficients from −999 to 999 with up to two decimal places. It converts the sign of minimization costs internally while reporting the original objective. The pivot rule uses the first improving variable and breaks ratio ties by basic variable index. The M coefficient and the constant are compared separately. Floating-point arithmetic, a tolerance of 1e−9, 80 pivots and rounding to five decimal places make this a teaching tool for small examples.
- Graphs are undirected. Vertex order breaks traversal ties and Dijkstra requires nonnegative weights. The Venn diagram uses counts of equally likely outcomes. Circle sizes are illustrative.

## Development

The deployable app lives in `dist/`. The root page forwards visits to that folder and keeps the route.

| File | Role |
| --- | --- |
| dist/index.html, dist/style.css, dist/brand.svg | Responsive layout, themes and icon |
| dist/engine.js | Pure algorithms and snapshots for playback |
| dist/lessons.js, dist/graphs.js, dist/app.js | Translations, code listings, graph editor, forms and playback |
| dist/courses.js | Lesson text, worked examples and three-choice questions |
| dist/study.js | Navigation, search, practice, saved lessons, matrix and probability labs |
| test/ | Regression tests using the built-in Node.js runner |
| bundle.js | Single-file offline export |

Run `node --test` with Node.js 20 or newer. No package installation is needed.

## Contributing

For a new lesson, use a unique ID and add all three translations in `dist/courses.js`. Put the correct choice first in the data. The interface shuffles the answers. For an algorithm, save independent snapshots and map each action to the corresponding line of code. Check backward playback, small screens and the right-to-left layout. Include an example input and expected outcome with each change.

## License

MIT. See [LICENSE](LICENSE).
