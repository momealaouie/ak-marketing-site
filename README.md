# AK Media — website

Static website for a film production & marketing agency. Sharp corners, premium navy/green/white palette (colors sampled from the logo), reviews & results first.

## Structure

| File | Contents |
|------|----------|
| `index.html` | The whole page: hero → keyword marquee → personal branding (@akrameen6 case) → results (stats + reviews + featured clients) → about (journey timeline + how we work) → selected work tabs → FAQ → contact form |
| `data.js` | The video list and the client list, shared by the home page and the client pages |
| `client.html`, `client.js` | One page per client at `/clients/<slug>`: year they joined, results, review, videos. Built from `CLIENTS` in `data.js` |
| `vercel.json` | Sends every `/clients/<slug>` URL to `client.html` |
| `styles.css` | All styling. `border-radius: 0 !important` globally — sharp corners everywhere |
| `script.js` | Translations, client cards, video tabs, scroll reveal animations, animated stats, form validation |
| `privacy.html`, `terms.html` | Privacy policy and terms of use, EN + SV in one page each |
| `legal.js` | Language switch for the legal pages and client pages (reads the same `lang` the main page saves) |
| `404.html` | Custom "page not found" — Vercel serves it for any missing URL, so its paths are root-absolute |
| `robots.txt`, `sitemap.xml` | For search engines — add any new page to the sitemap |
| `favicon.ico`, `apple-touch-icon.png` | Browser tab icon and iPhone home-screen icon |
| `assets/logo.png` | The AK Media logo (original, 1080px) |
| `assets/logo-168.png` | Small copy of the logo used in the header and footer |
| `assets/og.jpg` | Link preview image (1200×630) shown when the site is shared |
| `assets/fonts/` | Space Grotesk, self-hosted — no request to Google Fonts |
| `assets/videos/` | Put video files here |
| `assets/results/` | Screenshots that prove the numbers (Instagram/TikTok profiles) |

## Editing content

### Videos (only selected work is shown)
Open `data.js` and edit the `VIDEOS` list:

```js
{ title: "Launch campaign", category: "reels", client: "excite", src: "assets/videos/launch.mp4" },
```

`src: null` shows a placeholder until the file exists. Categories: `reels`, `commercial`, `bts`. `client` (optional) is a client slug, so the video also shows on that client's page.

### Contact form
The form posts to [FormSubmit](https://formsubmit.co) and delivers submissions to the email address in the form `action` in `index.html` — no account needed. **The first submission triggers a one-time activation email to that address; click the link in it to start receiving messages.** To change the recipient, edit the address in the `action` attribute. After activation, FormSubmit emails you a random alias string you can use in the `action` instead of the plain address to keep it out of the page source.

Validation: name required, email must be valid (`user@domain.tld`), phone required (7–15 digits, `+`/spaces/dashes allowed), message required.

The email uses FormSubmit's **box** template (`_template=box`). Do not switch back to `table` — that template clips long messages after ~6 lines in the delivered email, so the rest of a customer's message is lost.

### Stats & reviews
Edit directly in `index.html` (the `#results` section).

### Featured clients and client pages
Edit the `CLIENTS` list in `data.js`. Each entry becomes a card in the featured clients grid and a page at `/clients/<slug>` with the year they joined (`since`), their `results` (numbers plus a proof screenshot in `assets/results/`), their `review` and every video in `VIDEOS` tagged with their slug. Leave out `results` and `review` until there are real ones. Logo files go in `assets/clients/`; if a file is missing the card shows the client's initials. Add new client URLs to `sitemap.xml`.

### Personal branding
The @akrameen6 case (numbers and profile screenshot) is in the `#personal-brand` section of `index.html`; its text is in `script.js` under the `pb.` keys.

### Socials
Instagram & TikTok are linked in the selected-work section and the contact section; the footer's Community column also includes LinkedIn:
[instagram.com/ak.mediaz](https://www.instagram.com/ak.mediaz) · [tiktok.com/@ak.mediaz](https://www.tiktok.com/@ak.mediaz) · [linkedin.com/company/ak-mediaz](https://www.linkedin.com/company/ak-mediaz/)

### Analytics
Every page loads Vercel Web Analytics (`/_vercel/insights/script.js`). It sets no cookies, which is why the site needs no cookie banner. It only starts counting once Analytics is enabled for the project in the Vercel dashboard (Project → Analytics → Enable); until then that script 404s. If you ever add something that sets cookies (Meta Pixel, Google Analytics), you need a consent banner first and the privacy policy must be updated.

### Legal pages
`privacy.html` and `terms.html` hold both languages. When you change one, change the other language too and update the "Last updated / Senast uppdaterad" date. The privacy policy promises to delete inquiries within 12 months if no collaboration starts, and to answer data requests within 30 days.

## Run locally

Open `index.html` in a browser, or:

```bash
npx serve .
```

## Deploy

The site auto-deploys via Vercel on every push to `main`.
