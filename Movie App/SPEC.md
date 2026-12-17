# Project Spec: Marquee — Movie Explorer

## Overview
Marquee is a single-page app that displays a browsable, searchable collection of films as UI cards. Each card shows a generated poster, rating, year, and genre; clicking a card opens a detail view with the full synopsis and facts. The app is themed as a small cinema screening room / ticket stub to give it a distinct visual identity.

## Problem statement
The assignment calls for a movie app with UI cards for each film. Rather than depending on a live third-party API (which requires an API key and introduces image-licensing questions for real posters), this version ships with a small curated dataset so the app runs immediately, with zero configuration, and is safe to deploy publicly on GitHub Pages.

## Core requirements
| Requirement | Status |
|---|---|
| Display each film as a UI card | ✅ |
| Show key film details (title, year, genre, rating) | ✅ |
| Search films | ✅ (by title/director) |
| Filter films (by genre) | ✅ |
| Sort films | ✅ (rating, year, title) |
| Expanded detail view per film | ✅ (modal) |
| Responsive layout | ✅ |
| Deployed and publicly accessible | ✅ (GitHub Pages) |

## Out of scope (v1)
- Live API integration (TMDB/OMDb) — data is a static local dataset
- Real poster artwork — replaced with generated gradient + icon per genre
- User accounts, watchlists synced across devices
- Reviews or ratings submitted by users

## Tech decisions
- **No framework**: the feature set (render, filter, search, sort, modal) doesn't need one; keeps the deploy step to "push static files."
- **Local dataset over a live API**: avoids requiring an API key for a coursework deliverable, and avoids poster-image licensing questions entirely.
- **Data/logic separation**: `movies.js` holds only the dataset; `script.js` holds only behavior. This makes it straightforward to later swap the dataset source (e.g. fetch from TMDB) without touching the rendering logic.
- **Generated posters (CSS gradient + icon)**: gives every card a distinct visual identity without depending on external images.

## User flow
1. User lands on the page and sees the full film grid, sorted by top rated by default.
2. User types in the search box to filter by title or director, and/or clicks a genre chip to narrow the list.
3. User changes the sort order via the dropdown (top rated / newest / oldest / title A–Z).
4. User clicks a card to open a modal with the full synopsis, director, runtime, and rating.
5. User closes the modal via the ✕ button, clicking outside the panel, or pressing Esc.

## Success criteria
- All core requirements implemented and working in a modern browser.
- App is pushed to a public GitHub repository.
- App is deployed and reachable via a GitHub Pages URL.
