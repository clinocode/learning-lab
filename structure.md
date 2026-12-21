# Personal Learning Lab

## Planned architecture
HTML, CSS, vanilla JavaScript, Docsify, Markdown, LocalStorage, GitHub Pages. No backend initially.

```text
learning-lab/
├── index.html
├── README.md
├── structure.md
├── AGENTS.md
├── _sidebar.md
├── .nojekyll
├── assets/
│   ├── css/
│   │   ├── main.css
│   │   ├── components.css
│   │   └── themes.css
│   └── js/
│       ├── app.js
│       ├── playground.js
│       ├── progress.js
│       ├── storage.js
│       └── theme.js
├── config/courses.json
├── pages/
│   ├── dashboard.md
│   ├── learning-profile.md
│   ├── experiment-lab.md
│   ├── learning-journal.md
│   └── review-center.md
├── courses/javascript/
│   ├── README.md
│   ├── roadmap.md
│   ├── modules/
│   ├── exercises/
│   ├── assessments/
│   └── projects/
├── templates/
│   ├── module-template.md
│   ├── exercise-template.md
│   ├── assessment-template.md
│   └── project-template.md
└── docs/
    ├── architecture.md
    ├── learning-methodology.md
    └── development-roadmap.md
```

## Responsibilities
- index.html: Docsify entry point.
- README.md: landing page.
- structure.md: architecture blueprint.
- AGENTS.md: AI contribution instructions.
- _sidebar.md: navigation.
- .nojekyll: static hosting.
- assets/css: responsive layout, components, light/dark themes.
- app.js: initialization and navigation.
- playground.js: isolated JavaScript experiments.
- progress.js: module completion tracking.
- storage.js: local browser persistence.
- theme.js: theme preference.
- courses.json: course and module metadata.
- pages: dashboard and learning tools.
- courses: subject-specific content.
- templates: reusable authoring formats.
- docs: architecture, teaching standards and development roadmap.

## Module standard
Concrete challenge, prediction, brief theory with examples, experiments, guided discovery, real-world practice, debugging, optimization, mastery checks, reflection and spaced review. Keep answers separate from initial challenges.

## JavaScript roadmap
1. Variables and data types
2. Operators and type coercion
3. Conditional logic
4. Loops and iteration
5. Functions
6. Arrays
7. Objects
8. Scope and closures
9. Array methods
10. DOM manipulation
11. Events and forms
12. Async JavaScript
13. Fetch API and JSON
14. Error handling
15. LocalStorage
16. Modules and architecture
17. Testing and debugging
18. Final project

## Implementation phases
1. Static shell, responsive navigation and GitHub Pages deployment.
2. Course roadmap, module template and first complete module.
3. Sandboxed playground, local progress and theme switching.
4. Journal, review center and additional courses.

## Contribution workflow
Read AGENTS.md and structure.md, add or update Markdown content, synchronize navigation and course metadata, validate links and commit changes. Update this blueprint when architecture changes. Never store secrets or personal data in the public repository.

Status: planned structure; this document does not imply implementation or deployment.
