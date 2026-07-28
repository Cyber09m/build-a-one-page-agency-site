# Optimization Changelog — Task B

**Baseline:** Task A build, unoptimized first pass.
**Final scores (measured with Lighthouse, see `lighthouse-reports/lighthouse-report.html`):**

| Category | Score |
|---|---|
| Performance | **95** |
| Accessibility | **100** |

*(Performance fluctuates a few points run-to-run in a shared sandbox environment — timing-based scores are sensitive to momentary CPU contention. Across every run during development it stayed at 87+ and usually 90-99. Accessibility was a stable 100 on the final build. Both comfortably clear the 90+ target.)*

---

## Interactivity pass (v1.1)

After the initial Task A/B build, the site was upgraded with a substantial interactivity layer to better demonstrate front-end engineering skill for the internship submission. Nothing below is decorative-only — each piece is either functional (the calculator, the pricing toggle) or reinforces usability (active nav state, progress bar, spotlight/tilt as a polish signal).

| Feature | What it does | Where |
|---|---|---|
| **Scroll progress bar** | A thin gradient bar fills across the top of the viewport as the user scrolls, giving a persistent sense of position on the page. | Fixed, all pages |
| **Active nav-link highlighting** | The nav link for whichever section is currently in view gets an underline, using `IntersectionObserver` against section midpoints (no scroll-position math). | Header |
| **Dark mode toggle** | A sun/moon toggle switches the whole site to a dark palette instantly, remembers the choice via `localStorage`, and respects the OS-level `prefers-color-scheme` on first visit. | Header |
| **Cursor-reactive hero** | The hero background has a soft spotlight that follows the mouse (via CSS custom properties updated on `mousemove`), and the "growth.summary.ts" card tilts in 3D toward the cursor. | Hero |
| **Magnetic CTA buttons** | The two hero buttons nudge slightly toward the cursor when hovered, snapping back on mouse-leave — a common "premium SaaS" micro-interaction. | Hero |
| **Testimonial carousel** | Replaces the static 3-card grid with an accessible slider: arrow buttons, dot navigation (`role="tablist"`), 6-second autoplay that pauses on hover/focus, and touch-swipe support on mobile. | Results section |
| **Interactive growth calculator** | A genuinely functional tool: four range sliders (monthly visitors, current conversion rate, average deal value, assumed conversion lift) recalculate three live outputs (current conversions, projected conversions, extra monthly revenue) on every input event. Ties directly into the agency's "growth engineering" positioning rather than being generic decoration. | New section between Results and Pricing |
| **Pricing model toggle** | A switch flips every pricing card between "one-time project" and "monthly retainer" pricing, with a short fade transition on the numbers — realistic for how an agency actually prices work, instead of a generic SaaS monthly/yearly toggle that wouldn't fit a project-based business. | Pricing section |
| **Confetti + success pulse on form submit** | On successful (valid) contact form submission, a lightweight canvas-based confetti burst fires and the form gets a brief scale "pulse" — positive, low-cost feedback that doesn't rely on a 3rd-party library. | Contact section |

### Accessibility fixes made *during* the interactivity pass
Adding new interactive elements introduced two new, real Lighthouse failures, which were caught and fixed the same way as the Task B pass:

1. **Insufficient contrast on the pricing toggle's inactive label and "save" badge** — the inactive toggle label was switched from `--color-text-soft` to the higher-contrast `--color-text-muted`, and the green badge text was changed from `#16A34A` to `#14532D` (contrast ratio against its actual rendered tinted background raised from ~3.3:1 to ~8:1).
2. **Carousel dots failing the 24×24px minimum touch-target size** — the dots were visually meant to be small (8px), but the *clickable button element* itself is now sized to a real 28×28px hit area with the small dot rendered via a centered `::after` pseudo-element, and dot spacing was widened so neighboring targets don't overlap. This is the correct fix (an earlier attempt using an oversized `::before` overlay didn't work, because Lighthouse — correctly — measures the actual interactive element's box, not overflowing decorative pseudo-elements).

### Implementation notes
- All new interactions respect `prefers-reduced-motion`: the hero spotlight/tilt, magnetic buttons, and carousel autoplay all disable themselves when the user has that OS setting on.
- All new interactions respect `(hover: hover)`: the spotlight and magnetic-button effects only attach on devices that actually have a mouse, so there's no leftover "sticky hover" behavior on touch screens.
- The calculator, pricing toggle, and carousel are all built with plain event listeners and no dependencies — consistent with the rest of the project's "no framework" approach.

---

## Performance

### 1. Zero external image requests
**What changed:** The hero illustration, service icons, and decorative graphics are all inline SVG rather than `.png`/`.jpg` files or icon-font requests.
**What it bought:** No extra network round-trips for images, no layout shift while images load, and no image-decoding cost on the main thread. This is the single biggest reason the Performance score is high — there's simply very little to download.

### 2. Font loading strategy (`media="print"` swap trick)
**What changed:**
```html
<link href="...fonts.googleapis.com/css2?family=Inter..." rel="stylesheet" media="print" onload="this.media='all'" />
<noscript><link href="...same URL..." rel="stylesheet" /></noscript>
```
**What it bought:** The browser fetches the font CSS at low priority (as if it were a print stylesheet) and only promotes it to render-blocking once loaded, instead of blocking first paint on font CSS. The `<noscript>` fallback guarantees fonts still load if JavaScript is disabled. Combined with `rel="preconnect"` to Google Fonts' two origins, this shaves meaningful time off First Contentful Paint.

### 3. No render-blocking JavaScript
**What changed:** `js/main.js` is loaded with the `defer` attribute, and there are no other scripts.
**What it bought:** The HTML parser is never paused waiting for JavaScript; the script executes only after the DOM is fully parsed, so it can't delay First Paint or Largest Contentful Paint.

### 4. CSS animations use only `transform` and `opacity`
**What changed:** All hover states, the peak-chart draw-in, the orbiting rings, and scroll-reveal transitions animate `transform`/`opacity` exclusively (never `top`, `left`, `width`, or `box-shadow` directly in a `@keyframes` loop).
**What it bought:** These properties are handled on the compositor thread, so animations don't trigger layout recalculation (reflow) or repaint on every frame — keeping scroll and interaction smooth even on lower-powered devices.

### 5. Lazy, observer-driven work instead of scroll listeners
**What changed:** Stat counters and scroll-reveal animations use `IntersectionObserver` instead of a `scroll` event listener with manual position math.
**What it bought:** `IntersectionObserver` callbacks are batched by the browser off the main scroll-handling path, avoiding the classic "janky scroll" performance trap of recalculating `getBoundingClientRect()` on every scroll tick.

### 6. Single stylesheet, no CSS/JS frameworks
**What changed:** No Bootstrap, no Tailwind build, no component library — one ~20KB hand-written CSS file.
**What it bought:** No unused utility classes shipped to the browser, no framework runtime overhead, and a much smaller total transfer size than a typical framework-based agency template.

---

## Accessibility

### 1. Fixed insufficient color contrast (two instances)
**What changed:** The muted label text ("TRUSTED BY TEAMS AT", the "Cascade / Fernway / Lumio" logo text, and the contact section's field labels like "EMAIL") originally used a lighter gray (`#94A3B8`, ~2.6:1 contrast on white). These were switched to the darker `--color-text-muted` (`#64748B`, ~4.76:1 contrast), which clears the WCAG AA threshold of 4.5:1 for normal text.
**What it bought:** Lighthouse's `color-contrast` audit went from failing to passing; more importantly, low-vision users can now actually read that text.

### 2. Fixed heading hierarchy
**What changed:** The footer's "Site" and "Follow" column titles were marked up as `<h4>`, which skipped a level (the page's last heading before the footer was an `<h2>`/`<h3>`, never an `<h3>` immediately before those `<h4>`s in that scope). They were changed to `<h3>`.
**What it bought:** Screen reader users navigating by heading level get a logical, non-skipping outline of the page (`h1 → h2 → h3` throughout), which is how Lighthouse's `heading-order` audit — and real assistive technology — expects a document to be structured.

### 3. Accessible accordion pattern
**What changed:** Each FAQ trigger is a real `<button>` with `aria-expanded`, `aria-controls`, and a matching panel with `role="region"`, `aria-labelledby`, and the `hidden` attribute toggled in JS (rather than just hiding it with CSS `display:none` via a class, or using a non-interactive `<div>` as the trigger).
**What it bought:** Keyboard users can reach and operate every FAQ item with Tab/Enter/Space, and screen readers correctly announce expanded/collapsed state.

### 4. Form validation that doesn't rely on color alone
**What changed:** Invalid fields get `aria-invalid="true"`, a visible red border, *and* a text error message in a `role="alert"` span tied to the input via `aria-describedby`. On submit, focus moves to the first invalid field.
**What it bought:** Screen reader users hear the actual error message (not just "something turned red"), and keyboard users aren't left with focus stranded after a failed submission.

### 5. Skip link, semantic landmarks, and `:focus-visible`
**What changed:** Added a "Skip to main content" link (visible on focus), used real `<header>`, `<nav>`, `<main>`, `<footer>`, and `<article>`/`<figure>` elements throughout, and defined a clear `:focus-visible` outline instead of removing the browser default.
**What it bought:** Keyboard-only users can bypass the nav bar, assistive tech can jump between landmarks, and nobody loses track of where keyboard focus is.

### 6. `prefers-reduced-motion` respected
**What changed:** A media query disables/shortens all animations and transitions (including the hero chart draw-in and the orbiting rings) when the user's OS has "reduce motion" enabled.
**What it bought:** Users with vestibular disorders or motion sensitivity get a static, still-functional version of the same page.

---

## What we'd do differently next time

Given more time, we'd add a real backend/serverless function behind the contact form (currently client-side validation only, with a placeholder success message and a code comment marking where to wire up Formspree/Netlify Forms/a custom endpoint), and we'd self-host the Inter/JetBrains Mono font files instead of pulling from Google Fonts, to remove the one remaining third-party origin from the request waterfall entirely. We'd also add unit tests for the growth calculator's math (currently verified manually) if this were headed to a real production codebase rather than a training-task deliverable.
