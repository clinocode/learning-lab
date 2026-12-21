# Architecture

Docsify renders Markdown client-side. Static assets provide UI, local storage and a worker-based playground with a two-second timeout. Worker isolation is not a security boundary for untrusted code. No backend or cross-device sync. Deploy from main/root using GitHub Pages.
