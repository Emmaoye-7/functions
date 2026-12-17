# Marquee — Movie Explorer

A single-page movie browser with a ticket-stub inspired card layout. Search, filter by genre, sort by rating/year, and open a card for a full detail view. Built with plain HTML, CSS, and JavaScript — no frameworks, no build step, no API key required.

**Live demo:** _add your GitHub Pages URL here after deploying_
**Repo:** _add your GitHub repo URL here after pushing_

## Features

- Grid of film cards with a generated "poster" (gradient + icon per genre — no external images or licensing needed)
- Live search by title or director
- Filter by genre using chip buttons
- Sort by top rated, newest, oldest, or title A–Z
- Click any card to open a detail modal with the full synopsis and facts
- Fully responsive, keyboard-accessible (cards are focusable and open with Enter/Space, modal closes with Esc)

## Tech stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, no framework, cinema/ticket-stub theme
- **Vanilla JavaScript (ES6+)** — filtering, sorting, and modal logic via DOM APIs
- **Google Fonts** — Bebas Neue (display) + Libre Franklin (body)

## Project structure

```
movie-app/
├── index.html      # markup
├── styles.css       # all styling
├── movies.js         # film dataset (16 demo entries)
├── script.js          # app logic: render, search, filter, sort, modal
├── README.md
└── SPEC.md            # short project spec
```

## About the data

This version uses a small curated dataset in `movies.js` instead of a live API, so there's nothing to configure and no keys to keep secret. `movies.js` and `script.js` are separated intentionally — if you want to swap in a real API later (e.g. TMDB or OMDb), you only need to replace how `MOVIES` is populated; the rendering and filtering logic in `script.js` doesn't need to change.

## Running it locally

```bash
# Python 3
python3 -m http.server 8000

# Node (if you have npx)
npx serve .
```

Then visit `http://localhost:8000` in your browser.

## Deploying with GitHub Pages

1. Create a new GitHub repository (e.g. `marquee-movie-app`) and push these files to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Marquee movie explorer"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`.
4. Set **Branch** to `main` and folder to `/ (root)`, then **Save**.
5. GitHub will publish the site at:
   `https://<your-username>.github.io/<your-repo>/`

## Ideas for extending it

- Swap the demo dataset for a live source such as the TMDB or OMDb API
- Add a "favorites" list saved to `localStorage`
- Add pagination or infinite scroll for a larger catalog
- Replace generated posters with real artwork once wired to a live API (subject to that API's image licensing terms)

## License

Free to use and adapt for coursework or personal projects.
