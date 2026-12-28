# Architecture

GitHub Pages serves Docsify from the project root and the standalone quiz under latihan/. Course metadata in config/courses.json is mirrored by the sidebar and progress counts in assets/js/app.js. The practice bank is local. Session state and summaries share the lab.v1 storage prefix with the dashboard. No server receives answers. Lesson cases are illustrative.
