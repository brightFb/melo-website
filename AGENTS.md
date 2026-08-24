# Repository Guidelines

## Project Structure & Module Organization

This repository is a dependency-free static Melo marketing site. Top-level HTML files are entry points: `index.html` is the landing page, while `creators.html`, `guide.html`, `video-call.html`, and the legal pages provide supporting views. Creator routes live in `creator/`; most are lightweight shells populated by `profile-loader.js` and `profile.js`. The ranking page is under `category/`.

Shared behavior lives in root-level JavaScript files such as `script.js`, `directory.js`, `catalog.js`, and `app-promo.js`. Global and feature-specific styles are similarly split across `styles.css`, `inner.css`, and smaller `*-fixes.css` or `*-cards.css` files. Store images in `assets/creators/` and preview media in `assets/videos/`; record asset provenance in `IMAGE-SOURCES.md`.

## Build, Test, and Development Commands

There is no build step or package installation. Serve the files over HTTP so relative paths behave as they will in production:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. A quick availability check is `curl -I http://localhost:8000/index.html`. Do not add generated bundles or dependency directories unless the project adopts a documented toolchain.

## Coding Style & Naming Conventions

Use two-space indentation in new, expanded HTML, CSS, and JavaScript, while preserving the local style of files you touch. JavaScript uses `const`/`let`, semicolons, single-quoted strings, and `camelCase` identifiers. Use kebab-case for filenames and CSS classes (for example, `video-call-cards.css` and `.profile-action`). Prefer semantic HTML, descriptive `alt` text, and accessible labels and state attributes. Reuse CSS custom properties and existing shared classes before adding one-off styles.

## Testing Guidelines

No automated test framework or coverage target is configured. Manually exercise changed pages from the local server at desktop and mobile widths. Check navigation, search/filter/load-more behavior, creator routing, media loading, app-store links, and the browser console. Verify relative URLs from both root pages and nested `creator/` or `category/` pages.

## Commit & Pull Request Guidelines

Git history is not included in this workspace, so no established commit convention can be inferred. Use concise, imperative subjects such as `Fix creator card mobile overflow`, and keep each commit focused. Pull requests should summarize user-visible changes, list pages tested, link relevant issues, and include before/after screenshots for visual changes. Call out new third-party assets or external URLs explicitly.
