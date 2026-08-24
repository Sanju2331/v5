## Goal

Restructure the 4 existing routes (Home, Orchards→Cloud Farming, Showcase→Projects, Contact) into a clean, minimalist layout inspired by the reference screenshot (light background, dark green accents, gold CTAs, generous whitespace, card-based sections, sticky nav with a rounded pill "active" tab). Content comes strictly from the brochure — no invented stats, names, dates, or testimonials text. Where the sitemap you listed goes beyond what the brochure covers (Careers, Insights articles, Timeline dates, Commission %), sections render with short neutral copy so structure is complete without fabricating data.

## Content mapping (sitemap → 4 pages)

**Home (`/`)**
- Hero Banner (full-bleed image, tagline from brochure: "The healthiest soil is the greatest wealth…")
- About V5 Prime (short intro from brochure)
- Our Philosophy — 5 Vs (Vision, Value, Verification, Velocity, Victory) as icon cards
- Why V5 Prime (research-based, on-ground verification, trust)
- Featured Projects (Cloud Farming card → link to Projects; "Upcoming" placeholder card)
- Our Process (Visit → Inspect → Plan → Deliver — from brochure page 16)
- Founder / Team teaser (photo grid using Indian portrait images from `/mnt/user-uploads/`, names left as placeholders you'll update — no fake bios)
- Latest Insights (3 neutral placeholder cards: "Company Updates", "Agriculture", "Food Security" — no fake article text)
- FAQs (accordion; questions from brochure themes — water, monitoring, buy-back, food credits)
- Contact CTA banner
- Footer with legal / careers / channel-partner links

**About Us (folded into Home + Contact)**  
Story, Vision, Mission, Core Values, Timeline live as sections on Home under About V5 Prime + Philosophy. Timeline uses only the brochure milestones (Current: ~250 acres · Vision: 2000+ acres · Planned: 18 TPD CBG · 16-acre renewable zone) — no fabricated years.

**Cloud Farming (`/orchards`)**
Keep current deep brochure content; restyle to match reference:
- Hero split (dark text left, image right)
- What is Cloud Farming / Why / Food Security
- Project Overview · Ecosystem · Infrastructure · Water Management · Natural Farming · Food Processing Vision · CBG · Location Highlights
- Gallery grid, FAQs, Enquiry form

**Projects (`/showcase`)**
- Hero Projects (Cloud Farming as flagship)
- Residential / Commercial / Open Plots / Upcoming — each as a card with short neutral copy ("Details coming soon") since the brochure doesn't specify units, prices, or locations
- Gallery (photos / videos / drone tabs — already exists)

**Contact (`/contact`)**
- Address (Madhapur, Hyderabad — from brochure page 14), phone/email/WhatsApp, Google Maps embed, contact form
- Channel Partners + Careers as anchor sections with a short intro + form link (no fake commission % or job listings)
- Legal (Privacy / Terms / Refund) as expandable long-form placeholders — 1 paragraph each of neutral standard language, clearly marked "Draft — please review with legal counsel"

## Visual direction (reference image)

- Light cream `#faf8f5` page background, dark forest `#0f2a1e` accent bands, gold `#c9a84c` CTAs — reuse existing tokens.
- Top nav: pill-style active tab, brand mark left, contact-pill right (already close — refine spacing).
- Section pattern: eyebrow label · large serif headline · body · card grid.
- Rounded-3xl imagery, subtle shadow, generous vertical padding (`py-24`).
- Testimonials strip on Home with 3 Indian portrait images from your uploads (I'll pick from the jpgs in `/mnt/user-uploads/`); quote text left blank / "Add testimonial" so nothing is fabricated.

## Technical notes

- Edit only route files + `SiteNav`/`SiteFooter`; no new routes, no backend, no schema.
- All new copy pulled verbatim or paraphrased from the parsed brochure; no invented figures.
- Icons from existing `lucide-react` imports; no new packages.
- Uploaded portrait jpgs registered via `lovable-assets create` and imported as pointer JSONs.
- After the rewrite, run `tsgo` to catch typing regressions.

## What will NOT be added (guardrails against fake content)

- No invented founder/team names, titles, or bios.
- No invented testimonials text, ratings, or client counts.
- No invented career openings, commission percentages, timeline years, or blog articles.
- No invented pricing, unit counts, or locations for Residential/Commercial/Open Plots.

Sections needing that data will render with a short neutral line ("Details coming soon — share your inputs and we'll populate this section") so you can fill them in later without the page looking broken.

## Scope of this pass

One turn = full rewrite of all 4 route files + minor `SiteNav`/`SiteFooter` polish. Expect ~1500 lines changed. I'll ship in a single batch, then run typecheck.
