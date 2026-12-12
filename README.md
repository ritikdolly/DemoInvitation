# Royal Indian Wedding Invitation Website — Aarav & Ananya

A bespoke, fully responsive, and animated **Traditional Indian Wedding Invitation Website** crafted with HTML5, CSS3, and Vanilla JavaScript. Designed in a Royal Maroon, Antique Gold, Cream, Ivory, and Emerald Green palette inspired by traditional Rajasthani velvet & gold-foil wedding cards.

## Project Structure

```text
wedding-invitation/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   ├── fonts/
│   └── decorations/
└── README.md
```

## Features Included

- **Animated Velvet Envelope Opening**: 3D CSS perspective flap, gold wax seal, maroon silk tassel, mandala medallion, `"|| श्री गणेशाय नमः ||"`, and particle burst reveal.
- **Hero & Ganesh Vandana**: Hanging marigold *toran*, rotating gold mandala, *jharokha* arch frame, glowing earthen diyas, and Lord Ganesha emblem.
- **Couple Introduction & Love Story Timeline**: Ornamental circular portrait frames and scroll-triggered timeline progress bar.
- **Wedding Ceremonies**: Five dedicated event cards (Haldi, Mehendi, Sangeet Night, Wedding Ceremony, Reception) with custom SVG motifs and dress codes.
- **Real-Time Countdown Timer**: Live `setInterval` timer targeting **15 February 2027, 7:00 PM IST**.
- **Venue & Directions**: Royal Heritage Palace showcase with embedded map and Google Maps directions link.
- **Masonry Photo Gallery & Lightbox**: Category filters (`All`, `Couple`, `Ceremonies`, `Decor`) with keyboard-accessible and swipe-enabled Lightbox modal.
- **Interactive RSVP Form**: Full client-side validation, animated confirmation state, and `localStorage` persistence.
- **Accessibility & Performance**: Semantic HTML5, `prefers-reduced-motion` support, responsive layout across mobile (`320px+`), tablet, laptop, and desktop.

## Customizing Wedding Details

All couple names, parent names, dates, venues, story milestones, events, and gallery items are centralized in the `WEDDING_DATA` object at the top of `js/script.js`. Edit `WEDDING_DATA` to personalize the invitation without touching the layout structure.

## Running Locally

Open `index.html` directly in any modern browser, or serve the `wedding-invitation` folder using any static HTTP server (such as VS Code Live Server or `python -m http.server`).
