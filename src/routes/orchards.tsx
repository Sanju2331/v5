import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import {
  CheckCircle2, Factory, Recycle, Flame, Leaf, Truck, Gauge,
  Sun, Droplets, Sprout, IndianRupee, Globe2, ArrowRight,
  Landmark, Building2, Bus, FileBadge, ChevronRight,
  TrendingUp, Zap, Gift, Percent, MapPin, Award, Plus, Minus
} from "lucide-react";
import { useState, type ReactNode } from "react";
import naiperGrass from "../assets/Super_naiper_grass.png"

// ============================================================
// ✅ YOUR IMAGES - REPLACED WITH THE URLs YOU PROVIDED
// ============================================================

// Super Napier Grass Images
const napierGrass1 = naiperGrass;
const napierGrass2 = "https://i.pinimg.com/1200x/46/f0/b2/46f0b20c7800e27084d69f8e25ea8a91.jpg";
const napierGrass3 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe4DwbR0l9cz7zDps6hPCW8GKdfJfCR5c0AZiIFe-xUAe9iDY3jBGePoI&s=10";

// CBG Plant Images
const cbgPlant = "https://ieefa.org/sites/default/files/styles/header_full/public/2024-03/shutterstock_665738593%20%281%29.jpg?itok=UUAOtj5r";
const cbgPlant2 = "https://media.licdn.com/dms/image/v2/D5622AQGggTgcfT_CxA/feedshare-shrink_800/B56ZyfVGlnIYAg-/0/1772199635549?e=2147483647&v=beta&t=OXJDMCBeMmGb1mG7XVJTAVuehwu7XniTnyaakbLuBy0";
const cbgPlant3 = "https://i0.wp.com/cgdindia.net/wp-content/uploads/2023/10/CBG.jpg?fit=626%2C418&ssl=1";

// ============================================================
// FLIP CARD COMPONENT
// ============================================================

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

// ============================================================
// FAQ SECTION
// ============================================================

function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  
  const faqs = [
    {
      q: "What is Super Napier Grass?",
      a: "Super Napier Grass is a high-yield, fast-growing bio-energy crop that grows 3-4 meters tall in just 60-70 days. It produces 40-50 tonnes per acre annually with 4-6 harvests per year, making it the most productive bio-energy crop available."
    },
    {
      q: "How does the CBG plant work?",
      a: "The CBG plant processes Super Napier Grass and agricultural residue through anaerobic digestion. The biomass is broken down in sealed digesters to produce raw biogas, which is then purified to ≥95% methane and compressed into CBG cylinders for use as clean fuel."
    },
    {
      q: "What is the investment return for Super Napier Grass?",
      a: "Investors receive a 70% crop value share annually, with an estimated ₹12,000 per year in food credits. The land is priced at ₹331 per square yard, with a total per acre value of ₹16,02,040."
    },
    {
      q: "What is SATAT and how does it benefit this project?",
      a: "SATAT (Sustainable Alternative Towards Affordable Transportation) is a Government of India initiative targeting 5,000 CBG plants by 2030. Our CBG plant is aligned with this mission, ensuring secure off-take, structured pricing, and policy support."
    },
    {
      q: "Is the CBG plant environmentally sustainable?",
      a: "Yes. The plant creates a circular economy where Super Napier Grass is converted into clean fuel, and the digestate returns as organic fertilizer to the soil. This results in zero waste and zero open-field burning, while reducing chemical fertilizer use by 40-60%."
    },
    {
      q: "Where is the project located?",
      a: "The project is located in Vinukonda, Palnadu District, Andhra Pradesh, with approximately 4,840 Sq Yards (≈1 Acre) of land. The site has access to NSP Canal, borewell, and water ponds for irrigation."
    },
    {
      q: "What are the technical specifications of the CBG plant?",
      a: "The plant has a planned capacity of 18 TPD (Tons Per Day) with a methane purity of ≥95% (vehicle-grade). It uses multi-stage anaerobic digestion (CSTR) technology and produces ~120 TPD of Fermented Organic Manure (FOM) as a byproduct."
    },
    {
      q: "Who can invest in this project?",
      a: "This project is open to all investors looking for sustainable agricultural investments with guaranteed returns. Whether you're an individual investor or a corporate entity, you can participate in this renewable energy initiative."
    }
  ];

  return (
    <section className="relative py-24 bg-white border-b border-border">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-16">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase font-semibold">Clarity First</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-forest-deep">
            Frequently Asked <span className="italic text-gold-deep">Questions.</span>
          </h2>
          <p className="mt-3 text-forest/60 text-sm max-w-2xl mx-auto">
            Everything you need to know about Super Napier Grass and the CBG Plant project.
          </p>
        </div>
        
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="rounded-2xl border border-gold/20 bg-secondary overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md">
                <button 
                  type="button" 
                  onClick={() => setOpen(isOpen ? null : i)} 
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-gold/5 transition-colors"
                >
                  <span className="font-display text-base sm:text-lg text-forest-deep">{f.q}</span>
                  {isOpen ? <Minus className="w-5 h-5 text-gold-deep shrink-0" /> : <Plus className="w-5 h-5 text-gold-deep shrink-0" />}
                </button>
                <div className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-60 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <p className="text-sm text-forest/80 leading-relaxed border-t border-gold/10 pt-4">{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// ROUTE CONFIG
// ============================================================

export const Route = createFileRoute("/orchards")({
  head: () => ({
    meta: [
      { title: "Super Napier Grass & CBG Plant — V5 Prime" },
      { name: "description", content: "Super Napier Grass — Project B: High-yield bio-energy grass. 331 rupees per sq yard, 70% crop value, ₹12,000 food credit annually. Ideal feedstock for our CBG plant." },
      { property: "og:title", content: "V5 Prime — Super Napier Grass & CBG Plant" },
      { property: "og:description", content: "High-yield Super Napier Grass for CBG feedstock. Land price ₹331/sq yard." },
      { property: "og:image", content: napierGrass1 },
    ],
  }),
  component: OrchardsPage,
});

// ============================================================
// DATA
// ============================================================

const napierBenefits = [
  "🌱 Grows 3-4 meters tall in 60-70 days",
  "⚡ 4-6 harvests per year — continuous supply",
  "🌿 High biomass yield: 40-50 tonnes/acre/year",
  "💧 Drought tolerant with low water requirement",
  "♻️ Perfect feedstock for CBG production",
  "💰 High protein content (16-18%) for cattle feed",
  "🌾 Improves soil health and prevents erosion",
  "🏆 Low maintenance and disease resistant",
];

const napierStats = [
  { icon: IndianRupee, value: "₹331", label: "Per Square Yard" },
  { icon: Percent, value: "70%", label: "Crop Value Share" },
  { icon: Gift, value: "₹12,000", label: "Food Credit / Year" },
  { icon: Truck, value: "16,02,040", label: "Per Acre Value" },
];

const flow = [
  { i: Sprout, t: "Super Napier Harvest", d: "Fast-growing grass harvested 4-6 times/year as premium CBG feedstock." },
  { i: Truck, t: "Feedstock Collection", d: "Crop residue and Super Napier Grass collected and transported to CBG plant." },
  { i: Recycle, t: "Anaerobic Digestion", d: "Sealed digesters break down biomass to produce raw biogas and nutrient-rich slurry." },
  { i: Factory, t: "Purification & Compression", d: "Raw gas is scrubbed to ≥95% methane and compressed into CBG cylinders." },
  { i: Flame, t: "Clean Fuel Distribution", d: "CBG supplied as a clean alternative to CNG for transport and industrial use." },
];

const flowDetails = [
  "Super Napier Grass reaches 3-4 meters in 60-70 days. Harvested 4-6 times per year, it yields 40-50 tonnes per acre annually — making it the most productive bio-energy crop available.",
  "Feedstock is sourced from our Super Napier Grass plantations within a 25 km radius. Aggregation trucks run twice daily to keep material fresh and methane potential high.",
  "Multi-stage CSTR digesters run at mesophilic temperatures (35–40 °C) for 25–30 days, breaking down biomass while capturing every cubic metre of biogas.",
  "Water scrubbing and PSA units strip CO₂ and H₂S, taking methane to vehicle-grade ≥95%. Compressors then fill CBG cascades at 200–250 bar.",
  "CBG is dispatched under long-term SATAT off-take contracts to OMC retail outlets, bus fleets and industrial customers within Telangana and Andhra Pradesh.",
];

const cbgFeatures = [
  {
    i: Flame,
    t: "Cleaner Combustion",
    d: "Lower emissions than diesel and petrol; reduces particulate pollution.",
    back: "CBG cuts CO₂ emissions by up to 90% versus diesel and virtually eliminates sulphur, particulate matter and unburnt hydrocarbons. Cities using CBG buses report measurable air-quality gains within 12 months."
  },
  {
    i: Recycle,
    t: "Circular Economy",
    d: "Super Napier Grass → CBG → Bio-Fertilizer → Soil.",
    back: "Super Napier Grass that is harvested is converted into fuel, and the digestate returns to the same soil as organic manure — a closed loop with zero waste and zero open-field burning."
  },
  {
    i: Leaf,
    t: "Soil Regeneration",
    d: "Digestate returns organic carbon and nutrients back to the orchard soil.",
    back: "Fermented Organic Manure (FOM) restores soil microbiome, improves water retention and delivers NPK plus micronutrients — reducing chemical fertilizer use by 40–60% within three seasons."
  },
  {
    i: Gauge,
    t: "Energy Security",
    d: "Locally produced fuel that reduces dependence on imports.",
    back: "Every tonne of CBG produced domestically displaces roughly 1.4 tonnes of imported LNG. Scaling SATAT to 15 MMT/yr saves India over ₹1 lakh crore in annual fuel-import bills."
  },
];

const satatFeatures = [
  { i: FileBadge, t: "Assured Off-Take", d: "Oil marketing companies commit to long-term CBG purchase under SATAT." },
  { i: IndianRupee, t: "Structured Pricing", d: "Transparent, formula-linked rates indexed to natural gas benchmarks." },
  { i: Leaf, t: "Bio-Fertilizer Demand", d: "Fermented organic manure (FOM) supported under the Market Development Assistance scheme." },
  { i: Gauge, t: "Capex Support", d: "Eligible for central financial assistance and priority-sector lending norms." },
];

// ============================================================
// MAIN PAGE COMPONENT
// ============================================================

function OrchardsPage() {

  return (
    <main data-theme="brochure" className="min-h-screen text-foreground">
      {/* Navbar with transparent={false} - non-transparent */}
      <SiteNav transparent={false} />

      {/* ============================================================
          HERO — SUPER NAPIER GRASS (BRIGHT IMAGE + VISIBLE TEXT)
          ============================================================ */}
      <section className="relative text-cream overflow-hidden pt-28 sm:pt-32 pb-16 sm:pb-24 min-h-[90vh] flex items-center">
        {/* Background image - kept bright with no dark overlay */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: "url(https://nexgenenergia.com/public/PicUpload/plant_img.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Subtle gradient overlay - just enough for text readability, keeps image bright */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-6 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-black/40 backdrop-blur px-4 py-1.5 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <p className="text-[10px] tracking-[0.4em] text-gold uppercase font-semibold">Project B · Bio-Energy</p>
            </div>
            <p className="text-gold tracking-[0.4em] text-[10px] sm:text-xs font-bold uppercase drop-shadow-lg">SUPER NAPIER GRASS</p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl mt-4 leading-[1.05] drop-shadow-2xl">
              The Future of <br />
              <span className="italic text-gold drop-shadow-glow">Bio-Energy.</span>
            </h1>
            <p className="mt-6 max-w-xl text-cream/95 leading-relaxed text-sm sm:text-base drop-shadow-lg font-medium">
              Super Napier Grass — a high-yield, fast-growing bio-energy crop that powers our CBG plant.
              Invest in sustainable agriculture with guaranteed returns.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#napier"
                className="rounded-full px-5 sm:px-6 py-3 text-sm font-semibold text-forest-deep shadow-xl hover:shadow-2xl transition-shadow"
                style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
              >
                Explore Napier Grass →
              </a>
              <a
                href="#cbg"
                className="rounded-full px-5 sm:px-6 py-3 text-sm font-semibold border-2 border-gold/70 text-cream hover:bg-gold/20 hover:border-gold transition-all backdrop-blur-sm bg-black/30"
              >
                CBG Plant
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SUPER NAPIER GRASS SECTION
          ============================================================ */}
      <section id="napier" className="py-24 bg-background scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-gold-deep tracking-[0.4em] text-xs">PROJECT B</p>
            <h2 className="font-display text-4xl sm:text-5xl text-foreground mt-3">
              Super Napier <span className="italic text-gold-deep">Grass</span>
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              A high-yield, fast-growing bio-energy grass that serves as premium feedstock for our CBG plant.
              Sustainable, profitable, and eco-friendly.
            </p>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {napierStats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="rounded-2xl border border-gold/20 bg-card p-6 text-center hover:border-gold/50 transition-all">
                  <Icon className="w-8 h-8 text-gold-deep mx-auto mb-2" />
                  <div className="font-display text-2xl text-gold-deep">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              );
            })}
          </div>

          {/* Why Napier Grass */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="font-display text-2xl text-foreground">Why Super Napier Grass?</h3>
              <ul className="mt-6 space-y-4">
                {napierBenefits.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-foreground/80">
                    <CheckCircle2 className="w-4 h-4 text-gold-deep mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-3xl overflow-hidden border border-gold/20">
              <img src={napierGrass2} alt="Super Napier Grass Field" className="w-full h-[350px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                <div className="text-cream">
                  <p className="font-display text-xl">Super Napier Grass</p>
                  <p className="text-cream/70 text-sm">High-yield bio-energy crop</p>
                </div>
              </div>
            </div>
          </div>

          {/* CBG Connection */}
          <div className="rounded-3xl border border-gold/30 bg-gradient-to-br from-gold/5 to-emerald-50/50 p-8 mb-16">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-full bg-forest-deep/10 flex items-center justify-center text-forest-deep shrink-0 border border-gold/30">
                <Recycle className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-display text-xl text-forest-deep">Perfect Feedstock for CBG Plant</h3>
                <p className="text-muted-foreground mt-2 leading-relaxed">
                  Super Napier Grass is the ideal raw material for our CBG plant. Its high biomass yield,
                  rapid growth cycle, and excellent methane potential make it the perfect choice for
                  sustainable bio-energy production. The grass is harvested, chopped, and fed into
                  anaerobic digesters, producing clean, renewable energy while the digestate returns
                  as organic fertilizer to the soil — creating a truly circular economy.
                </p>
                <div className="mt-4 flex flex-wrap gap-4">
                  <span className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-medium">
                    <Leaf className="w-3.5 h-3.5" /> 100% Renewable
                  </span>
                  <span className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-medium">
                    <Truck className="w-3.5 h-3.5" /> Continuous Supply
                  </span>
                  <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                    <Flame className="w-3.5 h-3.5" /> High Methane Yield
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Investment Benefits */}
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: TrendingUp, title: "Annual Returns", desc: "70% crop value share every year", color: "text-emerald-600" },
              { icon: Gift, title: "Food Credits", desc: "₹12,000 per year in organic produce", color: "text-amber-600" },
              { icon: Award, title: "Guaranteed ROI", desc: "Premium pricing through CBG supply chain", color: "text-gold-deep" },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-gold/20 bg-card p-6 text-center hover:border-gold/50 hover:shadow-lg transition-all">
                <item.icon className={`w-10 h-10 ${item.color} mx-auto mb-3`} />
                <h4 className="font-display text-lg text-foreground">{item.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Location Details */}
          <div className="mt-12 rounded-2xl border border-gold/20 bg-card p-6">
            <h4 className="font-display text-lg text-foreground flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gold-deep" />
              Project Location
            </h4>
            <div className="mt-3 grid sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Region:</span>
                <span className="ml-2 text-foreground font-medium">Vinukonda, Palnadu District, Andhra Pradesh</span>
              </div>
              <div>
                <span className="text-muted-foreground">Total Land:</span>
                <span className="ml-2 text-foreground font-medium">~4,840 Sq Yards (≈1 Acre)</span>
              </div>
              <div>
                <span className="text-muted-foreground">Water Source:</span>
                <span className="ml-2 text-foreground font-medium">NSP Canal + Borewell+ water Ponds</span>
              </div>
              <div>
                <span className="text-muted-foreground">Land Price:</span>
                <span className="ml-2 text-gold-deep font-display text-lg">₹331/sq yd</span>
              </div>
            </div>
          </div>

          {/* Napier Grass Gallery */}
          <div className="mt-16">
            <p className="text-gold-deep tracking-[0.4em] text-xs text-center">NAPIER GRASS GALLERY</p>
            <h3 className="font-display text-2xl text-center text-foreground mt-2">Super Napier in Action</h3>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { src: napierGrass1, cap: "Lush green Napier fields" },
                { src: napierGrass2, cap: "High-yield biomass ready for harvest" },
                { src: napierGrass3, cap: "Sustainable bio-energy crop" },
              ].map((im, i) => (
                <figure key={i} className="group relative overflow-hidden rounded-2xl border border-gold/25">
                  <img src={im.src} alt={im.cap} width={1600} height={1000} loading="lazy"
                    className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-[11px] tracking-widest uppercase text-cream">
                    {im.cap}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          WHAT IS CBG?
          ============================================================ */}
      <section id="cbg" className="py-24 bg-secondary scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img src={cbgPlant} alt="CBG plant" width={1024} height={1024} loading="lazy"
              className="mb-8 rounded-3xl w-full aspect-[5/4] object-cover lg:hidden" style={{ boxShadow: "var(--shadow-elegant)" }} />
            <p className="text-gold-deep tracking-[0.4em] text-xs">WHAT IS CBG?</p>
            <h2 className="font-display text-4xl text-foreground mt-3">
              From Super Napier <span className="italic text-gold-deep">to Clean Fuel.</span>
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Compressed Bio-Gas is purified biogas with the same calorific value and properties as natural gas.
              It's produced from Super Napier Grass — a renewable biomass source — making it a clean,
              indigenous and carbon-neutral fuel.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our CBG plant will process Super Napier Grass and other agricultural residue to produce
              vehicle-grade methane, while the digestate returns as nutrient-rich organic fertilizer.
            </p>
            <img src={cbgPlant} alt="CBG plant" width={1024} height={1024} loading="lazy"
              className="mt-8 rounded-3xl w-full aspect-[5/4] object-cover hidden lg:block" style={{ boxShadow: "var(--shadow-elegant)" }} />
          </div>
          <div className="-mx-6 sm:mx-0">
            <div className="flex sm:grid sm:grid-cols-2 gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none px-6 sm:px-0 pb-3 sm:pb-0 scroll-smooth [-webkit-overflow-scrolling:touch]">
              {cbgFeatures.map(({ i: Icon, t, d, back }, idx, arr) => (
                <div key={t} className="relative snap-start shrink-0 w-[82%] xs:w-[70%] sm:w-auto">
                  <FlipCard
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
                  {idx < arr.length - 1 && (
                    <span aria-hidden className="sm:hidden absolute top-1/2 -right-3 -translate-y-1/2 z-10 grid place-items-center w-6 h-6 rounded-full bg-gold/90 text-forest-deep shadow-md">
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          HOW IT WORKS — FLOW
          ============================================================ */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold-deep tracking-[0.4em] text-xs">HOW IT WORKS</p>
          <h2 className="font-display text-4xl text-foreground mt-3 max-w-2xl">
            From Super Napier <span className="italic text-gold-deep">to Clean Fuel.</span>
          </h2>
          <div className="mt-12 -mx-6 sm:mx-0">
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-5 gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none px-6 md:px-0 pb-3 md:pb-0 scroll-smooth [-webkit-overflow-scrolling:touch]">
            {flow.map(({ i: Icon, t, d }, idx, arr) => (
              <div key={t} className="relative snap-start shrink-0 w-[80%] xs:w-[65%] md:w-auto">
                <FlipCard
                  className="h-56"
                  front={(
                    <div className="h-full rounded-2xl bg-card border border-border p-6 relative">
                      <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full flex items-center justify-center text-forest-deep text-xs font-bold"
                        style={{ background: "var(--gradient-gold)" }}>{idx + 1}</div>
                      <Icon className="w-7 h-7 text-gold-deep" />
                      <h3 className="font-display text-lg text-foreground mt-3">{t}</h3>
                      <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{d}</p>
                    </div>
                  )}
                  back={(
                    <div className="h-full rounded-2xl border border-gold/40 p-6 text-cream flex flex-col justify-center" style={{ background: "var(--gradient-hero)" }}>
                      <h3 className="font-display text-base text-gold">Step {idx + 1} · {t}</h3>
                      <p className="mt-2 text-xs leading-relaxed">{flowDetails[idx]}</p>
                    </div>
                  )}
                />
                {idx < arr.length - 1 && (
                  <span aria-hidden className="md:hidden absolute top-1/2 -right-3 -translate-y-1/2 z-10 grid place-items-center w-6 h-6 rounded-full bg-gold/90 text-forest-deep shadow-md">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SATAT CONTEXT
          ============================================================ */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-gold-deep tracking-[0.4em] text-xs">GOVERNMENT CONTEXT</p>
            <h2 className="font-display text-4xl text-foreground mt-3">
              Aligned with India's <span className="italic text-gold-deep">SATAT mission.</span>
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              SATAT (Sustainable Alternative Towards Affordable Transportation) is the Government of India initiative to set up 5,000 CBG plants and deliver 15 MMT of CBG annually by 2030. V5 Prime's CBG plant is being designed to plug directly into this national framework — secure off-take, structured pricing and policy support.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-background px-4 py-2 text-sm text-foreground">
              <Landmark className="w-4 h-4 text-gold-deep" />
              <span>Ministry of Petroleum &amp; Natural Gas · SATAT scheme</span>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {satatFeatures.map(({ i: Icon, t, d }) => (
              <div key={t} className="rounded-2xl border border-border bg-card p-6">
                <Icon className="w-6 h-6 text-gold-deep" />
                <h3 className="font-display text-lg text-foreground mt-3">{t}</h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          TECHNICAL SPECIFICATIONS
          ============================================================ */}
      <section className="py-24 bg-background">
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
                  ["Primary Feedstock", "Super Napier Grass (40-50 tonnes/acre/year)"],
                  ["Feedstock Harvests", "4-6 cuts per year"],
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

      {/* ============================================================
          MARKET & OFF-TAKE
          ============================================================ */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold-deep tracking-[0.4em] text-xs">MARKET &amp; OFF-TAKE</p>
          <h2 className="font-display text-4xl text-foreground mt-3 max-w-2xl">
            Where the <span className="italic text-gold-deep">CBG goes.</span>
          </h2>
          <div className="mt-12 -mx-6 sm:mx-0">
          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none px-6 sm:px-0 pb-3 sm:pb-0 scroll-smooth [-webkit-overflow-scrolling:touch]">
            {([
              { i: Bus, t: "Public Transport", d: "City bus fleets transitioning from diesel/CNG to clean CBG.", back: "State transport corporations across Telangana, Karnataka and Maharashtra have earmarked thousands of buses for CBG conversion — a stable, city-anchored off-take with predictable daily volumes." },
              { i: Truck, t: "Logistics & Trucking", d: "Long-haul commercial fleets seeking lower-emission fuel.", back: "OEMs like Tata, Ashok Leyland and Volvo already produce CBG-ready trucks. Fleet operators achieve 20–30% lower fuel cost per km versus diesel, with quicker refuelling than EV alternatives." },
              { i: Building2, t: "Industrial Heating", d: "Manufacturing units replacing LPG and furnace oil.", back: "Ceramics, glass, food processing and textile units switch to CBG for boiler and furnace duty — cutting emissions while qualifying for green-manufacturing incentives and export-market ESG scoring." },
              { i: Flame, t: "City Gas Distribution", d: "Blending into existing CGD networks via SATAT off-take.", back: "CBG is chemically identical to CNG, so it blends directly into piped natural gas networks — reaching households and PNG-based industries without any customer-side retrofit." },
            ] as const).map(({ i: Icon, t, d, back }, idx, arr) => (
              <div key={t} className="relative snap-start shrink-0 w-[80%] xs:w-[65%] sm:w-auto">
                <FlipCard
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
                {idx < arr.length - 1 && (
                  <span aria-hidden className="sm:hidden absolute top-1/2 -right-3 -translate-y-1/2 z-10 grid place-items-center w-6 h-6 rounded-full bg-gold/90 text-forest-deep shadow-md">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CIRCULAR ECONOMY
          ============================================================ */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-gold-deep tracking-[0.4em] text-xs">WASTE TO WEALTH</p>
          <h2 className="font-display text-4xl text-foreground mt-3">
            A truly <span className="italic text-gold-deep">circular ecosystem.</span>
          </h2>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            {[
              { i: Sprout, t: "Super Napier Grows" },
              { i: Recycle, t: "Harvest feeds CBG" },
              { i: Flame, t: "CBG fuels vehicles" },
              { i: Leaf, t: "Bio-fertilizer returns" },
            ].map(({ i: Icon, t }, idx) => (
              <div key={t} className="rounded-2xl border border-border bg-card p-6 relative">
                <Icon className="w-7 h-7 text-gold-deep mx-auto" />
                <p className="mt-3 font-medium text-foreground">{t}</p>
                {idx < 3 && <ArrowRight className="hidden md:block absolute top-1/2 -right-3 -translate-y-1/2 w-5 h-5 text-gold-deep" />}
              </div>
            ))}
          </div>
          <p className="mt-10 font-display italic text-xl text-foreground">Super Napier Grass → Clean Fuel → Healthy Soil</p>
        </div>
      </section>

      {/* ============================================================
          CBG PLANT GALLERY
          ============================================================ */}
      <section className="py-20 bg-secondary">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-gold-deep tracking-[0.4em] text-xs">INSIDE THE PLANT</p>
          <h2 className="font-display text-3xl sm:text-4xl text-foreground mt-3 max-w-2xl">
            Engineered for <span className="italic text-gold-deep">clean output.</span>
          </h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              { src: cbgPlant2, cap: "Digester tanks · 18 TPD capacity" },
              { src: cbgPlant, cap: "Compression & scrubbing skid" },
              { src: cbgPlant3, cap: "CBG cascade & pipelines" },
            ].map((im, i) => (
              <figure key={i} className="group relative overflow-hidden rounded-2xl border border-gold/25">
                <img src={im.src} alt={im.cap} width={1600} height={1000} loading="lazy"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-[11px] tracking-widest uppercase text-cream">
                  {im.cap}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          IMPACT STATS BANNER
          ============================================================ */}
      <section className="bg-forest-deep text-cream py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-4">
          {[
            { i: Sprout, k: "High-Yield", v: "Super Napier Grass" },
            { i: TrendingUp, k: "70%", v: "Crop Value Share" },
            { i: Gift, k: "₹12,000", v: "Annual Food Credit" },
            { i: Globe2, k: "Growing", v: "Global Market" },
          ].map(({ i: Icon, k, v }) => (
            <div key={v} className="flex items-center gap-4">
              <span className="grid place-items-center w-11 h-11 rounded-full bg-gold/15 text-gold shrink-0">
                <Icon className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <div className="font-display text-2xl sm:text-3xl text-gold">{k}</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-cream/75 mt-0.5">{v}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          CTA BANNER
          ============================================================ */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-3xl border border-gold/25 bg-cream/60 px-6 sm:px-10 py-8 sm:py-10 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8"
            style={{ boxShadow: "var(--shadow-elegant)" }}>
            <span className="grid place-items-center w-14 h-14 rounded-full text-forest-deep shrink-0"
              style={{ background: "var(--gradient-gold)" }}>
              <Sprout className="w-6 h-6" />
            </span>
            <div className="flex-1 min-w-0">
              <h3 className="font-display text-2xl sm:text-3xl text-foreground">Invest in Super Napier Grass Today</h3>
              <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl">
                Land at ₹331/sq yd · 70% crop value · ₹12,000 annual food credit.
                Perfect feedstock for our CBG plant — sustainable and profitable.
              </p>
            </div>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-forest-deep shrink-0"
              style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}>
              Invest Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          FAQ SECTION - NEW
          ============================================================ */}
      <FaqSection />

      <SiteFooter />
    </main>
  );
}