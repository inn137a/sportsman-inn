# Sportsman Inn website (Angular 22)

## Step by step
1. Install Node.js 22.22.3 or newer (LTS).
2. In this folder: `npm install`
3. Run locally: `npm start`, then open http://localhost:4200
4. Copy photos into the project (do this BEFORE replacing the old website):
   `npm run images`, then set `ASSET_BASE = ''` in `src/app/core/data/assets.ts`
5. Build: `npm run build`
6. Upload everything inside `dist/sportsman-inn/browser/` (including hidden `.htaccess`) to the web host.

## Folder structure
```
src/
  app/
    core/data/     text, photos and lists (one file per topic)
    core/models/   data types
    pages/         one folder per page
    shared/components/  header, footer, room card, etc.
    shared/directives/  scroll animation
    app.routes.ts  page URLs
  styles/          colors, buttons, layout, animations
```
Most components have `.ts` (logic), `.html` (layout) and `.scss` (design).
Dining and Attractions share their layout in `shared/components/place-list/`.

## What to edit
| To change | Open |
| --- | --- |
| Phone, email, address, booking link, menu | `core/data/site.data.ts` |
| Home slider photos and home lists | `core/data/home.data.ts` |
| Rooms | `core/data/rooms.data.ts` |
| Headings on the home page | `pages/home/home.component.html` |
| Home page design | `pages/home/home.component.scss` |
| Colors | `styles/_variables.scss` |

Data and page paths above are inside `src/app/`; `styles/` is inside `src/`.

## Contact form
With `formEndpoint` (in `site.data.ts`) empty it opens the visitor's email app. Paste a form service URL to send directly.

## Confirm with the hotel before launch
- Email `info@innbga.com` does not look like this hotel's address.
- The old site mentions an outdoor pool in its page description, but not in its amenities list. No pool is listed here.
- Room types: the old FAQ names "Deluxe King" and "Standard Single Queen", which differ from the rooms page.
- Accessible room features, and the event list.
- Review scores are fixed values as of 30 Dec 2026.

## Still to do
- Privacy, SMS and accessibility links point to the old site's pages. Recreate those pages before replacing it.
- The old site's TV channels, weather and careers pages are not included.
- Old URLs such as `room-details.php?id=1` need redirects.
