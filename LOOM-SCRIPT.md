# Loom Walkthrough Script (~3 minutes)

Use this as a loose script, not a word-for-word read — talk naturally, but hit every beat below so you cover both required points: **3 details you're proud of** and **1 thing you'd do differently**.

---

### 0:00–0:20 — Open on the live site
> "This is NorthPeak Digital — a one-page agency site I built for the Digital Heroes web dev task, hand-coded in HTML, CSS, and vanilla JavaScript, no page builder, no framework. I took it a good bit further than the base brief to make it feel like a real product. Let me walk through three details I'm proud of, show you the Lighthouse numbers, and tell you the one thing I'd change."

*(Scroll slowly through the hero so the peak-chart line-draw animation plays. Move your mouse around the hero so the spotlight and card tilt are visible on screen before you start talking over it.)*

---

### 0:20–1:10 — Proud detail #1: an interaction layer, not just a static page
> "First — this isn't just a page you scroll through, it responds to you. Watch the hero card tilt as I move the mouse — that's a live 3D transform tracking the cursor, plus a soft spotlight behind it. The buttons here are 'magnetic' — they nudge toward the cursor on hover."

*(Move mouse near a CTA button to show the magnetic pull. Then click the dark mode toggle in the nav.)*

> "There's also a dark mode toggle that remembers your choice next time you visit, a scroll progress bar at the very top, and the nav link for whatever section you're looking at highlights itself automatically as you scroll."

*(Scroll down slowly to show the active nav link changing and the progress bar filling.)*

---

### 1:10–1:50 — Proud detail #2: a calculator that actually calculates something
> "Second, and this is the one I'm most proud of — I didn't want the extra interactivity to just be decoration, so I built a real growth calculator."

*(Scroll to the Calculator section and drag the sliders on camera.)*

> "Drag the visitors slider, the conversion rate, the deal value — the projected revenue number updates live, and the math is real: it's calculating current conversions, applying the assumed uplift percentage, and multiplying out the extra revenue. It ties straight into the agency's 'growth engineering' positioning instead of being a generic gimmick."

*(Scroll to Pricing and click the one-time/retainer toggle, then to Results and click through the testimonial carousel arrows/dots.)*

> "Same philosophy on the pricing toggle — flipping between one-time project pricing and a monthly retainer — and the testimonials are now a proper carousel with arrows, dots, autoplay, and swipe support on mobile, instead of a static grid."

---

### 1:50–2:30 — Proud detail #3: accessibility was treated as a real deliverable, even after adding all this
> "Third — all of that extra interactivity could easily have broken accessibility, so I re-ran Lighthouse after adding it, not just once at the start."

*(Switch to the `lighthouse-reports/lighthouse-report.html` tab.)*

> "Accessibility is 100, Performance is in the mid-to-high 90s — it does fluctuate a little run to run on my machine, but stays comfortably above 90 every time. Adding the new carousel dots and pricing badge actually broke two real things — a contrast failure and a touch target that was too small — and I caught and fixed both rather than shipping it broken."

*(Back on the live site — tab through the contact form and submit a valid message to trigger the confetti.)*

> "And everything still works with a keyboard alone — form, accordion, carousel, the toggle switches — nothing here depends on a mouse. Oh, and submitting the form successfully gets you a little confetti moment, just for fun."

---

### 2:30–2:50 — One thing I'd do differently
> "If I were taking this further, the contact form right now is front-end only — it validates properly and even celebrates on success, but it doesn't actually send anywhere yet. Next step would be wiring it to a real endpoint, something like Netlify Forms or a small serverless function. I left a comment in `main.js` marking exactly where that fetch call would go."

---

### 2:50–3:00 — Close
> "So — hand-built, fully responsive, genuinely interactive, Lighthouse-verified at 95 performance and 100 accessibility, and all documented in the repo. Thanks for watching."

---

**Recording checklist before you hit record:**
- [ ] Site running locally or on its deployed URL
- [ ] `lighthouse-reports/lighthouse-report.html` open in a second tab
- [ ] Browser zoomed so both mobile-width (dev tools) and full-width views are easy to switch between
- [ ] Dev tools device toolbar ready to show 360px/768px quickly if you want to demonstrate responsiveness live instead of just showing screenshots
- [ ] Mouse movements planned out in advance for the hero tilt/spotlight and magnetic buttons — these only read well on camera if you move deliberately, not too fast
- [ ] Sound on if you want the confetti moment to land — there's no audio cue, but a quick reaction shot works well on camera
