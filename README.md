# Yasmin's Portfolio

A lightweight personal portfolio for the SITE 1101 course at ADA University. It is a static site and can be published directly with GitHub Pages.

## Pages and files

- `index.html` — Home, mathematics profile, personal motto, and project shortcuts.
- `about.html` — Academic profile with expandable honors diplomas and test scores, language proficiencies, technical and collaborative skills, an interactive chakra trial, and expandable personal interests.
- `projects.html` — Three SITE 1101 project write-ups with photos and YouTube demos.
- `css/style.css` — Shared responsive editorial layout, shinobi image accents, and Crimson & Gold Editorial / Dark Shinobi themes.
- `js/main.js` — Shared theme switcher and chakra trial interactions.
- `images/` — Profile and project photos, plus kunai, cloud, shuriken, and love-symbol decorations.

## Features

- Shared Home, About, and Projects navigation with GitHub and pottery Instagram icon links in every footer.
- A `#F7EED3` / `#EFE0A8` parchment-gold and `#3D0C11` / `#7A1622` crimson editorial theme paired with an obsidian `#0D0D0F` Dark Shinobi theme; the selected theme is remembered in the browser.
- An interactive About page: four chakra-nature cards and a two-question quiz increase trial progress, rank, and unlock a future mission at 100%.
- Click-to-expand academic credentials include 9th- and 11th-grade honors diplomas, IELTS Academic and SAT results, language proficiencies, and technical skills.
- Project videos open on YouTube in a new tab.
- Supplied kunai, cloud, shuriken, and love-symbol image assets add subtle shinobi accents to the editorial design.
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

Project descriptions and photos are stored in the `projects.html` markup and `images/` folder.
