# Yasmin's Portfolio

A lightweight personal portfolio for the SITE 1101 course at ADA University. It is a static site and can be published directly with GitHub Pages.

## Pages and files

- `index.html` — Home, mathematics profile, personal motto, and project shortcuts.
- `about.html` — Interactive shinobi dossier with education and qualifications, outreach activities, chakra focus meters, expandable hobby scrolls, a pottery Instagram link, a seal-sequence unlocker, and learning missions.
- `projects.html` — Three SITE 1101 project write-ups with photos and YouTube demos.
- `css/style.css` — Shared responsive layout, parchment scroll cards, Naruto-inspired image accents, and Scroll / Shinobi Night themes.
- `js/main.js` — Shared theme switcher, learning XP, and the hand-sign seal game.
- `images/` — Profile and project photos, plus kunai, cloud, shuriken, and love-symbol decorations.

## Features

- Shared Home, About, and Projects navigation with GitHub and pottery Instagram icon links in every footer.
- A parchment light theme and a dark `#141824` theme with orange chakra accents; the selected theme is remembered in the browser.
- An interactive About page: hobby scrolls unroll on click, the seal sequence reveals a hidden goal, and missions update learning XP and rank.
- Project videos open on YouTube in a new tab.
- A custom forehead-protector emblem and the supplied kunai, cloud, shuriken, and love-symbol image assets add the shinobi-scroll theme.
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

Project descriptions and photos are stored in the `projects.html` markup and `images/` folder. Adjust the decorative chakra meter widths in `about.html` as needed.
