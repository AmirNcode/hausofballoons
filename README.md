# Haus of Balloons

Marketing website for **Haus of Balloons** — a balloon-decor business creating
garlands, backdrops, and full event installations across the **Greater Toronto
Area** and **Greater Vancouver**.

🌐 **Live (planned):** [hausofballoons.ca](https://hausofballoons.ca) · 📷 [@hausofballoons.ca](https://instagram.com/hausofballoons.ca)

## Tech stack

Plain **static HTML + CSS + JavaScript** — no framework and no runtime
dependencies. Hosted on **Netlify** (contact form uses Netlify Forms). Netlify
runs a small Node build script to generate the gallery image manifest.

## Project structure

```
.
├── index.html              # The whole one-page site
├── styles.css              # All styles (brand tokens at the top)
├── main.js                 # Hero animation, Instagram embeds, and carousel controls
├── instagram-posts.js      # Editable Instagram reel/post URLs
├── gallery-images.js       # Generated gallery image manifest
├── scripts/                # Small build helpers
├── thank-you/index.html    # Form submission confirmation page (/thank-you)
├── corporate-events/       # SEO landing page for residential developers
├── assets/                 # Logo, balloon/circle SVGs, and gallery pictures
├── CHANGELOG.md            # What changed and why — read this first
└── docs/superpowers/specs/ # Design specs
```

## Local development

After adding, removing, or renaming gallery images, regenerate the manifest:

```bash
node scripts/generate-gallery-images.js
```

Then serve the folder with any static server:

```bash
python3 -m http.server 4321
# then open http://localhost:4321
```

To test from another device on the same Wi-Fi/network, bind the server to all
network interfaces:

```bash
python3 -m http.server 4321 --bind 0.0.0.0
# on the host computer, find its LAN address (macOS Wi-Fi):
ipconfig getifaddr en0
# then open http://<that-ip>:4321 on the other device
```

For example, if the host address is `192.168.1.42`, open
`http://192.168.1.42:4321`. The host firewall may need to allow incoming
connections for Python on port `4321`.

> **Note:** the contact form posts to Netlify, so form submission and the
> redirect to `/thank-you` only work on a Netlify deploy, not locally.

> **Phone chooser:** the Corporate Events call picker reveals a selected
> location's number through a Netlify Function. A static Python preview shows
> the chooser, but use Netlify Dev or a Netlify deploy to test the number
> reveal itself.

## Changing Instagram posts

Edit `instagram-posts.js` and replace the URLs inside `window.HOB_INSTAGRAM_POSTS`.
The page automatically renders those links in the Instagram carousel.

## Changing gallery images

Put web images in `assets/pictures/`. The gallery accepts `.avif`, `.gif`,
`.jpeg`, `.jpg`, `.png`, `.svg`, and `.webp` files. Netlify regenerates
`gallery-images.js` automatically on deploy.

## Deployment (Netlify)

1. Connect this repo to a Netlify site (build command: `node scripts/generate-gallery-images.js`; publish directory: root).
2. Add the custom domain `hausofballoons.ca`.
3. **Enable form notifications:** Site configuration → Forms → Form notifications →
   add email notifications for `toronto@hausofballoons.ca` and
   `vancouver@hausofballoons.ca`.

Form detection is on by default, so the `quote` form appears under **Site → Forms**
after the first deploy. Submissions are stored in the dashboard and emailed.

## Event pages & RSVP emails

Hidden, link-only event pages live under `events/` (see
`events/launch-party/`). They are `noindex` and not in the nav or sitemap. The
shared `events/event.css` is reused by each event's subfolder.

RSVP submissions (`launch-party-rsvp`) and homepage quote inquiries (`quote`)
use Netlify Forms. On each submission, the
`netlify/functions/submission-created.mjs` function emails the guest a branded
confirmation via **Resend**. Quote inquiries receive an acknowledgement that
the team will respond with a custom quote within 48 hours. To enable it:

1. **Set environment variables** (Site configuration → Environment variables):
   - `RESEND_API_KEY` — **required**. From your Resend dashboard.
   - `EVENT_FROM_EMAIL` — optional. Sender, e.g. `Haus of Balloons <hello@hausofballoons.ca>`.
     Must be an address on a **Resend-verified domain**; defaults to that value.
   - `EVENT_REPLY_TO` — optional reply-to address.
2. **Verify the sending domain** (`hausofballoons.ca`) in Resend, or the send
   will fail. For a quick test you can set `EVENT_FROM_EMAIL` to
   `onboarding@resend.dev`, which only delivers to your own Resend account email.

If `RESEND_API_KEY` is unset the submission is still stored and the site keeps
working — the guest email is simply skipped (logged in the function logs).

## Docs

- **[CHANGELOG.md](CHANGELOG.md)** — running log of changes, key decisions, and
  current business facts (the best starting point for context).
- **[docs/superpowers/specs/](docs/superpowers/specs/)** — design specs.
