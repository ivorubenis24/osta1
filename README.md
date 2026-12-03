# Juglas Osta — Cloudflare Pages

A static, responsive bilingual (Latvian/English) website for Juglas Osta kayak rental.

## Files
- `index.html` — page structure and content
- `styles.css` — responsive layout and visual styling
- `script.js` — language switch, FAQ accordion, video modal and booking link configuration

## Deploy to Cloudflare Pages
1. Extract the ZIP archive.
2. In Cloudflare Dashboard, open **Workers & Pages**.
3. Choose **Create application → Pages → Upload assets** (wording may vary).
4. Upload the contents of this folder (the `index.html` file must be at the root).
5. Deploy.

No build command or framework is required.

## Configure before launch
Open `script.js` and update `SITE_CONFIG`:

```js
const SITE_CONFIG = {
  BOOKING_URL: "https://your-real-booking-link",
  SAFETY_VIDEO_ID: "YOUR_SAFETY_YOUTUBE_VIDEO_ID",
  KAYAK_VIDEO_ID: "YOUR_KAYAK_INSTRUCTION_VIDEO_ID"
};
```

The video IDs are the part after `v=` in a YouTube URL. For example, for
`https://www.youtube.com/watch?v=abcdefghijk`, use `abcdefghijk`.

The booking buttons will show a contact reminder until a real booking URL is configured.

## Images
The current version uses externally hosted Unsplash image URLs as visual placeholders. Replace them with real photos of your AMBER Trout, AMBER Carp and Jugla launch point before publishing for the most accurate representation. Search for `images.unsplash.com` in `styles.css` to change the images.

## Business details
- Juglas Osta
- Kanāla iela 39, Rīga, Latvija
- juglasosta@gmail.com

## Prices
AMBER Trout (1 seat): €20 / 1h, €30 / 2h, €50 / 4h, €70 / 8h.
AMBER Carp (2 seats): €30 / 1h, €50 / 2h, €70 / 4h, €90 / 8h.
