# Actual project structure

```text
.nojekyll
AGENTS.md
README.md
_sidebar.md
assets/css/components.css
assets/css/main.css
assets/css/themes.css
assets/js/app.js
assets/js/progress.js
assets/js/storage.js
assets/js/theme.js
config/courses.json
courses/skd/roadmap.md
courses/skd/modules/01.md … 36.md
courses/skd/pembahasan/01.md … 36.md
courses/skb/roadmap.md
courses/skb/modules/01.md … 18.md
courses/skb/pembahasan/01.md … 18.md
courses/pusat/roadmap.md
courses/pusat/modules/01.md … 06.md
courses/pusat/pembahasan/01.md … 06.md
courses/admin/roadmap.md
courses/admin/modules/01.md … 05.md
courses/admin/pembahasan/01.md … 05.md
courses/ritme/roadmap.md
courses/ritme/modules/01.md … 03.md
courses/ritme/pembahasan/01.md … 03.md
latihan/index.html
latihan/bank.js
latihan/tantangan.js
latihan/engine.js
latihan/exam.js
latihan/style.css
docs/architecture.md
docs/development-roadmap.md
docs/learning-methodology.md
index.html
pages/dashboard.md
pages/learning-journal.md
pages/learning-profile.md
pages/review-center.md
structure.md
templates/assessment-template.md
templates/exercise-template.md
templates/module-template.md
templates/project-template.md
```

## Responsibilities
- Root: Docsify entry, navigation, contributor instructions and documentation.
- assets/css: layout, components and theme.
- assets/js: initialization, local storage, progress and theme.
- config: course metadata.
- pages: dashboard and learning tools.
- templates: authoring formats.
- docs: architecture, learning method and development roadmap.

## Status
68 modules across SKD, SKB, Kemenkum Pusat, administration and study habits. Each has a separate discussion. The standalone practice page uses shared questions and variable TIU exercises. Four seeded SKD simulations may repeat questions. Tantangan 02 uses a separate set of 55 questions with a 50-minute timer. New session summaries include elapsed time. TKP weights are illustrative. Browser storage holds completion, one detailed session and up to 20 summaries. The journal is a manual template. No user accounts, backend or automatic reminders.
