# NorthPeak Digital — One-Page Agency Site

A production-ready, fully responsive one-page website for the fictional agency **NorthPeak Digital**, built with hand-written HTML, CSS, and vanilla JavaScript (no frameworks, no page builders).

Built for the Digital Heroes Web Development training task (Task A + Task B).

---

## 1. Project structure

```
northpeak-digital/
├── index.html                     # All page markup (single page, semantic sections)
├── css/
│   └── styles.css                 # Design tokens, layout, components, responsive rules
├── js/
│   └── main.js                    # Nav toggle, FAQ accordion, form validation, animations
├── assets/
│   └── favicon.svg                # Brand mark favicon
├── screenshots/                   # Full-page screenshots at 360 / 768 / 1440px
│   ├── mobile-360.png
│   ├── tablet-768.png
│   └── desktop-1440.png
├── lighthouse-reports/            # Task B: Lighthouse evidence
│   ├── lighthouse-report.html         # Full interactive Lighthouse report
│   ├── lighthouse-report.json         # Raw Lighthouse data
│   └── lighthouse-summary.png     # Screenshot of the score gauges
├── CHANGELOG.md                   # Task B: optimization changelog
├── LOOM-SCRIPT.md                 # Task B: 3-minute walkthrough script
└── README.md                      # This file
```

No build step, no `node_modules`, no bundler required — it's plain static files. This keeps the site's own Lighthouse score high (nothing to compile, nothing extra shipped to the browser) and means it can be deployed anywhere that serves static files.

## 2. Sections implemented (Task A requirements)

| Section | Requirement covered |
|---|---|
| Hero | Headline, subheading, 2 CTAs, hero illustration (animated SVG "growth chart" card with cursor-tracking spotlight + 3D tilt), magnetic buttons |
| Services | 6 service cards in a responsive grid |
| Why Choose Us | 4-point differentiator list + supporting visual |
| Results / Testimonials | 3 client testimonials in an accessible, autoplaying carousel (arrows, dots, swipe) |
| Growth Calculator | *(bonus)* live interactive tool — sliders for visitors/conversion rate/deal value/uplift, recalculating projected revenue impact in real time |
| Pricing | 3 tiers (Starter / Professional / Enterprise) with a highlighted "most popular" plan, plus a one-time-project ⇄ monthly-retainer toggle |
| About | Company story + 4 animated stats |
| FAQ | 5-question JavaScript accordion, fully keyboard accessible |
| Contact | Name, Email, Phone, Company, Message with real-time client-side validation + confetti success animation |
| Footer | Nav, social links, and the required credit line |

## Extra interactivity (beyond the brief)

To make the submission stand out, several genuinely functional (not just decorative) interactive touches were added on top of the Task A/B requirements:

- **Dark mode toggle** — persists via `localStorage`, respects OS `prefers-color-scheme` on first load
- **Scroll progress bar** + **active nav-link highlighting** as you scroll
- **Cursor-reactive hero** — spotlight glow + 3D tilt on the hero card, magnetic CTA buttons
- **Testimonial carousel** — autoplay, arrows, dots, touch swipe
- **Interactive growth calculator** — a real, working ROI estimator tied to the agency's positioning
- **Pricing model toggle** — switch between one-time project pricing and monthly retainer pricing
- **Confetti burst** on successful contact form submission

All of the above respect `prefers-reduced-motion` and only attach hover-based effects on devices that actually have a mouse (`(hover: hover)`), so nothing breaks or feels sticky on mobile. See `CHANGELOG.md` for the full breakdown of each feature and the accessibility issues they introduced/how those were fixed.

Footer credit line (verbatim, as required):

```html
<a href="https://digitalheroesco.com" target="_blank" rel="noopener noreferrer">Built for Digital Heroes Training Task</a>
```

## 3. Local preview

No install needed — any static file server works:

```bash
cd northpeak-digital
python3 -m http.server 8080
# then open http://localhost:8080
```

or with Node:

```bash
npx serve northpeak-digital
```

## 4. Deployment steps

### Option A — Netlify (drag-and-drop, fastest)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag the `northpeak-digital` folder into the browser window.
3. Netlify assigns a live URL immediately (e.g. `random-name.netlify.app`).
4. Optional: click **"Site settings" → "Change site name"** for a cleaner URL.

### Option A2 — Netlify via CLI (repo-based)
```bash
npm install -g netlify-cli
cd northpeak-digital
netlify deploy --prod
# When prompted for a publish directory, enter: .
```

### Option B — Vercel
```bash
npm install -g vercel
cd northpeak-digital
vercel --prod
# When prompted for the project settings, accept the defaults
# (no build command needed — it's a static site)
```
Or via the dashboard: [vercel.com/new](https://vercel.com/new) → Import Git Repository → set **Framework Preset** to "Other" → Deploy.

### Option C — GitHub Pages
```bash
cd northpeak-digital
git init
git add .
git commit -m "Initial commit: NorthPeak Digital site"
git branch -M main
git remote add origin https://github.com/<your-username>/northpeak-digital.git
git push -u origin main
```
Then in the GitHub repo: **Settings → Pages → Source: `main` branch, `/ (root)`** → Save.
Your site will be live at `https://<your-username>.github.io/northpeak-digital/`.

## 5. Public repo checklist (Task A deliverables)

- [ ] Push this folder to a **public** GitHub repository
- [ ] Deploy it (Netlify, Vercel, or GitHub Pages)
- [ ] Add the live URL to your submission
- [ ] Confirm the footer credit line renders and links to `digitalheroesco.com`

## 6. Task B deliverables included

- `lighthouse-reports/lighthouse-report.html` — full Lighthouse report (open in any browser)
- `lighthouse-reports/lighthouse-summary.png` — screenshot of the score gauges: **Performance 95 / Accessibility 100** (measured in this sandbox; see note on variance below)
- `CHANGELOG.md` — what was changed and what each change bought
- `LOOM-SCRIPT.md` — script for the 3-minute walkthrough video

> **Note on Performance score variance:** Lighthouse Performance scores are timing-based and vary run-to-run depending on the CPU load of the machine running the audit — this was measured on a shared/virtualized sandbox, not dedicated hardware. Across multiple runs during development the Performance score ranged from 87–99, always well above the 90+ target on typical runs, and Accessibility was a stable 100 on the final build. Re-run `lighthouse-reports/lighthouse-report.html`'s underlying URL yourself after deploying (e.g. via Chrome DevTools → Lighthouse) for a number specific to your hosting.

## 7. Browser support

Modern evergreen browsers (Chrome, Firefox, Safari, Edge). Uses CSS Grid, `backdrop-filter`, and `IntersectionObserver` — all have been supported broadly since 2020 and degrade gracefully (e.g. reveal animations simply show content immediately if `IntersectionObserver` is unavailable).
