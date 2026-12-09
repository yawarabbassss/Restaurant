# The Wok — Chinese Kitchen & Cocktail Bar (one-page site)

Plain HTML + CSS + vanilla JS. No build step — open `index.html` in a browser
(or run `npx serve .` / VS Code Live Server).

## Files
- `index.html` – page structure (all sections)
- `css/style.css` – all styles, desktop + mobile
- `js/data.js` – ALL content: dishes, prices, hours, cocktails, nights, offers, image URLs
- `js/main.js` – all interactions (rotating table, set-your-table, menu book, cocktail reel, jelly ribbon, offers, bar nights, fire/steam wipe, booking, 3D seat picker)

## Images & videos
Placeholder photos load from loremflickr.com (needs internet). Replace them with your
own: put files in `assets/img/` and change the `img:` paths in `js/data.js`.
For the kitchen / fire / steam clips drop `kitchen.mp4`, `fire.mp4`, `steam.mp4`
(+ optional `-540.mp4` phone versions) into `assets/video/`. Without them the
sections show the poster photo with an animated flame/steam overlay.
