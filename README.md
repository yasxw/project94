# Yasmin's Portfolio

A lightweight personal portfolio for the SITE 1101 course at ADA University. It is a static site and can be published directly with GitHub Pages.

## Pages and files

- `index.html` — Home page and introduction.
- `about.html` — Shinobi-inspired profile with interactive learning missions and XP.
- `projects.html` — Project gallery using photos in `images/`.
- `css/style.css` — Shared responsive layout, typography, and Scroll / Shinobi Night themes.
- `js/main.js` — Shared theme switcher and About page mission interactions.
- `images/` — Profile and project images.

## Features

- Shared Home, About, and Projects navigation and a GitHub repository link in every footer.
- A parchment-inspired light theme and a dark theme, with the selected theme remembered in the browser.
- An interactive About page: completing or undoing missions updates learning XP, rank, and progress.
- Responsive layouts, keyboard-visible focus styles, and reduced-motion support.
- No build tools or dependencies are required.

## Run locally

Open `index.html` in a browser, or start a local static server from the project directory, for example:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

In the repository's **Settings → Pages**, choose the `main` branch and `/ (root)` as the publishing source. The relative page, stylesheet, script, and image links work from the project site's `/yasxw/` path.

Replace the project descriptions and image files with your final portfolio content as your work develops.
