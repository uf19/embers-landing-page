# Embers — Restaurant Landing Page

A responsive landing page for **Embers**, a fictional wood-fire grill restaurant, built as a frontend practice project (Task 1: Responsive Landing Page).

## Concept

Embers leans into the actual experience of a fire-grill kitchen — char, smoke, live coals — instead of the usual bright, cartoon-food delivery-app look. The menu is styled like a kitchen order ticket (perforated edges, mono-spaced prices), and the hero features a live "on the grill now" ticker that rotates dish names, plus an ambient rising-ember animation in the background.

## Tech

- Plain **HTML5 / CSS3 / vanilla JavaScript** — no build step, no frameworks
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) (display/italic accents), [Inter](https://fonts.google.com/specimen/Inter) (body), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (prices, tickets)
- Fully responsive (3-column → 2-column → 1-column menu grid, stacked layout on mobile)
- Accessible: visible keyboard focus states, `prefers-reduced-motion` disables the ember animation, `aria-live` regions for the grill ticker and form feedback

## Features

- Ambient rising-ember particle animation behind the whole page
- Rotating "on the grill now" live ticker in the hero
- Kitchen-ticket-styled menu cards with hover lift
- Functional front-end delivery-check form (no backend — demo feedback only)
- Sticky header with smooth-scroll anchor navigation

## Project structure

```
embers-landing/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Running locally

No build tools needed. Either:

1. Open `index.html` directly in a browser, or
2. Serve it locally:
   ```bash
   python3 -m http.server 8000
   # then visit http://localhost:8000
   ```

## Notes

This is a static front-end demo built for a frontend development internship task. The delivery-check form does not persist data or connect to a backend — it's a client-side demonstration of interaction design.
