import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import {
  ArrowRight, ArrowLeft, ChevronRight, MapPin, ShieldCheck, TrendingUp,
  Award, Users, Phone, Mail, Building2, Telescope, Gem, Gauge, Trophy,
  FileCheck, Sparkles, Facebook, Instagram, Linkedin, Youtube,
  Target, Eye, Plus, Minus, Globe,
} from "lucide-react";
import { useState } from "react";
import heroPlots from "@/assets/hero-plots.jpg";
import orchardImg from "@/assets/orchard.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "V5 Prime — Vision to Victory | Premium Plots in Hyderabad" },
      {
        name: "description",
        content:
          "We don't just sell plots. We create winning futures. V5 Prime — 5 Commitments. 1 Promise. Your trust, our responsibility. DTCP / RERA approved plots across Hyderabad, Telangana.",
      },
      { property: "og:title", content: "V5 Prime — Vision to Victory" },
      {
        property: "og:description",
        content:
          "Plots today. Prosperity tomorrow. Victory forever. Choose wisely, invest confidently, win big with V5 Prime.",
      },
    ],
  }),
  component: HomePage,
});

/* ---------- Data ---------- */

const projects = [
  { img: orchardImg, title: "Cloud Farming", meta: "Sustainable Agricultural Plots · 250+ acres", location: "Hyderabad Green Belt" },
];

const services = [
  { icon: Telescope, t: "Vision Scouting", d: "High-potential locations identified before the market catches on." },
  { icon: Gem, t: "Value Curation", d: "Right price today, strong appreciation tomorrow — always transparent." },
  { icon: ShieldCheck, t: "Legal Verification", d: "Clear titles, DTCP / RERA approvals, zero-risk documentation." },
  { icon: Gauge, t: "Fast Execution", d: "Quick site visits, quick paperwork, quick registration — no delays." },
  { icon: Trophy, t: "Winning Investments", d: "Curated plots that build family legacy and long-term wealth." },
  { icon: Users, t: "Lifetime Advisory", d: "We stay with you after purchase — resale, plotting, next opportunity." },
];

const realEstateServices = [
  { icon: Telescope, title: "Property Consulting", desc: "Expert guidance to help you find the perfect plot matching your goals and budget." },
  { icon: MapPin, title: "Site Visits", desc: "Personalized on-site tours to evaluate location, surroundings, and development potential." },
  { icon: ShieldCheck, title: "Legal Assistance", desc: "Complete verification of titles, approvals, and documentation for a hassle-free purchase." },
  { icon: TrendingUp, title: "Investment Planning", desc: "Strategic advice to maximize returns and build long-term wealth through real estate." },
  { icon: Users, title: "After-Sales Support", desc: "Dedicated support for registration, resale, and any queries long after your purchase." },
];

/* ---------- Sections ---------- */

function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-forest-deep text-cream">
      {/* Background image with dark overlay */}
      <img
        src={heroPlots}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, oklch(0.09 0.015 260 / 0.92) 0%, oklch(0.09 0.015 260 / 0.6) 55%, oklch(0.09 0.015 260 / 0.35) 100%)",
        }}
      />

      {/* Side dots */}
      <div className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 flex-col gap-3 z-10">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`w-2 h-2 rounded-full ${i === 0 ? "bg-gold" : "bg-cream/30"}`}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 pt-32 pb-16 w-full">
        <div className="max-w-2xl">
          <h1
            className="font-display font-normal text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight"
            style={{ animation: "v5-rise 0.9s ease-out both" }}
          >
            We don't just <br />
            sell plots. <span className="italic text-gold">We build futures.</span>
          </h1>
          <p
            className="mt-7 max-w-md text-cream/75 leading-relaxed text-[15px]"
            style={{ animation: "v5-rise 1s ease-out 0.2s both" }}
          >
            Premium DTCP / RERA-approved plots across Hyderabad's fastest-growing
            corridors — curated with vision, verified for value, and delivered with a
            promise of victory.
          </p>
          <div className="mt-9" style={{ animation: "v5-rise 1s ease-out 0.4s both" }}>
            <Link
              to="/showcase"
              className="inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium text-forest-deep"
              style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
            >
              View Our Projects
              <span className="grid place-items-center w-7 h-7 rounded-full bg-forest-deep/15">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom curved divider into cream */}
      <svg
        aria-hidden
        className="absolute bottom-0 inset-x-0 w-full h-16 sm:h-24 text-background"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
      >
        <path d="M0,60 Q720,0 1440,60 L1440,100 L0,100 Z" fill="currentColor" />
      </svg>
    </section>
  );
}

function FeaturedProjects() {
  const cloudFarmingPoints = [
    "250+ acres of sustainable premium orchards in partnership with Sashi's Agro Foods",
    "Premium crops — pomegranate, anjeer & mosambi with integrated pest management",
    "Smart agriculture layer — drones, soil sensors, CCTV & real-time investor dashboard",
    "Redundant water security — 4 KM pipeline, ponds & drip network across the farm",
    "Natural farming practices with lab-verified residue-free produce standards",
    "9-month water security & 2000+ acre expansion vision across Telangana",
  ];

  return (
    <section className="relative py-24 bg-background text-foreground overflow-hidden">
      {/* Decorative botanical corners */}
      <BotanicalCorner className="left-0 top-10 rotate-0" />
      <BotanicalCorner className="right-0 top-10 -scale-x-100" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase">Our Projects</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Featured Projects</h2>
        </div>

        <div className="relative mt-14">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <article className="group">
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={projects[0].img}
                  alt={projects[0].title}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </article>
            <div>
              <h3 className="font-display text-3xl leading-tight">{projects[0].title}</h3>
              <p className="text-sm text-muted-foreground mt-2">{projects[0].meta} · {projects[0].location}</p>
              <ul className="mt-6 space-y-3">
                {cloudFarmingPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-foreground">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  to="/showcase"
                  className="inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium text-forest-deep"
                  style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
                >
                  Explore Projects
                  <span className="grid place-items-center w-7 h-7 rounded-full bg-forest-deep/15">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBand() {
  const stats = [
    { icon: FileCheck, val: "1500+", label: "Plots Registered" },
    { icon: Sparkles, val: "98%", label: "Client Satisfaction" },
    { icon: Users, val: "Skilled", label: "Expert Advisors" },
    { icon: Award, val: "Quality", label: "Assured" },
  ];
  return (
    <section className="relative bg-forest-deep text-cream overflow-hidden">
      {/* top curve */}
      <svg aria-hidden className="absolute top-0 inset-x-0 w-full h-16 text-background" viewBox="0 0 1440 100" preserveAspectRatio="none">
        <path d="M0,40 Q720,100 1440,40 L1440,0 L0,0 Z" fill="currentColor" />
      </svg>
      {/* bottom curve */}
      <svg aria-hidden className="absolute bottom-0 inset-x-0 w-full h-16 text-background" viewBox="0 0 1440 100" preserveAspectRatio="none">
        <path d="M0,60 Q720,0 1440,60 L1440,100 L0,100 Z" fill="currentColor" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-6 py-28 grid lg:grid-cols-[380px_1fr] gap-14 items-center">
        {/* Big years number */}
        <div className="text-center lg:text-left">
          <div className="font-display leading-none">
            <span className="text-gold text-[9rem] sm:text-[11rem]">8+</span>
          </div>
          <p className="font-display italic text-2xl text-cream/90 -mt-4">Years</p>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.4em] text-gold uppercase">Built on Trust</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl leading-tight">
            Experience That Builds Confidence
          </h2>
          <p className="mt-5 text-cream/70 max-w-2xl leading-relaxed text-[15px]">
            For over 8 years, V5 Prime has delivered exceptional plotted-land and
            layout-development solutions across Telangana. From vision to
            registration, we bring transparency, verified paperwork, and craftsmanship
            to every acre we sell.
          </p>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(({ icon: Icon, val, label }) => (
              <div key={label} className="flex items-start gap-3">
                <span className="grid place-items-center w-11 h-11 rounded-full border border-gold/40 text-gold shrink-0">
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </span>
                <div>
                  <div className="font-display text-xl text-cream">{val}</div>
                  <div className="text-[11px] tracking-widest uppercase text-cream/60 mt-0.5">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="relative py-24 bg-background text-foreground overflow-hidden">
      <BotanicalCorner className="left-0 top-16" />
      <BotanicalCorner className="right-0 top-16 -scale-x-100" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase">Our Commitment</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Our Values</h2>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {services.map(({ icon: Icon, t, d }) => (
            <div key={t} className="text-center">
              <div className="mx-auto grid place-items-center w-20 h-20 rounded-full border border-gold/40 text-gold-deep transition-transform hover:-translate-y-1">
                <Icon className="w-8 h-8" strokeWidth={1.3} />
              </div>
              <h3 className="mt-5 font-display text-base leading-tight">{t}</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RealEstateServices() {
  return (
    <section id="services" className="relative py-24 bg-background text-foreground overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase">What We Offer</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Our Services</h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {realEstateServices.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group relative rounded-lg border border-gold/20 bg-cream/50 p-6 text-center hover:border-gold/40 transition-colors">
              <div className="mx-auto grid place-items-center w-16 h-16 rounded-full border border-gold/40 text-gold-deep">
                <Icon className="w-7 h-7" strokeWidth={1.3} />
              </div>
              <h3 className="mt-5 font-display text-base leading-tight">{title}</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactFooter() {
  return (
    <footer id="contact" className="relative bg-forest-deep text-cream overflow-hidden">
      <svg aria-hidden className="absolute top-0 inset-x-0 w-full h-16 text-background" viewBox="0 0 1440 100" preserveAspectRatio="none">
        <path d="M0,40 Q720,100 1440,40 L1440,0 L0,0 Z" fill="currentColor" />
      </svg>
      <BotanicalCorner className="left-0 bottom-4 opacity-30" tone="gold" />

      <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-10">
        <div className="grid lg:grid-cols-3 gap-14 items-start">
          <div>
            <h3 className="font-display text-4xl sm:text-5xl leading-tight">
              Let's Build <br />
              <span className="italic text-gold">Something Great Together</span>
            </h3>
            <p className="mt-5 text-cream/70 text-sm max-w-sm">
              Have a plot in mind? Let's discuss how we can bring your vision to life.
            </p>
            <Link
              to="/"
              hash="contact"
              className="mt-7 inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium text-forest-deep"
              style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
            >
              Get in Touch
              <span className="grid place-items-center w-7 h-7 rounded-full bg-forest-deep/15">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>

          <div className="space-y-5">
            {[
              { icon: Phone, v: "+91 90000 00000" },
              { icon: Mail, v: "hello@v5prime.com" },
              { icon: MapPin, v: "V5 Prime, Financial District, Hyderabad, Telangana 500032" },
            ].map(({ icon: Icon, v }) => (
              <div key={v} className="flex items-start gap-4">
                <span className="grid place-items-center w-10 h-10 rounded-full border border-gold/40 text-gold shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <p className="text-cream/90 text-[15px] leading-relaxed">{v}</p>
              </div>
            ))}
          </div>

          <div className="lg:text-right">
            <div className="inline-flex items-center gap-3">
              <span className="grid place-items-center h-12 w-12 rounded-sm border border-gold/60">
                <Building2 className="w-6 h-6 text-gold" strokeWidth={1.5} />
              </span>
              <span className="leading-tight text-left">
                <span className="block font-display text-xl tracking-[0.28em]">V5 PRIME</span>
                <span className="block text-[9px] tracking-[0.32em] text-gold/80 uppercase">Vision to Victory</span>
              </span>
            </div>
            <div className="mt-6 flex lg:justify-end gap-3">
              {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid place-items-center w-9 h-9 rounded-full border border-cream/20 text-cream/80 hover:text-gold hover:border-gold transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/50">
          <span>© 2026 V5 Prime. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold">Privacy Policy</a>
            <a href="#" className="hover:text-gold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function BotanicalCorner({ className = "", tone = "muted" }: { className?: string; tone?: "muted" | "gold" }) {
  const stroke = tone === "gold" ? "oklch(0.72 0.13 78)" : "oklch(0.55 0.08 130 / 0.5)";
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 200"
      className={`pointer-events-none absolute w-40 sm:w-52 opacity-70 ${className}`}
      fill="none"
      stroke={stroke}
      strokeWidth="1.2"
    >
      <path d="M10,180 Q30,100 90,60 Q140,30 190,20" />
      <path d="M50,160 Q60,140 80,130" />
      <path d="M80,120 Q95,105 115,100" />
      <path d="M120,80 Q135,70 160,65" />
      <ellipse cx="45" cy="150" rx="10" ry="4" transform="rotate(-30 45 150)" />
      <ellipse cx="85" cy="115" rx="10" ry="4" transform="rotate(-40 85 115)" />
      <ellipse cx="130" cy="75" rx="10" ry="4" transform="rotate(-50 130 75)" />
    </svg>
  );
}

/* ---------- Page ---------- */

function HomePage() {
  return HomePageInner();
}

function AboutSection() {
  return (
    <section id="about" className="relative py-24 bg-background text-foreground overflow-hidden scroll-mt-24">
      <BotanicalCorner className="left-0 top-16" />
      <BotanicalCorner className="right-0 top-16 -scale-x-100" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase">About V5 Prime</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            Five commitments. <span className="italic text-gold-deep">One promise.</span>
          </h2>
          <p className="mt-5 max-w-2xl mx-auto text-muted-foreground leading-relaxed text-[15px]">
            V5 Prime Projects is a Hyderabad-based real estate developer built on a single idea — Vision to Victory. Every plot we sell is chosen for its future, verified end-to-end, and delivered with velocity so you walk away with confidence.
          </p>
        </div>
        <div className="mt-14 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-gold/20 bg-cream/40 p-10">
            <Target className="w-8 h-8 text-gold-deep" />
            <h3 className="font-display text-2xl mt-4">Our Mission</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              To make plot ownership straightforward, transparent and rewarding — right price today, real value tomorrow, backed by verified paperwork every step of the way.
            </p>
          </div>
          <div className="rounded-2xl border border-gold/20 bg-cream/40 p-10">
            <Eye className="w-8 h-8 text-gold-deep" />
            <h3 className="font-display text-2xl mt-4">Our Vision</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              To become Hyderabad's most trusted plot developer — turning every acquisition into a long-term win for the families and investors who trust us.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const faqs = [
  { q: "Who is V5 Prime?", a: "V5 Prime Projects Pvt Ltd is a Hyderabad-based real estate developer specialising in DTCP / RERA approved plots across the Hyderabad–Telangana growth corridor." },
  { q: "What does 'Vision to Victory' mean?", a: "It's the guiding idea behind every project — five commitments (Vision, Value, Verification, Velocity, Victory) that turn a plot purchase into a long-term win." },
  { q: "Are your plots legally clear?", a: "Yes. Every project ships with clear titles, complete legal due diligence and DTCP / RERA approvals. Verification is a promise, not a feature." },
  { q: "What kind of returns can I expect?", a: "Our locations are chosen for high appreciation potential. We share micro-market research and comparable transactions so you can invest with facts, not hype." },
  { q: "How fast is your process?", a: "Velocity is a commitment — instant response to queries, quick site visits and smooth registration. Most deals close in days, not weeks." },
  { q: "How do I book a site visit?", a: "Call the number on this page or drop us a note through the contact section. We'll arrange a guided tour at a time that works for you." },
];

function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 bg-secondary text-foreground scroll-mt-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase">Frequently Asked</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            Questions, <span className="italic text-gold-deep">answered.</span>
          </h2>
        </div>
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="rounded-2xl border border-gold/20 bg-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-lg">{f.q}</span>
                  {isOpen ? <Minus className="w-5 h-5 text-gold-deep shrink-0" /> : <Plus className="w-5 h-5 text-gold-deep shrink-0" />}
                </button>
                {isOpen && (
                  <p className="px-6 pb-6 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ContactMap() {
  return (
    <section id="location" className="relative py-24 bg-background text-foreground scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase">Get In Touch</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            Talk to <span className="italic text-gold-deep">our team.</span>
          </h2>
        </div>
        <div className="mt-12 grid lg:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-gold/20 bg-cream/40 p-8">
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-lg flex items-center justify-center text-cream shrink-0" style={{ background: "var(--gradient-gold)" }}>
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">Phone</div>
                  <span className="font-display text-lg">+91 90000 00000</span>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-lg flex items-center justify-center text-cream shrink-0" style={{ background: "var(--gradient-gold)" }}>
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">Region</div>
                  <div className="font-display text-base leading-snug">Hyderabad | Telangana</div>
                  <p className="mt-2 text-xs text-muted-foreground">Site visits arranged on request.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-lg flex items-center justify-center text-cream shrink-0" style={{ background: "var(--gradient-gold)" }}>
                  <Globe className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">Web</div>
                  <a href="https://www.v5prime.com" target="_blank" rel="noreferrer" className="font-display text-lg hover:text-gold-deep">www.v5prime.com</a>
                </div>
              </div>
            </div>
            <Link to="/showcase" className="mt-8 inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium text-forest-deep"
              style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}>
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="rounded-3xl overflow-hidden border border-gold/20" style={{ boxShadow: "var(--shadow-elegant)" }}>
            <iframe
              title="V5 Prime — Hyderabad"
              src="https://www.google.com/maps?q=Hyderabad,+Telangana,+India&output=embed"
              className="w-full h-full min-h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePageInner() {
  return (
    <main data-theme="brochure" className="min-h-screen">
      <SiteNav transparent />
      <Hero />
      <FeaturedProjects />
      <TrustBand />
      <Services />
      <RealEstateServices />
      <FaqSection />
      <ContactMap />
      <ContactFooter />
    </main>
  );
}