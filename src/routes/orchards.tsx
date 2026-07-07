import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import pomegranate from "@/assets/crop-pomegranate.jpg";
import anjeer from "@/assets/crop-anjeer.jpg";
import mosambi from "@/assets/crop-mosambi.jpg";
import cbgPlant from "@/assets/cbg-plant.jpg";
import {
  CheckCircle2, Factory, Recycle, Flame, Leaf, Truck, Gauge,
  Sun, Droplets, Thermometer, Sprout, Calendar, IndianRupee,
  Globe2, ArrowRight, Landmark, Building2, Bus, FileBadge,
} from "lucide-react";
import { useState, type ReactNode } from "react";

function FlipCard({ front, back, className = "" }: { front: ReactNode; back: ReactNode; className?: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => setFlipped((v) => !v)}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFlipped((v) => !v); } }}
      className={`flip-card ${flipped ? "is-flipped" : ""} cursor-pointer outline-none ${className}`}
    >
      <div className="flip-card-inner">
        <div className="flip-card-face">{front}</div>
        <div className="flip-card-face flip-card-back">{back}</div>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/orchards")({
  head: () => ({
    meta: [
      { title: "Orchards & CBG Plant — V5 Prime" },
      { name: "description", content: "Premium pomegranate, anjeer and mosambi orchards plus our circular CBG plant — clean fuel from farm waste and organic bio-fertilizer back to the soil." },
      { property: "og:title", content: "V5 Prime — Orchards & CBG Plant" },
      { property: "og:description", content: "Three premium crops. One circular ecosystem. Powered by our own CBG plant." },
      { property: "og:image", content: cbgPlant },
    ],
  }),
  component: OrchardsPage,
});

const crops = [
  {
    name: "Pomegranate",
    tag: "Anti-oxidant rich superfruit",
    img: pomegranate,
    desc: "A premium high-value orchard crop known for its long shelf life, export demand, and superb nutritional profile. Grown across well-drained soil with precision drip irrigation.",
    story: "Pomegranate is one of India's most lucrative orchard crops. Demand from Europe, the Gulf and South-East Asia continues to outpace supply, and our blocks are planted with high-grade Bhagwa cultivar — the variety preferred by export buyers for its deep red colour, soft seed and 60+ day shelf life.",
    facts: [
      ["Variety", "Bhagwa (Export)"],
      ["Yield Cycle", "Year 3 onwards"],
      ["Harvest", "2 seasons / year"],
      ["Plant Density", "~520 / acre"],
      ["Market", "Domestic + Export"],
      ["Care", "Drip + IPM"],
    ],
    care: [
      { i: Sun, t: "Climate", d: "Semi-arid, 25–35 °C; thrives in the Anantapur belt." },
      { i: Droplets, t: "Water", d: "Drip-fed ~4–6 L/day, optimised by soil sensors." },
      { i: Sprout, t: "Soil", d: "Well-drained red loam with organic compost." },
      { i: Thermometer, t: "Protection", d: "IPM, pheromone traps and bagging for fruit fly." },
    ],
    benefits: ["High export value", "Rich in antioxidants", "Long shelf life", "Strong domestic demand", "Premium ₹/kg pricing", "USP for B2B fruit retailers"],
    markets: ["UAE & Saudi Arabia", "European Union", "Mumbai & Delhi mandis", "Organised retail chains"],
  },
  {
    name: "Anjeer (Fig)",
    tag: "Premium dry & fresh fruit",
    img: anjeer,
    desc: "Anjeer thrives in semi-arid conditions and rewards patient farming with consistent year-on-year returns. Both fresh and dried fig markets are scaling rapidly in India.",
    story: "Fig is the dark horse of premium horticulture — low pest pressure, drought tolerant and double-revenue (fresh + dried). We grow the Poona Fig variety, prized for its honey-sweet pulp, which commands a premium in metro fresh-fruit shelves and dry-fruit boutiques.",
    facts: [
      ["Variety", "Poona Fig"],
      ["Yield Cycle", "Year 2 onwards"],
      ["Harvest", "Spring & monsoon"],
      ["Plant Density", "~250 / acre"],
      ["Market", "Premium retail"],
      ["Care", "Composting + sensors"],
    ],
    care: [
      { i: Sun, t: "Climate", d: "Dry, warm summers; cool nights aid sugar buildup." },
      { i: Droplets, t: "Water", d: "Low water need; drip + mulch keeps moisture stable." },
      { i: Sprout, t: "Soil", d: "Sandy loam enriched with vermicompost and bio-fertilizer." },
      { i: Leaf, t: "Inputs", d: "Largely organic; minimal chemical intervention required." },
    ],
    benefits: ["Drought tolerant", "High nutritional value", "Dry-fruit value chain", "Low pest pressure", "Two revenue streams", "Stable margins"],
    markets: ["Premium grocers & dry-fruit chains", "Direct-to-home subscription boxes", "HoReCa & dessert brands", "Online D2C platforms"],
  },
  {
    name: "Mosambi",
    tag: "Year-round citrus revenue",
    img: mosambi,
    desc: "A staple citrus crop with steady juice and table-fruit demand. Mosambi orchards benefit from V5 Prime's redundant water infrastructure and 24/7 monitoring.",
    story: "Mosambi is the workhorse — predictable demand from juice vendors, retail and the rapidly growing cold-pressed beverage segment. With our 4 km underground pipeline and twin storage ponds, mosambi rows enjoy a 9-month water buffer that protects yield even in dry years.",
    facts: [
      ["Variety", "Sathgudi"],
      ["Yield Cycle", "Year 3 onwards"],
      ["Harvest", "Multiple flushes"],
      ["Plant Density", "~140 / acre"],
      ["Market", "Juice + retail"],
      ["Productive Life", "25+ years"],
    ],
    care: [
      { i: Sun, t: "Climate", d: "Tropical, frost-free; ideal across coastal Andhra." },
      { i: Droplets, t: "Water", d: "Drip irrigation backed by 9-month water reserve." },
      { i: Sprout, t: "Soil", d: "Medium black to red soil, pH 6.5–7.5." },
      { i: Calendar, t: "Yield", d: "Multiple flushes/year stabilise quarterly cash flow." },
    ],
    benefits: ["Steady cash flow", "Juice industry demand", "Long productive life", "Local + national reach", "Low harvest risk", "Cold-press beverage upside"],
    markets: ["Juice vendors & QSR chains", "Modern retail", "Cold-pressed beverage brands", "Local mandi networks"],
  },
];

const flow = [
  { i: Truck, t: "Feedstock", d: "Crop residue, press mud, cattle dung and farm waste collected from the Cloud Farming ecosystem." },
  { i: Recycle, t: "Anaerobic Digestion", d: "Sealed digesters break down biomass to produce raw biogas and nutrient-rich slurry." },
  { i: Factory, t: "Purification & Compression", d: "Raw gas is scrubbed to ≥95% methane and compressed into CBG cylinders." },
  { i: Flame, t: "Clean Fuel Distribution", d: "CBG supplied as a clean alternative to CNG for transport and industrial use." },
  { i: Leaf, t: "Bio-Fertilizer Return", d: "Digestate is processed into organic fertilizer that goes back to our orchards." },
];

function OrchardsPage() {
  
  return (
    <main data-theme="brochure" className="min-h-screen text-foreground">
      <SiteNav />

      {/* Hero — CBG first */}
      <section className="relative pt-32 pb-24 bg-forest-deep text-cream overflow-hidden">
        <img src={cbgPlant} alt="" width={1920} height={1080}
          className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, oklch(0.13 0.015 260 / 0.9), oklch(0.09 0.015 260 / 0.96))" }} />
        <div className="relative mx-auto max-w-7xl px-6">
          <p className="text-gold tracking-[0.4em] text-xs">CBG PLANT · CIRCULAR ECOSYSTEM</p>
          <h1 className="font-display text-5xl sm:text-6xl mt-4 max-w-3xl">
            Clean fuel from <span className="italic text-gold">our own fields.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-cream/90 leading-relaxed">
            Our upcoming Compressed Bio-Gas plant closes the loop on every orchard — turning crop residue into renewable fuel and returning organic nutrients back to the soil.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl">
            {[["18 TPD", "Planned Capacity"], ["≥95%", "Methane Purity"], ["Zero", "Waste to Landfill"], ["100%", "Organic Returns"]].map(([k, v]) => (
              <div key={v} className="border-l border-gold/40 pl-4">
                <div className="font-display text-2xl text-gold">{k}</div>
                <div className="text-[10px] tracking-widest uppercase text-cream/85 mt-1">{v}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#crops" className="rounded-full px-6 py-3 text-sm font-semibold text-forest-deep" style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}>
              Jump to Crops →
            </a>
            <a href="#cbg" className="rounded-full px-6 py-3 text-sm font-semibold border border-gold/60 text-cream hover:bg-gold/10 transition-colors">
              CBG Plant details
            </a>
          </div>
        </div>
      </section>

      {/* What is CBG */}
      <section id="cbg" className="py-24 bg-background scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img src={cbgPlant} alt="CBG plant digesters" width={1024} height={1024} loading="lazy"
              className="mb-8 rounded-3xl w-full aspect-[5/4] object-cover lg:hidden" style={{ boxShadow: "var(--shadow-elegant)" }} />
            <p className="text-gold-deep tracking-[0.4em] text-xs">WHAT IS CBG?</p>
            <h2 className="font-display text-4xl text-foreground mt-3">
              A renewable alternative <span className="italic text-gold-deep">to CNG.</span>
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Compressed Bio-Gas is purified biogas with the same calorific value and properties as natural gas. It's produced from biomass and waste sources — agricultural residue, animal dung, press mud and municipal solid waste — making it a clean, indigenous and carbon-neutral fuel.
            </p>
            <img src={cbgPlant} alt="CBG plant digesters" width={1024} height={1024} loading="lazy"
              className="mt-8 rounded-3xl w-full aspect-[5/4] object-cover hidden lg:block" style={{ boxShadow: "var(--shadow-elegant)" }} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { i: Flame, t: "Cleaner Combustion", d: "Lower emissions than diesel and petrol; reduces particulate pollution.", back: "CBG cuts CO₂ emissions by up to 90% versus diesel and virtually eliminates sulphur, particulate matter and unburnt hydrocarbons. Cities using CBG buses report measurable air-quality gains within 12 months." },
              { i: Recycle, t: "Circular Economy", d: "Waste from one process becomes the input for the next.", back: "Crop residue that would otherwise be burnt in fields is converted into fuel, and the digestate returns to the same soil as organic manure — a closed loop with zero landfill and zero open-field burning." },
              { i: Leaf, t: "Soil Regeneration", d: "Digestate returns organic carbon and nutrients back to the orchard soil.", back: "Fermented Organic Manure (FOM) restores soil microbiome, improves water retention and delivers NPK plus micronutrients — reducing chemical fertilizer use by 40–60% within three seasons." },
              { i: Gauge, t: "Energy Security", d: "Locally produced fuel that reduces dependence on imports.", back: "Every tonne of CBG produced domestically displaces roughly 1.4 tonnes of imported LNG. Scaling SATAT to 15 MMT/yr saves India over ₹1 lakh crore in annual fuel-import bills." },
            ].map(({ i: Icon, t, d, back }) => (
              <FlipCard
                key={t}
                className="h-56"
                front={(
                  <div className="h-full rounded-2xl border border-border bg-card p-6">
                    <Icon className="w-7 h-7 text-gold-deep" />
                    <h3 className="font-display text-lg text-foreground mt-3">{t}</h3>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{d}</p>
                    <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-gold-deep">Tap to learn more</p>
                  </div>
                )}
                back={(
                  <div className="h-full rounded-2xl border border-gold/40 p-6 text-cream flex flex-col justify-center" style={{ background: "var(--gradient-hero)" }}>
                    <h3 className="font-display text-lg text-gold">{t}</h3>
                    <p className="mt-3 text-xs leading-relaxed">{back}</p>
                  </div>
                )}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Flow */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold-deep tracking-[0.4em] text-xs">HOW IT WORKS</p>
          <h2 className="font-display text-4xl text-foreground mt-3 max-w-2xl">
            From farm waste <span className="italic text-gold-deep">to clean fuel.</span>
          </h2>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-5 gap-5">
            {flow.map(({ i: Icon, t, d }, idx) => {
              const detail = [
                "Feedstock is sourced within a 25 km radius from our orchards and partner farms. Aggregation trucks run twice daily to keep material fresh and methane potential high.",
                "Multi-stage CSTR digesters run at mesophilic temperatures (35–40 °C) for 25–30 days, breaking down biomass while capturing every cubic metre of biogas.",
                "Water scrubbing and PSA units strip CO₂ and H₂S, taking methane to vehicle-grade ≥95%. Compressors then fill CBG cascades at 200–250 bar.",
                "CBG is dispatched under long-term SATAT off-take contracts to OMC retail outlets, bus fleets and industrial customers within Telangana and Andhra Pradesh.",
                "Digestate is dewatered, matured and bagged as certified FOM — sold to our own orchards and neighbouring farms under the Market Development Assistance scheme.",
              ][idx];
              return (
                <FlipCard
                  key={t}
                  className="h-56"
                  front={(
                    <div className="h-full rounded-2xl bg-card border border-border p-6 relative">
                      <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full flex items-center justify-center text-foreground-deep text-xs font-bold"
                        style={{ background: "var(--gradient-gold)" }}>{idx + 1}</div>
                      <Icon className="w-7 h-7 text-gold-deep" />
                      <h3 className="font-display text-lg text-foreground mt-3">{t}</h3>
                      <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{d}</p>
                    </div>
                  )}
                  back={(
                    <div className="h-full rounded-2xl border border-gold/40 p-6 text-cream flex flex-col justify-center" style={{ background: "var(--gradient-hero)" }}>
                      <h3 className="font-display text-base text-gold">Step {idx + 1} · {t}</h3>
                      <p className="mt-2 text-xs leading-relaxed">{detail}</p>
                    </div>
                  )}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* SATAT context */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-gold-deep tracking-[0.4em] text-xs">GOVERNMENT CONTEXT</p>
            <h2 className="font-display text-4xl text-foreground mt-3">
              Aligned with India's <span className="italic text-gold-deep">SATAT mission.</span>
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              SATAT (Sustainable Alternative Towards Affordable Transportation) is the Government of India initiative to set up 5,000 CBG plants and deliver 15 MMT of CBG annually by 2030. V5 Prime's CBG plant is being designed to plug directly into this national framework — secure off-take, structured pricing and policy support.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-secondary px-4 py-2 text-sm text-foreground">
              <Landmark className="w-4 h-4 text-gold-deep" />
              <span>Ministry of Petroleum &amp; Natural Gas · SATAT scheme</span>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { i: FileBadge, t: "Assured Off-Take", d: "Oil marketing companies commit to long-term CBG purchase under SATAT." },
              { i: IndianRupee, t: "Structured Pricing", d: "Transparent, formula-linked rates indexed to natural gas benchmarks." },
              { i: Leaf, t: "Bio-Fertilizer Demand", d: "Fermented organic manure (FOM) supported under the Market Development Assistance scheme." },
              { i: Gauge, t: "Capex Support", d: "Eligible for central financial assistance and priority-sector lending norms." },
            ].map(({ i: Icon, t, d }) => (
              <div key={t} className="rounded-2xl border border-border bg-card p-6">
                <Icon className="w-6 h-6 text-gold-deep" />
                <h3 className="font-display text-lg text-foreground mt-3">{t}</h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold-deep tracking-[0.4em] text-xs">TECHNICAL SPECIFICATIONS</p>
          <h2 className="font-display text-4xl text-foreground mt-3 max-w-2xl">
            Plant at a <span className="italic text-gold-deep">glance.</span>
          </h2>
          <div className="mt-10 rounded-2xl border border-border bg-card overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ["Planned Capacity", "18 TPD CBG (Tons Per Day)"],
                  ["Feedstock", "Crop residue, press mud, cattle dung, farm waste"],
                  ["Daily Feedstock Requirement", "~300 TPD biomass (mixed)"],
                  ["Digester Technology", "Multi-stage anaerobic digestion (CSTR)"],
                  ["Methane Purity", "≥ 95% (vehicle-grade)"],
                  ["Compression Pressure", "200–250 bar (CBG cascade fill)"],
                  ["Bio-Fertilizer Output", "~120 TPD FOM (Fermented Organic Manure)"],
                  ["Land Footprint", "~10 acres for plant + storage"],
                  ["Power Source", "Captive solar + grid hybrid"],
                  ["Compliance", "CPCB, MoPNG SATAT, PESO certified design"],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-border last:border-0">
                    <th className="text-left text-[11px] tracking-[0.18em] uppercase text-muted-foreground font-medium px-6 py-4 w-1/2">{k}</th>
                    <td className="text-foreground px-6 py-4">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-muted-foreground italic">Indicative engineering parameters — final values confirmed at detailed engineering stage.</p>
        </div>
      </section>

      {/* Off-take */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold-deep tracking-[0.4em] text-xs">MARKET &amp; OFF-TAKE</p>
          <h2 className="font-display text-4xl text-foreground mt-3 max-w-2xl">
            Where the <span className="italic text-gold-deep">CBG goes.</span>
          </h2>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { i: Bus, t: "Public Transport", d: "City bus fleets transitioning from diesel/CNG to clean CBG.", back: "State transport corporations across Telangana, Karnataka and Maharashtra have earmarked thousands of buses for CBG conversion — a stable, city-anchored off-take with predictable daily volumes." },
              { i: Truck, t: "Logistics & Trucking", d: "Long-haul commercial fleets seeking lower-emission fuel.", back: "OEMs like Tata, Ashok Leyland and Volvo already produce CBG-ready trucks. Fleet operators achieve 20–30% lower fuel cost per km versus diesel, with quicker refuelling than EV alternatives." },
              { i: Building2, t: "Industrial Heating", d: "Manufacturing units replacing LPG and furnace oil.", back: "Ceramics, glass, food processing and textile units switch to CBG for boiler and furnace duty — cutting emissions while qualifying for green-manufacturing incentives and export-market ESG scoring." },
              { i: Flame, t: "City Gas Distribution", d: "Blending into existing CGD networks via SATAT off-take.", back: "CBG is chemically identical to CNG, so it blends directly into piped natural gas networks — reaching households and PNG-based industries without any customer-side retrofit." },
            ].map(({ i: Icon, t, d, back }) => (
              <FlipCard
                key={t}
                className="h-52"
                front={(
                  <div className="h-full rounded-2xl border border-border bg-card p-6">
                    <Icon className="w-7 h-7 text-gold-deep" />
                    <h3 className="font-display text-lg text-foreground mt-3">{t}</h3>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{d}</p>
                  </div>
                )}
                back={(
                  <div className="h-full rounded-2xl border border-gold/40 p-6 text-cream flex flex-col justify-center" style={{ background: "var(--gradient-hero)" }}>
                    <h3 className="font-display text-base text-gold">{t}</h3>
                    <p className="mt-2 text-xs leading-relaxed">{back}</p>
                  </div>
                )}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Circular */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-gold-deep tracking-[0.4em] text-xs">WASTE TO WEALTH</p>
          <h2 className="font-display text-4xl text-foreground mt-3">
            A truly <span className="italic text-gold-deep">circular ecosystem.</span>
          </h2>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            {[
              { i: Leaf, t: "Farm grows crops" },
              { i: Recycle, t: "Waste feeds CBG plant" },
              { i: Flame, t: "CBG fuels vehicles & industry" },
              { i: Truck, t: "Bio-fertilizer returns to farm" },
            ].map(({ i: Icon, t }, idx) => (
              <div key={t} className="rounded-2xl border border-border bg-card p-6 relative">
                <Icon className="w-7 h-7 text-gold-deep mx-auto" />
                <p className="mt-3 font-medium text-foreground">{t}</p>
                {idx < 3 && <ArrowRight className="hidden md:block absolute top-1/2 -right-3 -translate-y-1/2 w-5 h-5 text-gold-deep" />}
              </div>
            ))}
          </div>
          <p className="mt-10 font-display italic text-xl text-foreground">No waste. No leakage. Only value.</p>
        </div>
      </section>

      {/* Crops intro */}
      <section id="crops" className="pt-24 pb-6 bg-background scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold-deep tracking-[0.4em] text-xs">PREMIUM ORCHARDS</p>
          <h2 className="font-display text-4xl sm:text-5xl text-foreground mt-3 max-w-3xl">
            Three crops, <span className="italic text-gold-deep">one philosophy.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">
            Premium orchard cultivation designed for healthy food production, long-term sustainability and predictable returns — pomegranate, anjeer and mosambi.
          </p>
        </div>
      </section>

      {/* Crops */}
      <section className="pb-28 bg-background">
        <div className="mx-auto max-w-7xl px-6 space-y-28">
          {crops.map((c, i) => (
            <article key={c.name} className="scroll-mt-24">
              <div className={`grid lg:grid-cols-2 gap-14 items-center ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative">
                  <img src={c.img} alt={c.name} width={1024} height={1024} loading="lazy"
                    className="rounded-3xl w-full aspect-[5/4] object-cover" style={{ boxShadow: "var(--shadow-elegant)" }} />
                  <div className="absolute -bottom-5 -left-5 hidden sm:block rounded-2xl px-5 py-3 text-foreground-deep" style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}>
                    <div className="text-[10px] tracking-[0.25em] uppercase">Crop {i + 1} of 3</div>
                    <div className="font-display text-xl">{c.name}</div>
                  </div>
                </div>
                <div>
                  <p className="text-gold-deep tracking-[0.3em] text-xs">{c.tag.toUpperCase()}</p>
                  <h2 className="font-display text-5xl text-foreground mt-3">{c.name}</h2>
                  <p className="mt-5 text-muted-foreground leading-relaxed">{c.desc}</p>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{c.story}</p>
                </div>
              </div>

              <div className="mt-14 grid lg:grid-cols-3 gap-6">
                <div className="rounded-3xl border border-border bg-card p-8 lg:col-span-1">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-gold-deep">At a glance</p>
                  <dl className="mt-5 space-y-4 text-sm">
                    {c.facts.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 border-b border-border pb-3 last:border-0">
                        <dt className="text-muted-foreground text-xs uppercase tracking-[0.15em]">{k}</dt>
                        <dd className="font-display text-foreground text-right">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="rounded-3xl border border-border bg-card p-8 lg:col-span-2">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-gold-deep">How we grow it</p>
                  <div className="mt-5 grid sm:grid-cols-2 gap-5">
                    {c.care.map(({ i: Icon, t, d }) => (
                      <div key={t} className="flex items-start gap-4">
                        <span className="w-10 h-10 rounded-lg flex items-center justify-center text-cream shrink-0" style={{ background: "var(--gradient-gold)" }}>
                          <Icon className="w-5 h-5" />
                        </span>
                        <div>
                          <div className="font-display text-base text-foreground">{t}</div>
                          <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{d}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid lg:grid-cols-2 gap-6">
                <div className="rounded-3xl border border-border bg-card p-8">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-gold-deep">Investor benefits</p>
                  <ul className="mt-5 grid sm:grid-cols-2 gap-3 text-sm text-foreground">
                    {c.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-gold-deep mt-0.5 shrink-0" /> {b}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-3xl border border-border bg-card p-8">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-gold-deep flex items-center gap-2">
                    <Globe2 className="w-3.5 h-3.5" /> Where it sells
                  </p>
                  <ul className="mt-5 grid sm:grid-cols-2 gap-3 text-sm text-foreground">
                    {c.markets.map((m) => (
                      <li key={m} className="flex items-start gap-2"><IndianRupee className="w-4 h-4 text-gold-deep mt-0.5 shrink-0" /> {m}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>


      {/* CTA */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="font-display text-4xl text-foreground">Own a slice of a premium orchard.</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Book a ¼, ½ or full acre plot and receive ₹25,000 in annual food credits — your own produce, delivered fresh.
          </p>
          <Link to="/" hash="invest" className="mt-8 inline-flex items-center rounded-full px-7 py-3 text-sm font-semibold text-foreground-deep"
            style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}>
            See Investment Options →
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}