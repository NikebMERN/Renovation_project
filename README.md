# The Samuel Solution

A static site for The Samuel Solution. It is plain HTML, CSS, and vanilla JavaScript. Google Fonts is the only external library. Open `index.html` through a local server so the page modules can load.

```bash
python3 -m http.server 8080
```

Then visit `http://127.0.0.1:8080`.

Reviews fall back to `data/testimonials.js` until the Vercel function and Google credentials are in place. The quote form will not pretend to send until `quoteEndpoint` in `js/config.js` is a real Formspree URL.

## Google reviews and the review form

1. Create a Google Cloud project and an API key.
2. Enable Places API (New) and the Google Sheets API.
3. Restrict the key to those APIs and to your site.
4. Find the Place ID for The Samuel Solution.
5. Create a Google Form with Name, Service, Rating, and Review.
6. Link the form to a Sheet.
7. Add an Approved column and set it to TRUE for rows that should appear.
8. Share the sheet as “Anyone with the link can view”.
9. Put `GOOGLE_API_KEY`, `GOOGLE_PLACE_ID`, `GOOGLE_SHEET_ID`, and `GOOGLE_SHEET_RANGE` in the Vercel project settings. See `.env.example`. The default range is `Sheet1!A:F` (Timestamp, Name, Service, Rating, Review, Approved).
10. Set `testimonialsSource` in `js/config.js` to `google`, `form`, `both`, or `static`.

`api/testimonials.js` keeps the API key on the server. The page calls `/api/testimonials?source=` and, if that fails or returns nothing, shows the static reviews.
