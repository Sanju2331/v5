## Goal

Stop guessing. Rebuild content strictly from the uploaded V5 Prime brochure. The **home page becomes a pure brochure page** (black + gold, real-estate/plots message only). All existing farming/orchard/CBG/gallery/investor stats content that currently lives on the home page moves to the **Projects & Gallery** page, which gets a green + earth theme. **Orchards & CBG** and **About** get their own distinct color themes so the four pages feel like different sections of the same brand.

## Brochure content (source of truth for home)

Taken verbatim/near-verbatim from the uploaded image:

- Wordmark: **V5 PRIME — Vision to Victory**
- Hero tagline: "We don't just sell plots. **We create winning futures.**"
- Section title: **Why choose V5 Prime?** — "5 commitments. 1 promise. Your trust, our responsibility."
- Trust badge: **Your Trust, Our Promise ★★★★★**
- The 5 commitments (each with 3 bullets, exact copy from brochure):
  1. **Vision** — We see the future, so you can own it today.
     - We identify high-potential locations with future growth.
     - In-depth market research and micro-market insights.
     - We show you the tomorrow, not just the today.
  2. **Value** — Right price today, great value tomorrow.
     - Prime locations at the best opportunities.
     - High appreciation potential for strong ROI.
     - Transparent pricing with no hidden costs.
  3. **Verification** — Every document. Every detail. Verified.
     - Clear titles, legal due diligence & approvals.
     - DTCP / RERA approved projects only.
     - 100% transparency, zero legal risk.
  4. **Velocity** — Quick response. Faster execution.
     - Instant response to your queries.
     - Quick site visits & smooth process.
     - Fast deal closure without compromising on quality.
  5. **Victory** — Your success is our ultimate goal.
     - You get the best investment of your life.
     - We build long-term relationships.
     - Together, we grow. Together, we win.
- "What you get with V5 Prime" strip: **Prime Locations · Legal Safety · High Appreciation · Premium Experience · Lifetime Support**
- Closing block: **Choose wisely. Invest confidently. Win big with V5 Prime.**
- Footer strapline: "Plots today. Prosperity tomorrow. **Victory forever.**"
- Contact block from brochure: phone `+91 9XXXXXXXX` (kept as placeholder because the brochure masked it), `www.v5prime.com`, `Hyderabad | Telangana`, "Let's build your legacy."

**Anything not in the brochure is removed from the home page**: no acreage stats (250+, 2000+, 9.01%, ₹25,000), no orchard/CBG/farming copy, no gallery, no investor plots, no Sashi's Agro co-brand, no drone video, no green backgrounds. All of that migrates to `/showcase` (see below).

## Page-by-page changes

### 1. `/` — Home (Black & Gold — brochure page)
- New palette scoped to this route via a wrapper class + CSS vars: pure black `#0a0a0a` bg, off-black card `#141414`, gold `#d4af37` / warm-gold gradient, off-white text. No forest green.
- Sections in this order:
  1. Hero — V5 wordmark, "Vision to Victory", "We don't just sell plots. We create winning futures." CTA "Let's build your legacy →" scrolls to contact.
  2. Why Choose V5 Prime — 5 numbered gold cards (1–5) each with icon (Target, Gem, ShieldCheck, Gauge, Trophy), title, subline and 3 bullets. Numbers rendered large in gold.
  3. "Your Trust, Our Promise" gold seal band.
  4. "What you get with V5 Prime" — 5-icon strip (MapPin, ShieldCheck, TrendingUp, Award, HeartHandshake/Users).
  5. Closing CTA band on black/gold gradient: "Choose wisely. Invest confidently. Win big with V5 Prime."
  6. Contact strip: phone (placeholder from brochure), website, Hyderabad | Telangana.
- Nav/footer render normally but the home hero uses a transparent nav with the black backdrop.
- `head()`: title "V5 Prime — Vision to Victory | Premium Plots in Hyderabad", description from brochure; og:image = a new brochure-derived cover (reuse the uploaded brochure image after saving via lovable-assets).

### 2. `/showcase` — Projects & Gallery (Green + Earth — receives current home content)
- Palette stays close to today's forest/gold but leans greener and warmer to differentiate from home. Add a subtle terracotta accent for section dividers.
- Move ALL removed home content here, in this order (rewritten to slightly different phrasing so it doesn't read as duplicated):
  - Cloud Farming intro (250+ acres today / 2000+ vision / 9.01% appreciation / ₹25,000 food credits) — reframed as "The Anantapur Project at a glance".
  - "Land cultivated. Wealth generated." belief block.
  - Managed farming benefits grid (Leaf/Droplets/Sun/Cpu/Cctv/etc.) reworded.
  - Investor plot economics, water infrastructure, phase timeline (existing content).
  - Gallery grid + lightbox (existing).
- Keep existing anchor navigation `#project` / `#gallery` / `#invest`.
- Fresh `head()` metadata; og:image = current hero-farm.

### 3. `/orchards` — Orchards & CBG (Deep Emerald + Cream theme)
- Recolor to a distinct emerald/cream/copper palette (different from `/showcase` green) so the pages feel like different chapters.
- Rewrite headings/intro copy slightly (not the technical specs) so the site doesn't look copy-pasted.
- No content added or removed — same crops (pomegranate, anjeer, orange/mosambi), same CBG specs.

### 4. `/about` — About (Ivory + Charcoal + Gold accent — light theme)
- Switch this page to a **light** background (ivory/cream) with charcoal text and gold accents — a deliberate contrast to the dark pages so About feels editorial.
- Remove the fabricated team portraits + made-up names and the "Placeholder portraits" caption. Replace with a simple leadership statement block ("Leadership details coming soon") or two generic role cards without names — no fake identities.
- Keep story, timeline, contact + map. Slightly reword intro paragraph.

## Shared changes

- `SiteNav.tsx` / `SiteFooter.tsx`: keep 4 links. Nav becomes theme-aware — reads a `data-theme` attribute set by each route wrapper (`brochure`, `farm`, `emerald`, `ivory`) and swaps its bg/text tokens accordingly. The marquee copy stops advertising acreage/appreciation numbers (those aren't in the brochure) and instead runs the 5 commitment words + "Vision to Victory · Hyderabad · DTCP/RERA approved".
- Footer: strip the "Sashi's Agro Foods" partner badge from the home render (still available on `/showcase` where the farming story lives). Update tagline to brochure line "Plots today. Prosperity tomorrow. Victory forever." Contact block uses brochure values (`+91 9XXXXXXXX` placeholder, Hyderabad | Telangana). Existing full address stays only on `/about`.
- Add per-route CSS: introduce `[data-theme='brochure']`, `[data-theme='emerald']`, `[data-theme='ivory']` scopes in `src/styles.css` that override `--background`, `--foreground`, `--gold`, `--forest*`, `--cream` for that subtree. Default (`/showcase`) stays the current tokens.
- "Invest Now →" nav CTA: repoint to `/#contact` (home contact strip) so it works from every page.

## Technical notes

- No new routes, no route removals. Only content + theming changes.
- New file for the brochure home: rewrite `src/routes/index.tsx` from scratch (small, ~5 sections). Keep `Route` export shape.
- New file `src/components/site/BrochureHero.tsx` if the hero grows past ~80 lines.
- Content that moves off home is appended into `src/routes/showcase.tsx` as a new top section before the existing `#project` block.
- Theme scoping done with a top-level `<div data-theme="…" className="min-h-screen">` wrapping each route's body, plus scoped CSS variables in `styles.css`. No Tailwind config changes.
- Brochure image is a reference only for content + palette; do NOT embed it as an app image. Any home-page hero art is either the existing `heroFarm` recolored via overlay or a new gold-on-black gradient composition (no photo required to match the brochure look).
- Fake team names in `src/routes/about.tsx` removed; portrait components deleted along with their asset imports if unused.

## Non-goals

- No new features, forms, backend, or routes.
- No changes to `/orchards` content (only recolor + minor copy tweaks).
- No changes to gallery images or crop data.
