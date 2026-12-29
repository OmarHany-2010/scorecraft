# ScoreCraft — by Omar Hany Mohamed

A lightweight, responsive SAT tutoring website for Omar Hany Mohamed.

## Included
- Light theme by default with an optional dark theme.
- Responsive navigation, animated reveals, magnetic CTA movement, gentle tilt cards, cursor spotlight and back-to-top control.
- SAT Math tutoring information and SAT Reading & Writing marked as in preparation.
- Selected learner feedback from the Schoolhouse portfolio supplied for this project.
- Booking enquiry form that builds a message locally and opens the visitor's email app or WhatsApp. It does not submit to a database.
- Plain-language privacy, terms, refund/change and cookie policy page.
- GitHub Pages deployment workflow and smoke tests.

## Local preview
Open `index.html` directly in a browser, or run a simple local server:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Tests
Requires Node.js 20+:

```bash
npm test
```

## Publish with GitHub Pages
1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. Push to the `main` branch (or run the **Deploy ScoreCraft to GitHub Pages** workflow manually).
4. GitHub Pages will publish the site at `https://omarhany-2010.github.io/scorecraft/`.

## Privacy notes
The enquiry form runs locally in the visitor's browser. It does not store submissions or send them to a server. The visitor reviews and sends the prepared message using their own email provider or WhatsApp. The site does not include analytics or advertising SDKs.

## Before public launch
Have a parent or guardian review the public contact details and booking/payment policies. Confirm schedule, session format, duration and total price in writing before any payment. Do not use the website to promise a particular SAT score or improvement.
