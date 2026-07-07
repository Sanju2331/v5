import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import heroFarm from "@/assets/hero-farm.jpg";
import orchardImg from "@/assets/orchard.jpg";
import { useState, type ReactNode } from "react";
import {
  Sprout, Leaf, Droplets, Cpu, ArrowRight, Clock, TreePine, Wind, Wallet,
  Calendar, MapPin, CheckCircle2, Handshake, Award, X, Play,
  HelpCircle, Smartphone, FlaskConical, Utensils, Factory, Zap, Compass,
  Eye, ShieldCheck, TrendingUp, Camera, Gauge,
} from "lucide-react";
import { allMedia, driveImg, driveEmbedUrl, type MediaItem } from "@/lib/gallery-media";

function FlipCard({
  front, back, className = "",
}: { front: ReactNode; back: ReactNode; className?: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      className={`flip-card ${flipped ? "is-flipped" : ""} ${className}`}
      onClick={() => setFlipped((v) => !v)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFlipped((v) => !v); } }}
    >
      <div className="flip-card-inner">
        <div className="flip-card-face relative">{front}</div>
        <div className="flip-card-face flip-card-back relative">{back}</div>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/showcase")({
  head: () => ({
    meta: [
      { title: "Cloud Farming Project — V5 Prime" },
      { name: "description", content: "Everything about V5 Prime's Cloud Farming: what it is, how you invest, benefits, monitoring, water, smart tech, CBG, location and gallery." },
      { property: "og:title", content: "V5 Prime — Cloud Farming Project" },
      { property: "og:description", content: "A complete walkthrough of the 250+ acre Cloud Farming ecosystem." },
      { property: "og:image", content: driveImg("1uYeTulZkbyRLOpBtyJh5JAY1YUPwqxGD") },
    ],
  }),
  component: ShowcasePage,
});

const tags = ["All", "Aerial", "Photos", "Videos"] as const;

const quickQuestions: { q: string; href: string }[] = [
  { q: "What is Cloud Farming?", href: "#what" },
  { q: "What do I get as a member?", href: "#benefits" },
  { q: "What crops are grown?", href: "#crops" },
  { q: "Is the produce safe & tested?", href: "#science" },
  { q: "How is water secured year-round?", href: "#water" },
  { q: "How do I monitor my land?", href: "#smart" },
  { q: "How do I get started?", href: "#steps" },
  { q: "What is the CBG plant?", href: "#cbg" },
  { q: "Where is the project located?", href: "#location" },
  { q: "Who is behind the project?", href: "#partner" },
];

function ShowcasePage() {
  const [filter, setFilter] = useState<(typeof tags)[number]>("All");
  const [lightbox, setLightbox] = useState<MediaItem | null>(null);
  const visible = filter === "All" ? allMedia : allMedia.filter((i) => i.tag === filter);

  return (
    <main data-theme="verdant" className="min-h-screen bg-background text-foreground">
      <SiteNav />

      {/* Hero */}
      <section id="project" className="relative pt-32 pb-20 overflow-hidden bg-forest-deep text-cream scroll-mt-24">
        <img src={heroFarm} alt="" width={1920} height={1080}
          className="absolute inset-0 w-full h-full object-cover opacity-25" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, oklch(0.12 0.04 150 / 0.88), oklch(0.14 0.04 150 / 0.95))" }} />
        <div className="relative mx-auto max-w-7xl px-6">
          <p className="text-gold tracking-[0.4em] text-xs">THE CLOUD FARMING PROJECT</p>
          <h1 className="font-display text-5xl sm:text-6xl mt-4 max-w-3xl">
            Everything you want to know, <span className="italic text-gold">answered here.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-cream/90 leading-relaxed">
            Tap a question below to jump straight to the answer — the model, the benefits, the steps to get started and every acre in between.
          </p>

          {/* Quick questions nav */}
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {quickQuestions.map((item) => (
              <a key={item.href} href={item.href}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-gold/30 bg-white/5 backdrop-blur px-5 py-4 text-left hover:bg-gold/15 hover:border-gold transition-colors">
                <span className="flex items-center gap-3 min-w-0">
                  <HelpCircle className="w-4 h-4 text-gold shrink-0" />
                  <span className="text-sm text-cream truncate">{item.q}</span>
                </span>
                <ArrowRight className="w-4 h-4 text-gold shrink-0 group-hover:translate-x-1 transition-transform" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* What is Cloud Farming */}
      <section id="what" className="py-24 bg-background scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <img src={orchardImg} alt="Cloud Farming orchard" width={1024} height={1024} loading="lazy"
              className="rounded-3xl w-full aspect-[5/4] object-cover" style={{ boxShadow: "var(--shadow-elegant)" }} />
            <div>
              <p className="text-gold-deep tracking-[0.3em] text-xs">WHAT IS CLOUD FARMING?</p>
              <h2 className="font-display text-4xl text-foreground mt-3">
                A future-ready <span className="italic text-gold-deep">farming ecosystem.</span>
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Cloud Farming is a 250+ acre premium orchard ecosystem — built by V5 Prime with Sashi's Agro Foods — that brings together clean food, productive land, water security, sustainable ecosystems and healthy agriculture into a single connected model.
              </p>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                You own a slice of the land. Trained farm teams grow premium orchard crops on it using natural farming and integrated pest management. Smart sensors and drones keep every acre monitored, and you watch it all live from an app.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {[["250+", "Acres Today"], ["2000+", "Acres Vision"], ["3", "Premium Crops"], ["9 mo", "Water Security"]].map(([k, v]) => (
                  <div key={v} className="rounded-xl border border-border bg-card p-4">
                    <div className="font-display text-2xl text-foreground">{k}</div>
                    <div className="text-[10px] tracking-[0.18em] uppercase text-muted-foreground mt-1">{v}</div>
                  </div>
                ))}
              </div>
              <ul className="mt-6 grid sm:grid-cols-2 gap-2 text-sm text-foreground">
                {[
                  { i: Sprout, t: "Clean food, healthy soil" },
                  { i: Leaf, t: "Premium orchard crops" },
                  { i: Droplets, t: "Long-term water security" },
                  { i: Cpu, t: "Smart farming technology" },
                ].map(({ i: Icon, t }) => (
                  <li key={t} className="flex items-center gap-2"><Icon className="w-4 h-4 text-gold-deep" /> {t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Crops */}
      <section id="crops" className="py-24 bg-secondary scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold-deep tracking-[0.4em] text-xs">PREMIUM ORCHARD ECOSYSTEM</p>
          <h2 className="font-display text-4xl text-foreground mt-3 max-w-2xl">
            The crops we grow, <span className="italic text-gold-deep">and why.</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl">
            Three premium orchard crops chosen for climate fit, high market demand and long productive life — grown under sustainable, eco-friendly practices.
          </p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { t: "Pomegranate", img: "1ew9y9YLWnKE7471zYmo5YQgxf-3gkHrw",
                d: "A high-value, export-grade fruit with strong demand across India and international markets. Long productive life and premium retail pricing make it the anchor of the orchard." },
              { t: "Anjeer (Fig)", img: "1ZAoXR8jH869xOLuWYI36eiPXWa831Ov3",
                d: "A rising health-food favourite grown for premium retail, dried-fruit and processing markets. Suits the local climate and rewards long-term cultivation." },
              { t: "Mosambi (Sweet Lime)", img: "12qHFtIElFQUPIpveriGyp0NNiA3spfSM",
                d: "A steady-yielding citrus with year-round juice demand and reliable market pricing — an ideal counterbalance to seasonal fruits." },
            ].map((p) => (
              <div key={p.t} className="rounded-2xl border border-border bg-card overflow-hidden flex flex-col">
                <img src={driveImg(p.img)} alt={p.t} loading="lazy" referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover" />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2"><Leaf className="w-5 h-5 text-gold-deep" /><h3 className="font-display text-xl text-foreground">{p.t}</h3></div>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{p.d}</p>
                </div>
              </div>
            ))}
          </div>
          <ul className="mt-10 flex flex-wrap gap-2">
            {["Premium Quality Fruits", "Sustainable Farming", "Healthy Food Production", "Long-Term Sustainability", "Eco-Friendly Practices"].map((t) => (
              <li key={t} className="text-[10px] tracking-[0.2em] uppercase border border-gold/30 rounded-full px-3 py-1 text-gold-deep bg-card">{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Water */}
      <section id="water" className="py-24 bg-background scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-gold-deep tracking-[0.4em] text-xs">WATER INFRASTRUCTURE</p>
              <h2 className="font-display text-4xl text-foreground mt-3">
                Water is the foundation <span className="italic text-gold-deep">of agriculture.</span>
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Drought risk is the single biggest threat to farm returns — so we engineered water security first. A canal supply, an underground pipeline, two storage ponds, a natural well and precision drip lines feed the farm from four independent sources.
              </p>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                The result: reliable irrigation for approximately nine months of the year, healthier crops, higher yields and up to 40% less water waste versus conventional flood irrigation.
              </p>
            </div>
            <img src={driveImg("1oU0q2T8aIWvgG5AegX4Ez-h5Iz7MkTIL")} alt="Storage pond and pipeline"
              loading="lazy" referrerPolicy="no-referrer"
              className="rounded-3xl w-full aspect-[4/3] object-cover" style={{ boxShadow: "var(--shadow-elegant)" }} />
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { t: "4 KM Underground Pipeline", d: "Buried supply lines feeding every zone of the project.",
                back: "Corrosion-resistant HDPE mains run beneath internal roads, protected from evaporation and damage. Every block has an isolation valve so maintenance never stops the whole farm." },
              { t: "NSP Canal Water Supply", d: "Direct linkage to the Nagarjuna Sagar canal system.",
                back: "Priority allocation from the NSP canal — one of South India's largest irrigation networks — gives the project a reliable seasonal recharge source that most farms don't have." },
              { t: "2 Large Storage Ponds", d: "On-site reservoirs for buffer supply through dry weeks.",
                back: "Engineered clay-lined ponds hold multi-week irrigation reserves, moderate micro-climate around orchards, and feed drip lines by gravity — reducing pump energy use." },
              { t: "Natural Water Source Well", d: "Independent groundwater backup for resilience.",
                back: "A tested natural well acts as a third-tier fail-safe. Even if canal supply is delayed and ponds are drawn down, crops keep receiving water without stress." },
              { t: "Advanced Drip Irrigation", d: "Precision drip network — up to 40% less water used.",
                back: "Emitters deliver measured water at the root zone. Combined with mulching, this reduces evaporation, prevents weed competition and gives every tree the same fair share." },
              { t: "~9 Months Water Availability", d: "Reliable irrigation window across the crop calendar.",
                back: "Four redundant sources feeding one drip grid means nine dependable months of irrigation — enough to carry orchards through flowering, fruit-set and harvest without monsoon dependence." },
            ].map((p) => (
              <FlipCard key={p.t} className="rounded-2xl h-56"
                front={
                  <div className="w-full h-full rounded-2xl border border-border bg-card p-6">
                    <Droplets className="w-6 h-6 text-gold-deep" />
                    <h3 className="font-display text-lg text-foreground mt-3">{p.t}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.d}</p>
                    <span className="absolute bottom-4 right-5 text-[10px] tracking-[0.2em] uppercase text-gold-deep">Hover ↻</span>
                  </div>
                }
                back={
                  <div className="w-full h-full rounded-2xl border border-gold/40 p-6 text-cream" style={{ background: "var(--gradient-gold)" }}>
                    <h3 className="font-display text-lg text-forest-deep">{p.t}</h3>
                    <p className="mt-2 text-sm text-forest-deep/90 leading-relaxed">{p.back}</p>
                  </div>
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Smart agriculture / How you monitor */}
      <section id="smart" className="py-24 bg-forest text-cream scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold tracking-[0.4em] text-xs">SMART AGRICULTURE ECOSYSTEM</p>
          <h2 className="font-display text-4xl mt-3 max-w-2xl">
            How you monitor <span className="italic text-gold">your land, live.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-cream/85">
            Technology-powered farming with data-driven growth. Your farm stays connected to you — through drones, sensors and a dedicated app.
          </p>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { i: Camera, t: "Drone Monitoring", d: "Real-time aerial crop analysis over every zone.",
                back: "Scheduled drone passes capture NDVI, canopy health and irrigation coverage. Stress zones are flagged early — before yield is affected — so agronomists can intervene precisely." },
              { i: Droplets, t: "Smart Irrigation", d: "Water-efficient, sensor-optimised drip control.",
                back: "Soil-moisture sensors trigger drip cycles automatically, delivering water only when the root zone needs it. Reduces waste, prevents overwatering and protects tree health." },
              { i: Sprout, t: "Soil Health Monitoring", d: "Continuous nutrient and moisture analysis.",
                back: "In-field probes track NPK levels, pH and moisture across depths. Data feeds the natural-farming input plan so every acre gets what it actually needs, not a generic dose." },
              { i: Eye, t: "24/7 CCTV Surveillance", d: "Round-the-clock farm security cameras.",
                back: "IP cameras cover entries, water infrastructure and orchard blocks. Owners can view live feeds from the app — the same peace-of-mind you get at home, extended to your land." },
              { i: Gauge, t: "Weather Station", d: "Live micro-climate updates from the field.",
                back: "On-site sensors log rainfall, temperature, humidity and wind. Forecast alerts drive irrigation, spraying and harvest decisions — protecting crop quality against weather swings." },
              { i: Zap, t: "Solar Power Systems", d: "Clean energy for smart farming operations.",
                back: "Solar arrays power pumps, sensors, CCTV and control systems. Cuts operating cost, insulates the farm from grid outages and keeps the ecosystem genuinely sustainable." },
            ].map(({ i: Icon, t, d, back }) => (
              <FlipCard key={t} className="rounded-2xl h-56"
                front={
                  <div className="w-full h-full rounded-2xl border border-gold/25 bg-white/5 p-6">
                    <Icon className="w-6 h-6 text-gold" />
                    <h3 className="font-display text-lg mt-3 text-cream">{t}</h3>
                    <p className="mt-2 text-sm text-cream/80 leading-relaxed">{d}</p>
                    <span className="absolute bottom-4 right-5 text-[10px] tracking-[0.2em] uppercase text-gold">Hover ↻</span>
                  </div>
                }
                back={
                  <div className="w-full h-full rounded-2xl border border-gold/50 p-6" style={{ background: "var(--gradient-gold)" }}>
                    <h3 className="font-display text-lg text-forest-deep">{t}</h3>
                    <p className="mt-2 text-sm text-forest-deep/90 leading-relaxed">{back}</p>
                  </div>
                }
              />
            ))}
          </div>

          {/* Investor dashboard preview */}
          <div className="mt-12 grid lg:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-gold/30 bg-white/5 p-7">
              <div className="flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-gold">
                <Smartphone className="w-4 h-4" /> Investor Dashboard
              </div>
              <h3 className="font-display text-2xl mt-3">Real-time farm overview</h3>
              <dl className="mt-5 space-y-3 text-sm">
                {[
                  ["Farm Health Score", "92% · Excellent"],
                  ["Crop Progress", "78% · On Track"],
                  ["Irrigation Status", "Active · Running"],
                  ["Profit Projection (Yr)", "₹24,75,000 ▲ 18.6%"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-gold/15 pb-2 last:border-0">
                    <dt className="text-cream/70 uppercase tracking-[0.15em] text-xs">{k}</dt>
                    <dd className="text-cream text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-3xl border border-gold/30 bg-white/5 p-7">
              <div className="flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-gold">
                <TrendingUp className="w-4 h-4" /> My Farm
              </div>
              <h3 className="font-display text-2xl mt-3">Your plot, tracked live</h3>
              <dl className="mt-5 space-y-3 text-sm">
                {[
                  ["Total Investment Value", "₹10,00,000"],
                  ["Current Value", "₹12,45,600 · ▲ 24.5%"],
                  ["Season Progress", "75% Completed"],
                  ["Next Harvest", "45 Days Left"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-gold/15 pb-2 last:border-0">
                    <dt className="text-cream/70 uppercase tracking-[0.15em] text-xs">{k}</dt>
                    <dd className="text-cream text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <p className="mt-6 text-xs italic text-cream/60">Illustrative values shown for reference.</p>
        </div>
      </section>

      {/* Cloud Farming Model */}
      <section id="model" className="py-24 bg-background scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold-deep tracking-[0.4em] text-xs">THE CLOUD FARMING MODEL</p>
          <h2 className="font-display text-4xl text-foreground mt-3 max-w-2xl">
            Balanced farming. <span className="italic text-gold-deep">Sustainable future.</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl">
            Two disciplines working together — Natural Farming for soil vitality, and Integrated Pest Management for scientific crop protection.
          </p>
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {[
              {
                t: "Natural Farming",
                practices: ["Composting", "Green Inputs", "Bio Fertilizers", "Beneficial Microorganisms", "Organic Soil Amendments"],
                benefits: ["Soil restoration", "Improved fertility", "Better water retention", "Strong root development"],
              },
              {
                t: "Integrated Pest Management",
                practices: ["Field Monitoring", "Pest Identification", "Crop Health Assessment", "Eco-Friendly Protection", "Selective Crop Protection"],
                benefits: ["Safer food production", "Improved crop quality", "Lower input costs", "Reduced chemical residue"],
              },
            ].map((b) => (
              <div key={b.t} className="rounded-2xl border border-border bg-card p-7">
                <h3 className="font-display text-2xl text-foreground">{b.t}</h3>
                <p className="mt-5 text-[11px] tracking-[0.2em] uppercase text-gold-deep">Practices</p>
                <ul className="mt-2 space-y-1 text-sm text-foreground">
                  {b.practices.map((p) => <li key={p} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-gold-deep mt-0.5 shrink-0" />{p}</li>)}
                </ul>
                <p className="mt-5 text-[11px] tracking-[0.2em] uppercase text-gold-deep">Benefits</p>
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                  {b.benefits.map((p) => <li key={p} className="flex items-start gap-2"><ArrowRight className="w-4 h-4 text-gold-deep mt-0.5 shrink-0" />{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-gold/30 bg-secondary p-6 text-center">
            <p className="font-display text-lg text-foreground">
              Healthy Soil + Balanced Nutrition + Scientific Pest Management + Reduced Chemical Load
            </p>
            <p className="mt-2 text-sm text-gold-deep tracking-[0.2em] uppercase">= Higher Yield · Better Quality · Better Profitability</p>
          </div>
        </div>
      </section>

      {/* Science / Lab verification */}
      <section id="science" className="py-24 bg-secondary scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold-deep tracking-[0.4em] text-xs">SCIENCE-BACKED · TESTED · TRUSTED</p>
          <h2 className="font-display text-4xl text-foreground mt-3 max-w-2xl">
            Laboratory verification <span className="italic text-gold-deep">on every harvest.</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl">
            Four advanced scientific tests confirm safety, purity and nutritional quality before produce leaves the farm.
          </p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { t: "NMR Testing", d: "Nutritional profiling & composition analysis.",
                back: "Nuclear Magnetic Resonance verifies the true nutritional signature of every harvest — the vitamins, minerals and compounds actually present, not what the label claims." },
              { t: "GC Analysis", d: "Pesticide and residue detection.",
                back: "Gas Chromatography screens for banned and restricted agrochemical residues down to parts-per-billion — confirming the natural-farming discipline on paper, harvest after harvest." },
              { t: "Mass Spectrometry", d: "Molecular-level contaminant screening.",
                back: "Detects heavy metals, industrial contaminants and adulterants that visual grading can never catch. Only produce passing MS makes it to member food-credit deliveries." },
              { t: "Microbial Testing", d: "Verification against harmful microorganisms.",
                back: "Standard microbial panels (E. coli, Salmonella, mould counts) protect against post-harvest contamination — the same level of scrutiny applied to certified organic exports." },
            ].map((p) => (
              <FlipCard key={p.t} className="rounded-2xl h-60"
                front={
                  <div className="w-full h-full rounded-2xl border border-border bg-card p-6">
                    <FlaskConical className="w-6 h-6 text-gold-deep" />
                    <h3 className="font-display text-lg text-foreground mt-3">{p.t}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.d}</p>
                    <span className="absolute bottom-4 right-5 text-[10px] tracking-[0.2em] uppercase text-gold-deep">Hover ↻</span>
                  </div>
                }
                back={
                  <div className="w-full h-full rounded-2xl border border-gold/50 p-6" style={{ background: "var(--gradient-gold)" }}>
                    <h3 className="font-display text-lg text-forest-deep">{p.t}</h3>
                    <p className="mt-2 text-sm text-forest-deep/90 leading-relaxed">{p.back}</p>
                  </div>
                }
              />
            ))}
          </div>
          <p className="mt-8 text-sm text-foreground italic">Science ensures safety · Process ensures purity · Certification ensures trust.</p>
        </div>
      </section>

      {/* Steps — how to get started */}
      <section id="steps" className="py-24 bg-background scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold-deep tracking-[0.4em] text-xs">HOW TO GET STARTED</p>
          <h2 className="font-display text-4xl text-foreground mt-3 max-w-2xl">
            From enquiry to <span className="italic text-gold-deep">your own orchard.</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl">
            A simple, transparent journey — no farming experience required. Our team handles operations end to end.
          </p>
          <ol className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { n: "01", t: "Enquire & Consult", d: "Reach out, receive the project brief and speak with our advisory team about the right plot size." },
              { n: "02", t: "Site Visit", d: "Visit the farm in person — see the water infrastructure, orchards and smart farming operations live." },
              { n: "03", t: "Choose Your Plot", d: "Pick from ¼ acre upwards. Full legal clarity with clear title, registration and documentation." },
              { n: "04", t: "Book & Register", d: "Confirm your plot with a booking amount and complete registration in your name." },
              { n: "05", t: "Farming Begins", d: "Trained farm teams handle plantation, irrigation, IPM and harvest — you monitor everything via the app." },
              { n: "06", t: "Earn & Enjoy", d: "From year two — crop profit share, land appreciation, ₹25,000 food credits and 5-year buy-back option." },
            ].map((s) => (
              <li key={s.n} className="rounded-2xl border border-border bg-card p-7">
                <div className="font-display text-3xl text-gold-deep">{s.n}</div>
                <h3 className="font-display text-xl text-foreground mt-3">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-foreground-deep"
              style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}>
              Book a site visit <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="#benefits" className="inline-flex items-center rounded-full px-6 py-3 text-sm font-semibold border border-border text-foreground hover:bg-secondary transition-colors">
              See the benefits
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-24 bg-forest-deep text-cream scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold tracking-[0.4em] text-xs">KEY BENEFITS</p>
          <h2 className="font-display text-4xl mt-3 max-w-2xl">
            What you get <span className="italic text-gold">as a member.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-cream/85">
            Cloud Farming isn't a single-line return — it's a bundle of income, savings, security and lifestyle benefits. Here's exactly what each one means for you.
          </p>

          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {[
              { i: TrendingUp, k: "30%", v: "Crop Profit Share, every year",
                img: "1Bazmavj74CBmUrPzr6fTXdCJOPZg2rlH",
                d: "You earn a share of the actual profit from produce grown on your plot. As orchards mature, yields grow — and so does your annual income. No farming skill needed; the operations team runs everything.",
                points: ["Transparent harvest-by-harvest accounting", "Grows with the orchard's productive life", "Payouts credited annually"] },
              { i: Wallet, k: "9.01%", v: "Land Appreciation, every year",
                img: "1t6G6YKUvmkaobUYBpibzbxA6rpHR8uX_",
                d: "The land is legally in your name, in a strategic agricultural corridor with highway and ORR connectivity. As infrastructure and cultivation mature, land value compounds — targeting ~9% annual appreciation.",
                points: ["Registered title in your name", "5 KM from Amaravathi–Anantapur highway", "Long-term wealth creation asset"] },
              { i: Utensils, k: "₹25,000", v: "Food Credits, every year",
                img: "17r3N67eyxAhXouhHiNGD_Ehesq6EWYXS",
                d: "Every member receives ₹25,000 in food credits annually — spendable on lab-certified Cloud Farming produce delivered to your family. Real, chemical-light food from your own farm ecosystem.",
                points: ["Fruits, vegetables, grains & pulses", "Cold-pressed oils, traditional foods, dairy", "Lab-verified (NMR, GC, MS, microbial)"] },
              { i: ShieldCheck, k: "5-year", v: "Buy-Back Option",
                img: "1EysMjmmigCmWkFNnmRg1KcWvjik24old",
                d: "Change your mind after five years? You have the option to exit through a structured buy-back — a safety net that de-risks the long-term commitment while keeping upside intact.",
                points: ["Structured exit at year 5", "Optional — hold longer if you prefer", "Peace of mind for first-time land buyers"] },
              { i: Droplets, k: "9 mo", v: "Water Security, guaranteed",
                img: "1hZyNVlOqWg_Om7_qBFmZqsi1AA-3W_vD",
                d: "Four independent water sources — NSP canal, 4 KM underground pipeline, two storage ponds and a natural well — feed a precision drip network. Your crops don't depend on the monsoon.",
                points: ["Redundant supply, no single point of failure", "Advanced drip = up to 40% water saved", "Consistent yield across seasons"] },
              { i: Smartphone, k: "24/7", v: "Smart App + CCTV Access",
                img: "1B0yjX4EDeBiLEn7SJ6iBrUoKmayD6zF2",
                d: "A dedicated app + investor dashboard shows farm health, crop progress, irrigation status, upcoming harvests and profit projections — live. CCTV feeds let you see your land any time.",
                points: ["Farm health, yield & profit projections", "Live CCTV surveillance access", "Harvest tracking & activity logs"] },
              { i: Sprout, k: "100%", v: "Managed Farming, end-to-end",
                img: "1xicG1ep7iNecck0ZMqp73dLzk4OyFrbU",
                d: "Trained agronomists and farm workers handle everything — plantation, natural farming inputs, integrated pest management, harvest and post-harvest — under our partner Sashi's Agro Foods.",
                points: ["No day-to-day involvement needed", "Decades of orchard expertise on-ground", "Sustainable, chemical-light practices"] },
              { i: Award, k: "Lab", v: "Certified Produce, tested every harvest",
                img: "1NZizG-4XC0WoVLHWEO4mGD3xHNkoMVNs",
                d: "Every harvest passes four scientific tests — NMR nutritional profiling, GC pesticide detection, mass spectrometry and microbial screening — so what reaches your family is verifiably safe.",
                points: ["Four independent laboratory tests", "Traceable from farm to plate", "Food you can trust for children"] },
            ].map(({ i: Icon, k, v, img, d, points }) => (
              <article key={v} className="rounded-3xl border border-gold/25 bg-white/5 overflow-hidden flex flex-col sm:flex-row">
                <img src={driveImg(img)} alt={v} loading="lazy" referrerPolicy="no-referrer"
                  className="w-full sm:w-44 h-48 sm:h-auto object-cover shrink-0" />
                <div className="p-6 flex-1 min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="grid place-items-center w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 shrink-0">
                      <Icon className="w-5 h-5 text-gold" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-2xl text-gold leading-none">{k}</div>
                      <div className="text-[11px] tracking-[0.2em] uppercase text-cream/85 mt-1">{v}</div>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-cream/90 leading-relaxed">{d}</p>
                  <ul className="mt-4 space-y-1.5">
                    {points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs text-cream/80">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold mt-0.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-xs text-cream/60 italic">Benefits applicable from 2nd year onwards. Figures indicative — actuals depend on plot, crop and market conditions.</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-foreground-deep"
              style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}>
              Talk to our team <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="#steps" className="inline-flex items-center rounded-full px-6 py-3 text-sm font-semibold border border-gold/40 text-cream hover:bg-gold/10 transition-colors">
              See how to get started
            </a>
          </div>
        </div>
      </section>

      {/* Value addition / processing */}
      <section id="processing" className="py-24 bg-background scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold-deep tracking-[0.4em] text-xs">FROM FARM TO VALUE CREATION</p>
          <h2 className="font-display text-4xl text-foreground mt-3 max-w-2xl">
            Integrated processing <span className="italic text-gold-deep">infrastructure.</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl">
            Harvest is only step one. On-site infrastructure adds value — from cold storage and food-grade processing to advanced blackgram cleaning and peeling systems.
          </p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { i: Factory, t: "Food Processing Units", d: "Hygienic, food-grade processing facilities.",
                back: "On-farm processing means fruit is sorted, washed and packed within hours of harvest — locking in freshness, minimising handling losses and unlocking premium retail pricing." },
              { i: Sprout, t: "Agricultural Machinery", d: "Modern equipment for scalable operations.",
                back: "Row-suitable tractors, mulchers, sprayers and pruning tools — matched to orchard spacing — keep labour productive and cost per acre predictable as the project scales." },
              { i: Wind, t: "Cold Storage Systems", d: "Preserving freshness from harvest to shelf.",
                back: "Temperature-controlled storage smooths out peak-harvest bottlenecks. Growers can hold produce for the right market window instead of distress-selling at glut-price." },
              { i: Award, t: "Value Addition", d: "Cleaning, peeling and packaging infrastructure.",
                back: "Advanced blackgram cleaning and peeling systems, plus branded packaging, move produce up the value chain — capturing margin that usually goes to middlemen." },
            ].map(({ i: Icon, t, d, back }) => (
              <FlipCard key={t} className="rounded-2xl h-60"
                front={
                  <div className="w-full h-full rounded-2xl border border-border bg-card p-6">
                    <Icon className="w-6 h-6 text-gold-deep" />
                    <h3 className="font-display text-lg text-foreground mt-3">{t}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
                    <span className="absolute bottom-4 right-5 text-[10px] tracking-[0.2em] uppercase text-gold-deep">Hover ↻</span>
                  </div>
                }
                back={
                  <div className="w-full h-full rounded-2xl border border-gold/50 p-6" style={{ background: "var(--gradient-gold)" }}>
                    <h3 className="font-display text-lg text-forest-deep">{t}</h3>
                    <p className="mt-2 text-sm text-forest-deep/90 leading-relaxed">{back}</p>
                  </div>
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* CBG / Renewable */}
      <section id="cbg" className="py-24 bg-secondary scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold-deep tracking-[0.4em] text-xs">RENEWABLE AGRICULTURE & ENERGY</p>
          <h2 className="font-display text-4xl text-foreground mt-3 max-w-2xl">
            Where farming creates food, <span className="italic text-gold-deep">energy & long-term value.</span>
          </h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-border bg-card p-7">
              <div className="flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-gold-deep">
                <Clock className="w-3.5 h-3.5" /> Proposed CBG Development
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <div>
                  <div className="font-display text-3xl text-foreground">16</div>
                  <div className="text-[10px] tracking-[0.18em] uppercase text-muted-foreground mt-1">Acres · Renewable Zone</div>
                </div>
                <div>
                  <div className="font-display text-3xl text-foreground">18 TPD</div>
                  <div className="text-[10px] tracking-[0.18em] uppercase text-muted-foreground mt-1">Planned CBG Capacity</div>
                </div>
              </div>
              <p className="mt-5 text-sm text-muted-foreground leading-relaxed">
                A Compressed Bio-Gas plant that converts agricultural and farm waste into clean fuel and bio-fertilizer — closing the loop back into Cloud Farming's soil health cycle.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-7">
              <p className="text-[11px] tracking-[0.25em] uppercase text-gold-deep">Investment Strength</p>
              <ul className="mt-4 space-y-2 text-sm text-foreground">
                {[
                  "Renewable agriculture + energy integration",
                  "Proven global technology ecosystem",
                  "Circular farming economy",
                  "Long-term infrastructure development",
                  "Sustainable value creation",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-gold-deep mt-0.5 shrink-0" />{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className="py-24 bg-background scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold-deep tracking-[0.4em] text-xs">LOCATION HIGHLIGHTS</p>
          <h2 className="font-display text-4xl text-foreground mt-3 max-w-2xl">
            Smart location. <span className="italic text-gold-deep">Smart investment.</span>
          </h2>
          <div className="mt-12 grid lg:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-border bg-card p-7">
              <Compass className="w-6 h-6 text-gold-deep" />
              <h3 className="font-display text-2xl text-foreground mt-3">Key distances & advantages</h3>
              <ul className="mt-5 space-y-3 text-sm text-foreground">
                {[
                  "On the Amaravathi–Anantapur 4-Lane Highway corridor",
                  "Only 5 KM from project to highway",
                  "Proposed direct internal road — 2.6 KM to highway",
                  "~36 KM from the proposed Outer Ring Road (ORR)",
                  "Strategically located in an emerging agricultural growth corridor",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2"><MapPin className="w-4 h-4 text-gold-deep mt-0.5 shrink-0" />{t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-7">
              <p className="text-[11px] tracking-[0.25em] uppercase text-gold-deep">Why this corridor</p>
              <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-foreground">
                {["Strategic Location", "Highway Connectivity", "Infrastructure Growth", "Future Development", "Agricultural Corridor", "Long-Term Appreciation"].map((t) => (
                  <li key={t} className="rounded-xl border border-border bg-secondary px-3 py-2">{t}</li>
                ))}
              </ul>
              <div className="mt-6 text-sm text-muted-foreground">
                <p>V5 Prime Projects Pvt Ltd</p>
                <p>Flat G-3, Plot 17 & 18, Vishnu Avenue, Kritika Layout,</p>
                <p>Jaihind Enclave, Madhapur, Hyderabad – 500081</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner profile */}
      <section id="partner" className="py-24 bg-secondary scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-1">
              <p className="text-gold-deep tracking-[0.4em] text-xs">PARTNER PROFILE</p>
              <h2 className="font-display text-4xl text-foreground mt-3">
                Sashi's <span className="italic text-gold-deep">Agro Foods.</span>
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our on-ground execution partner — decades of practical agricultural expertise, trained farm teams and a deep network across premium orchard crops.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-card px-4 py-2 text-sm">
                <Handshake className="w-4 h-4 text-gold-deep" />
                <span>Strategic execution partner</span>
              </div>
            </div>
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
              {[
                { i: Sprout, t: "Farming Operations", d: "End-to-end cultivation — soil prep, planting, irrigation, IPM and harvest." },
                { i: Award, t: "Quality Standards", d: "Lab-verified residue-free produce with NMR, GC, MS and microbial testing." },
                { i: CheckCircle2, t: "Trained Workforce", d: "Resident agronomists, supervisors and skilled labour across the project." },
                { i: MapPin, t: "Regional Knowledge", d: "Deep familiarity with soil, climate and market conditions in the AP corridor." },
              ].map(({ i: Icon, t, d }) => (
                <div key={t} className="rounded-2xl border border-border bg-card p-6">
                  <Icon className="w-6 h-6 text-gold-deep" />
                  <h3 className="font-display text-lg text-foreground mt-3">{t}</h3>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Environmental impact */}
      <section className="py-24 bg-forest text-cream">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold tracking-[0.4em] text-xs">ENVIRONMENTAL IMPACT</p>
          <h2 className="font-display text-4xl mt-3 max-w-2xl">
            Every project gives <span className="italic text-gold">back to the planet.</span>
          </h2>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { i: TreePine, k: "12,000+", v: "Trees Planted",
                back: "Every acre planted with premium orchard crops sequesters carbon, cools the micro-climate and restores biodiversity. Twelve thousand trees is a real, measurable green cover created by Cloud Farming." },
              { i: Droplets, k: "40%", v: "Water Saved",
                back: "Precision drip irrigation combined with mulching and soil-moisture sensors uses up to 40% less water than flood irrigation — critical in a region that faces recurring drought pressure." },
              { i: Wind, k: "18 TPD", v: "Clean Fuel (planned)",
                back: "The proposed 18 tonnes-per-day CBG plant converts farm and agri-waste into compressed bio-gas and bio-fertilizer — clean fuel for local use and organic input back into the orchards." },
              { i: Wallet, k: "₹25K", v: "Food Credits / yr",
                back: "Each member family receives ₹25,000 in annual food credits — spendable on lab-verified produce, cold-pressed oils, dairy and pantry staples grown inside the Cloud Farming ecosystem." },
            ].map(({ i: Icon, k, v, back }) => (
              <FlipCard key={v} className="rounded-2xl h-52"
                front={
                  <div className="w-full h-full rounded-2xl border border-gold/25 bg-white/5 p-6">
                    <Icon className="w-7 h-7 text-gold" />
                    <div className="font-display text-3xl text-gold mt-4">{k}</div>
                    <div className="text-[11px] tracking-[0.2em] uppercase text-cream/85 mt-1">{v}</div>
                    <span className="absolute bottom-4 right-5 text-[10px] tracking-[0.2em] uppercase text-gold">Hover ↻</span>
                  </div>
                }
                back={
                  <div className="w-full h-full rounded-2xl border border-gold/50 p-6" style={{ background: "var(--gradient-gold)" }}>
                    <div className="font-display text-2xl text-forest-deep">{k}</div>
                    <div className="text-[10px] tracking-[0.2em] uppercase text-forest-deep/80 mt-1">{v}</div>
                    <p className="mt-3 text-sm text-forest-deep/90 leading-relaxed">{back}</p>
                  </div>
                }
              />
            ))}
          </div>
          <div className="mt-10 inline-flex items-center gap-2 text-xs text-cream/70">
            <Calendar className="w-4 h-4 text-gold" /> Figures combine Cloud Farming actuals with CBG planning targets.
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 bg-background scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold-deep tracking-[0.4em] text-xs">GALLERY</p>
          <h2 className="font-display text-4xl text-foreground mt-3 max-w-2xl">
            Inside our <span className="italic text-gold-deep">cloud farms.</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl">
            A live feed of every photo and video from our shared Drive — drone passes, ground-level shots, infrastructure and the team in action.
          </p>

          {/* Progress timeline */}
          <div className="mt-12 rounded-3xl border border-border bg-card p-8">
            <p className="text-gold-deep tracking-[0.4em] text-xs">PROGRESS TIMELINE</p>
            <h3 className="font-display text-3xl text-foreground mt-3">From bare land to a living orchard.</h3>
            <div className="mt-8 grid md:grid-cols-4 gap-6">
              {[
                { y: "2023", t: "Acquisition", d: "250+ acres consolidated and master-planned for premium orchards." },
                { y: "2024", t: "Water & Soil", d: "4 KM pipeline, two ponds, drip network and soil regeneration laid down." },
                { y: "2025", t: "Smart Layer", d: "Drones, sensors, CCTV and the investor dashboard go live." },
                { y: "2026", t: "Scale-Up", d: "First major harvests; expansion toward the 2000+ acre vision." },
              ].map((s) => (
                <div key={s.y} className="border-l-2 border-gold/40 pl-4">
                  <div className="font-display text-2xl text-gold-deep">{s.y}</div>
                  <div className="text-sm font-semibold text-foreground mt-1">{s.t}</div>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{s.d}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Filters */}
          <div className="mt-10 flex flex-wrap gap-2">
            {tags.map((t) => (
              <button key={t} onClick={() => setFilter(t)}
                className={`px-4 py-2 rounded-full text-xs tracking-[0.15em] uppercase font-semibold transition ${
                  filter === t ? "bg-forest text-cream" : "bg-secondary text-foreground hover:bg-forest hover:text-cream"
                }`}>
                {t}
              </button>
            ))}
          </div>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visible.map((it) => (
              <button key={(it.drive ?? "") + it.src + it.alt}
                onClick={() => setLightbox(it)}
                className="group relative overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-gold bg-card border border-border text-left flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={it.src} alt={it.alt} width={1024} height={1024} loading="lazy" referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition group-hover:scale-105" />
                  {it.drive && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-forest-deep/70 border border-gold/60 flex items-center justify-center">
                        <Play className="w-6 h-6 text-gold" />
                      </span>
                    </div>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] tracking-[0.2em] uppercase bg-forest-deep/80 text-gold px-2 py-1 rounded">{it.tag}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-display text-base text-foreground">{it.alt}</h3>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed line-clamp-3">{it.desc}</p>
                </div>
              </button>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            Photos and videos are streamed directly from the shared Google Drive. Set new files to "Anyone with the link — Viewer" in Drive so they load here.
          </p>
        </div>
      </section>

      {lightbox && (
        <div className="fixed inset-0 z-[60] bg-forest-deep/95 flex items-center justify-center p-6" onClick={() => setLightbox(null)} role="dialog">
          <button aria-label="Close" className="absolute top-6 right-6 text-cream/90 hover:text-gold" onClick={() => setLightbox(null)}>
            <X className="w-6 h-6" />
          </button>
          {lightbox.drive && driveEmbedUrl(lightbox.drive) ? (
            <div className="w-[90vw] max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <iframe src={driveEmbedUrl(lightbox.drive)!} title={lightbox.alt}
                allow="autoplay; fullscreen" allowFullScreen
                className="w-full aspect-video rounded-2xl border border-gold/20 bg-forest-deep" />
              <div className="mt-4 text-cream">
                <p className="text-[10px] tracking-[0.25em] uppercase text-gold">{lightbox.tag}</p>
                <h3 className="font-display text-2xl mt-1">{lightbox.alt}</h3>
                <p className="mt-2 text-sm text-cream/90 max-w-3xl">{lightbox.desc}</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
              <img src={lightbox.src} alt={lightbox.alt} referrerPolicy="no-referrer"
                className="max-h-[78vh] max-w-[90vw] rounded-2xl object-contain" />
              <div className="mt-4 text-cream text-center max-w-3xl">
                <p className="text-[10px] tracking-[0.25em] uppercase text-gold">{lightbox.tag}</p>
                <h3 className="font-display text-2xl mt-1">{lightbox.alt}</h3>
                <p className="mt-2 text-sm text-cream/90">{lightbox.desc}</p>
              </div>
            </div>
          )}
        </div>
      )}

      <SiteFooter />
    </main>
  );
}