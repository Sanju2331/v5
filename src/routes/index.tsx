import React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import {
  ArrowRight, ArrowLeft, MapPin, ShieldCheck, TrendingUp,
  Award, Users, Phone, Mail, Building2, Telescope, Gauge, Trophy,
  FileCheck, Sparkles, Facebook, Instagram, Linkedin, Youtube,
  Mouse, Map, Briefcase, Compass, Building, ChevronDown,
  Leaf, FlaskConical, Activity, Store, Sprout, Zap, Key, Droplets, Camera,
  MousePointerClick
} from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { driveImg } from "@/lib/gallery-media";

import logo from "@/assets/logo.png";
// Hero images
import heroPlots from "@/assets/hero-slide-2.png";
const heroSlide2 = "https://images.unsplash.com/photo-1528580152190-66d551db2e06?q=80&w=1170&auto=format&fit=crop";
const heroSlide3 = "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1170&auto=format&fit=crop";

// Other Images
const orchardImg = "https://images.unsplash.com/photo-1528580152190-66d551db2e06?q=80&w=1170&auto=format&fit=crop";
const imgResidential = "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&auto=format&fit=crop";
const imgCommercial = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop";
const imgExperience = "https://i.pinimg.com/736x/01/7f/7c/017f7c711c5945e3217b2af2b5f84bfb.jpg";
const imgBenefit1 = "https://i.pinimg.com/1200x/1d/ea/01/1dea01acbf1849f8fc12a8d8a0d1f8f4.jpg";
const imgBenefit2 = "https://i.pinimg.com/1200x/17/59/1f/17591f92ac557f8e85782bf220c3041e.jpg";
const imgBenefit3 = "https://i.pinimg.com/control1/1200x/02/1f/18/021f18172ec935dba2eabff461371457.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "V5 Prime — Vision to Victory | Premium Plots in Hyderabad" },
      {
        name: "description",
        content:
          "We don't just sell plots. We create winning investments. V5 Prime — 5 Commitments. 1 Promise. Your trust, our responsibility. Premium approved plots across Hyderabad, Telangana.",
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

/* ---------- Sections ---------- */

function Hero() {
  // Only 3 slides now - the 4th slide's image (driveImg) is moved to the 3rd slide
  const slides = useMemo(() => [
    {
      img: heroSlide2,
      eyebrow: "Premium Real Estate",
      title: (
        <>
          EVERY FORTUNE<br/>
          <span className="block italic normal-case font-normal text-gold mt-3 tracking-tight">
            BEGINS WITH land.
          </span>
        </>
      ),
      body: "Discover strictly approved open plots situated in Hyderabad's fastest-growing residential and commercial corridors.",
    }, 
    {
      img: heroPlots,
      eyebrow: "V5 Prime Projects Pvt Ltd",
      title: (
        <>
          The location pays<br/>
          <span className="block italic normal-case font-normal text-gold mt-3 tracking-tight">
            you back every year.
          </span>
        </>
      ),
      body: "We don't just sell plots. We create winning futures. Choose wisely, invest confidently, and secure your family's legacy.",
    },
    {
      // Using the 4th slide's image here (driveImg)
      img: driveImg("1YZRCJ14QoQSMwM6sREPyHGaXOFBlABus"),
      eyebrow: "Trust & Transparency",
      title: (
        <>
          Make your winning move<br/>
          <span className="block italic normal-case font-normal text-gold mt-3 tracking-tight">
            with V5 Prime.
          </span>
        </>
      ),
      body: "Every acre we acquire goes through rigorous legal verification so you can invest with absolute peace of mind. Vision. Value. Verification. Velocity. Victory. Your trust is our ultimate responsibility.",
    },
  ], []);

  const [i, setI] = useState(0);
  useEffect(() => {
    if (typeof document !== "undefined" && document.hidden) return;
    const t = window.setInterval(() => {
      if (!document.hidden) setI((v) => (v + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(t);
  }, [slides.length]);

  const s = slides[i];
  return (
    <section className="relative h-[85svh] min-h-[600px] sm:h-[100svh] flex items-center overflow-hidden bg-forest-deep text-cream">
      {slides.map((sl, idx) => (
        <img
          key={idx}
          src={sl.img}
          alt=""
          aria-hidden
          loading={idx === 0 ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={idx === 0 ? "high" : "low"}
          className={`absolute inset-0 w-full h-full object-cover object-[50%_28%] sm:object-center transition-opacity duration-700 will-change-[opacity] ${
            idx === i ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-transparent to-black/30" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-10 pt-24 sm:pt-32 pb-16 sm:pb-24 w-full">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_320px] gap-10 items-center">
          <div key={i} className="max-w-2xl min-w-0">
            <p className="text-[11px] tracking-[0.4em] uppercase text-gold/90 drop-shadow-md font-semibold">
              {s.eyebrow}
            </p>
            <h1 className="mt-4 sm:mt-5 font-display font-normal text-[2rem] sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight uppercase text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
              {s.title}
            </h1>
            <p className="mt-5 sm:mt-6 max-w-md text-white/95 leading-relaxed text-[15px] font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              {s.body}
            </p>
            <div className="mt-7 sm:mt-8 flex items-center gap-4 flex-wrap">
              <Link
                to="/showcase"
                className="inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium text-forest-deep transition-transform hover:scale-105"
                style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
              >
                Explore Our Projects
                <span className="grid place-items-center w-7 h-7 rounded-full bg-forest-deep/15">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex flex-col gap-5 justify-self-end">
            {[
              { icon: Map, val: "Strategic", desc: "Acquiring lands in Hyderabad's high-growth corridors." },
              { icon: FileCheck, val: "Verified", label: "Clear Titles", desc: "100% strictly approved layouts with rigorous legal scrutiny." },
            ].map(({ icon: Icon, val, desc }) => (
              <div
                key={val}
                className="w-[300px] rounded-2xl border border-white/20 bg-black/40 backdrop-blur-xl p-5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]"
              >
                <span className="grid place-items-center w-10 h-10 rounded-full bg-gold/20 text-gold border border-gold/30">
                  <Icon className="w-4 h-4" strokeWidth={1.6} />
                </span>
                <div className="mt-4 font-display text-4xl text-cream">{val}</div>
                <p className="mt-2 text-[12px] leading-relaxed text-cream/75">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 sm:mt-12 flex items-center gap-4 sm:gap-6 flex-wrap">
          <button
            aria-label="Previous slide"
            onClick={() => setI((v) => (v - 1 + slides.length) % slides.length)}
            className="grid place-items-center w-10 h-10 rounded-full border border-cream/40 bg-black/20 backdrop-blur-sm text-cream hover:border-gold hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-[3px] rounded-full transition-[width,background-color] ${
                  idx === i ? "w-10 bg-gold shadow-[0_0_8px_rgba(212,175,55,0.8)]" : "w-5 bg-cream/40 hover:bg-cream/70"
                }`}
              />
            ))}
          </div>
          <button
            aria-label="Next slide"
            onClick={() => setI((v) => (v + 1) % slides.length)}
            className="grid place-items-center w-10 h-10 rounded-full border border-cream/40 bg-black/20 backdrop-blur-sm text-cream hover:border-gold hover:text-gold transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <span className="ml-1 sm:ml-2 text-[11px] tracking-[0.3em] uppercase text-cream/80 font-mono drop-shadow-md">
            {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="hidden sm:flex absolute bottom-24 sm:bottom-28 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-gold/80 hover:text-gold transition-colors">
        <span className="grid place-items-center w-7 h-11 rounded-full border border-gold/50 shadow-md">
          <Mouse className="w-3.5 h-3.5" />
        </span>
        <span className="text-[10px] tracking-[0.3em] uppercase font-bold drop-shadow-md">Scroll Down</span>
      </div>

      <svg
        aria-hidden
        className="absolute bottom-0 inset-x-0 w-full h-16 sm:h-20 text-background"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
      >
        <path d="M0,60 Q720,0 1440,60 L1440,100 L0,100 Z" fill="currentColor" />
      </svg>
    </section>
  );
}

function AboutV5Prime() {
  return (
    <section className="relative py-20 sm:py-24 bg-white text-forest-deep overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl border border-gold/20 order-2 lg:order-1">
            <img src={logo} alt="About V5 Prime" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent" />
            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-xl border border-gold/30 shadow-lg">
              <div className="font-display text-3xl text-gold-deep">UNIQUE</div>
              <div className="text-[10px] uppercase tracking-widest font-bold mt-1 text-forest-deep">project in india</div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-[11px] tracking-[0.4em] uppercase text-gold-deep font-semibold">About V5 Prime</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-tight text-forest-deep">
              Building Legacy <br/><span className="italic text-gold-deep">Through Land.</span>
            </h2>
            <p className="mt-6 text-sm text-forest/80 leading-relaxed">
              V5 Prime Projects Pvt Ltd is a premier real estate organization dedicated to redefining the standard of land investments in Hyderabad. We bridge the gap between high-yield potential and absolute security. 
            </p>
            <p className="mt-4 text-sm text-forest/80 leading-relaxed">
              Whether you are looking for premium residential layouts, commercial zones in high-growth corridors, or participating in our flagship Cloud Farming initiatives, we ensure that every square yard you acquire is a stepping stone to generational wealth.
            </p>
            <div className="mt-8 flex items-center gap-6">
              <div className="flex flex-col">
                <span className="font-display text-2xl text-gold-deep">100%</span>
                <span className="text-[10px] tracking-wider uppercase text-muted-foreground mt-1">Clear Titles</span>
              </div>
              <div className="w-[1px] h-10 bg-border" />
              <div className="flex flex-col">
                <span className="font-display text-2xl text-gold-deep">250+</span>
                <span className="text-[10px] tracking-wider uppercase text-muted-foreground mt-1">Acres Developed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Commitments() {
  const commitmentsList = [
    { 
      icon: Telescope, 
      t: "VISION", 
      sub: "See tomorrow. Invest today.", 
      bullets: ["High-growth locations", "Future-focused planning", "Data-backed insights"] 
    },
    { 
      icon: TrendingUp, 
      t: "VALUE", 
      sub: "Right price. Real growth.", 
      bullets: ["Prime locations", "Strong appreciation", "Transparent pricing"] 
    },
    { 
      icon: ShieldCheck, 
      t: "VERIFICATION", 
      sub: "100% clear. 0% risk.", 
      bullets: ["Legal due diligence", "Approved projects only", "Complete transparency"] 
    },
    { 
      icon: Gauge, 
      t: "VELOCITY", 
      sub: "Fast decisions. Faster execution.", 
      bullets: ["Instant response", "Quick site visits", "Smooth deal closure"] 
    },
    { 
      icon: Trophy, 
      t: "VICTORY", 
      sub: "Your success is the goal.", 
      bullets: ["Smart investments", "Long-term growth", "Trusted relationships"] 
    },
  ];

  return (
    <section className="relative py-24 bg-forest-deep text-cream overflow-hidden border-y border-gold/20">
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <span className="grid place-items-center h-16 w-16 rounded-sm border-2 border-gold text-gold bg-gold/10 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
              <Building2 className="w-8 h-8" strokeWidth={1.5} />
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl tracking-wider text-white drop-shadow-sm">VISION TO VICTORY</h2>
          <p className="mt-4 text-[14px] sm:text-[16px] tracking-[0.4em] uppercase text-gold font-semibold">Our Core Philosophy</p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="h-[1px] w-12 bg-gold/30" />
            <div className="w-2 h-2 rotate-45 bg-gold/60" />
            <div className="h-[1px] w-12 bg-gold/30" />
          </div>
        </div>

        <div className="grid md:grid-cols-5 gap-6 divide-y md:divide-y-0 md:divide-x divide-gold/20">
          {commitmentsList.map(({ icon: Icon, t, sub, bullets }) => (
            <div key={t} className="pt-8 md:pt-0 md:px-4 first:pl-0 flex flex-col items-center text-center">
              <div className="grid place-items-center w-20 h-20 rounded-full border border-gold/50 text-gold shadow-[0_0_15px_rgba(212,175,55,0.15)] mb-6 bg-gold/10">
                <Icon className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-xl text-gold tracking-widest">{t}</h3>
              <p className="mt-2 text-sm text-cream/90 font-medium h-10">{sub}</p>
              <ul className="mt-4 space-y-2 text-[12px] text-cream/70 text-left w-full max-w-[180px]">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center flex items-center justify-center gap-4">
          <div className="h-[1px] w-16 bg-gold/30" />
          <p className="text-gold tracking-[0.2em] text-sm uppercase font-bold drop-shadow-md">We don't sell plots. We create winning investments.</p>
          <div className="h-[1px] w-16 bg-gold/30" />
        </div>
      </div>
    </section>
  );
}

function ProjectHub() {
  const [hovered, setHovered] = useState<number | null>(null);

  const projects = [
    {
      id: "PROJECT A",
      title: "Cloud Farming",
      tag: "Premium Orchards",
      link: "/showcase",
      img: "https://i.pinimg.com/1200x/b0/ee/6f/b0ee6fb563516d38e5484f0b0c24683e.jpg",
      desc: "Experience our flagship 250+ acre managed agricultural ecosystem. The healthiest soil is the greatest wealth.",
      stats: [
        { label: "Total Scale", value: "250+ Acres" },
        { label: "Crop Share", value: "30% Annual" }
      ],
      icon: Sprout
    },
    {
      id: "PROJECT B",
      title: "CBG Napier Grass",
      tag: "Renewable Energy",
      link: "/orchards",
      img: "https://i.pinimg.com/control1/736x/ae/39/ef/ae39efb15f8c7bf8d71e9e86b0127b4d.jpg",
      desc: "Fast-growing biomass crop fueling the proposed Compressed Biogas (CBG) renewable energy plant.",
      stats: [
        { label: "Capacity", value: "18 TPD" },
        { label: "Yield Share", value: "15% Biomass" }
      ],
      icon: Zap
    },
    {
      id: "PROJECT C",
      title: "Organic Store",
      tag: "Direct to Consumer",
      link: "/organic-store",
      img: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1024&auto=format&fit=crop",
      desc: "Farms producing fresh, lab-verified fruits and vegetables directly supplying our integrated Organic Stores.",
      stats: [
        { label: "Food Credits", value: "₹25k / Year" },
        { label: "Quality", value: "100% Verified" }
      ],
      icon: Store
    }
  ];

  return (
    <section className="relative py-24 bg-background text-foreground overflow-hidden border-b border-border">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase font-semibold">The Ecosystem</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-forest-deep">Interactive Portfolio</h2>
        </div>

        <div className="flex flex-col xl:flex-row items-center justify-center gap-10 xl:gap-16 min-h-[500px]">
          
          {/* LEFT PANEL - Dynamic Info - Text now outside and not cut */}
          <div className="w-full xl:w-[280px] flex flex-col items-center xl:items-end text-center xl:text-right h-full justify-center order-2 xl:order-1 min-h-[180px]">
            <AnimatePresence mode="wait">
              {hovered !== null ? (
                <motion.div
                  key={`left-${hovered}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <span className="inline-block px-3 py-1 rounded-full border border-gold/40 bg-gold/10 text-gold-deep tracking-[0.2em] text-[10px] font-bold uppercase">
                    {projects[hovered].tag}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl text-forest-deep leading-tight">
                    {projects[hovered].title}
                  </h3>
                  <p className="text-sm text-forest/70 leading-relaxed max-w-sm">
                    {projects[hovered].desc}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="left-default"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center xl:items-end"
                >
                  <MousePointerClick className="w-8 h-8 text-gold mb-4 animate-bounce" />
                  <p className="font-display text-xl text-forest-deep">Hover over a sector</p>
                  <p className="text-xs text-forest/50 uppercase tracking-widest mt-1">To explore the ecosystem</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CENTER CIRCLE - The Pizza Slices */}
          <div className="relative w-[340px] sm:w-[480px] aspect-square shrink-0 order-1 xl:order-2">
            
            {/* Center Pin / Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 sm:w-28 sm:h-28 bg-forest-deep rounded-full border-[4px] sm:border-[6px] border-white z-30 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.4)] pointer-events-none">
              <span className="grid place-items-center w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gold/20 text-gold mb-1">
                <Leaf className="w-3 h-3 sm:w-4 sm:h-4" />
              </span>
              <span className="font-display text-[8px] sm:text-[12px] text-gold tracking-widest uppercase text-center leading-tight px-2">V5 Prime</span>
            </div>

            {/* SLICE 1 (TOP) - Cloud Farming */}
            <motion.div 
              className="absolute top-0 left-0 w-full h-1/2 rounded-t-full border-[4px] border-white overflow-hidden cursor-pointer shadow-xl z-10"
              animate={{ 
                y: hovered === 0 ? -24 : 0,
                scale: hovered === 0 ? 1.02 : 1,
                zIndex: hovered === 0 ? 20 : 10
              }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onMouseEnter={() => setHovered(0)}
              onMouseLeave={() => setHovered(null)}
            >
              <Link to={projects[0].link} className="block w-full h-full group">
                <img src={projects[0].img} alt={projects[0].title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100" />
                <div className={`absolute inset-0 transition-colors duration-500 ${hovered !== null && hovered !== 0 ? 'bg-black/70' : 'bg-forest-deep/60 group-hover:bg-forest-deep/20'}`} />
                
                {/* Text positioned in the top area of the slice */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pt-8 sm:pt-10 px-6 text-center z-20">
                  <span className="text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-gold font-bold mb-1 drop-shadow-md">{projects[0].id}</span>
                  <h3 className="font-display text-xl sm:text-2xl text-white drop-shadow-md">{projects[0].title}</h3>
                </div>
              </Link>
            </motion.div>

            {/* SLICE 2 (BOTTOM LEFT) - Napier Grass */}
            <motion.div 
              className="absolute bottom-0 left-0 w-1/2 h-1/2 rounded-bl-full border-[4px] border-white overflow-hidden cursor-pointer shadow-xl z-10"
              animate={{ 
                x: hovered === 1 ? -12 : 0, 
                y: hovered === 1 ? 12 : 0,
                scale: hovered === 1 ? 1.02 : 1,
                zIndex: hovered === 1 ? 20 : 10
              }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onMouseEnter={() => setHovered(1)}
              onMouseLeave={() => setHovered(null)}
            >
              <Link to={projects[1].link} className="block w-full h-full group">
                <img src={projects[1].img} alt={projects[1].title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100" />
                <div className={`absolute inset-0 transition-colors duration-500 ${hovered !== null && hovered !== 1 ? 'bg-black/70' : 'bg-forest-deep/60 group-hover:bg-forest-deep/20'}`} />
                
                {/* Text positioned in the bottom-left area of the slice */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pb-6 pl-6 sm:pb-8 sm:pl-8 px-4 text-center z-20">
                  <span className="text-[8px] sm:text-[9px] tracking-[0.2em] uppercase text-gold font-bold mb-1 drop-shadow-md">{projects[1].id}</span>
                  <h3 className="font-display text-base sm:text-xl text-white drop-shadow-md leading-tight">{projects[1].title}</h3>
                </div>
              </Link>
            </motion.div>

            {/* SLICE 3 (BOTTOM RIGHT) - Organic Store */}
            <motion.div 
              className="absolute bottom-0 right-0 w-1/2 h-1/2 rounded-br-full border-[4px] border-white overflow-hidden cursor-pointer shadow-xl z-10"
              animate={{ 
                x: hovered === 2 ? 12 : 0, 
                y: hovered === 2 ? 12 : 0,
                scale: hovered === 2 ? 1.02 : 1,
                zIndex: hovered === 2 ? 20 : 10
              }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onMouseEnter={() => setHovered(2)}
              onMouseLeave={() => setHovered(null)}
            >
              <Link to={projects[2].link} className="block w-full h-full group">
                <img src={projects[2].img} alt={projects[2].title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100" />
                <div className={`absolute inset-0 transition-colors duration-500 ${hovered !== null && hovered !== 2 ? 'bg-black/70' : 'bg-forest-deep/60 group-hover:bg-forest-deep/20'}`} />
                
                {/* Text positioned in the bottom-right area of the slice */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pb-6 pr-6 sm:pb-8 sm:pr-8 px-4 text-center z-20">
                  <span className="text-[8px] sm:text-[9px] tracking-[0.2em] uppercase text-gold font-bold mb-1 drop-shadow-md">{projects[2].id}</span>
                  <h3 className="font-display text-base sm:text-xl text-white drop-shadow-md leading-tight">{projects[2].title}</h3>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* RIGHT PANEL - Dynamic Stats & CTA - Text now outside and not cut */}
          <div className="w-full xl:w-[280px] flex flex-col items-center xl:items-start text-center xl:text-left h-full justify-center order-3 min-h-[180px]">
            <AnimatePresence mode="wait">
              {hovered !== null && (
                <motion.div
                  key={`right-${hovered}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full"
                >
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {projects[hovered].stats.map((stat, idx) => (
                      <div key={idx} className="bg-white rounded-2xl p-3 border border-border shadow-sm">
                        <div className="text-[9px] uppercase tracking-widest text-forest/50 font-bold mb-1">{stat.label}</div>
                        <div className="font-display text-lg sm:text-xl text-gold-deep">{stat.value}</div>
                      </div>
                    ))}
                  </div>
                  
                  <Link 
                    to={projects[hovered].link} 
                    className="inline-flex w-full xl:w-auto items-center justify-center gap-3 rounded-full px-6 py-3 text-sm font-semibold text-forest-deep transition-transform hover:scale-105 shadow-[var(--shadow-gold)]"
                    style={{ background: "var(--gradient-gold)" }}
                  >
                    View Project Details <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}

function OurProjectsList() {
  const list = [
    
    { name: "Cloud Farming", icon: Sprout, desc: "Tech-enabled sustainable agricultural ecosystems." },
    { name: "Residential Projects", icon: Building2, desc: "Premium layouts designed for modern living." },
    { name: "Commercial Projects", icon: Store, desc: "Strategic spaces for high business growth." },
    { name: "Open Plots", icon: Map, desc: "100% clear-title lands with secure boundaries." },
    { name: "Upcoming Projects", icon: Compass, desc: "Future-focused developments in rising corridors." },
  ];

  return (
    <section className="relative py-24 bg-white text-forest-deep overflow-hidden border-b border-border">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase font-semibold">Explore Portfolio</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-forest-deep">Our Projects</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((item) => (
            <div key={item.name} className="group p-8 rounded-3xl border border-border bg-secondary/30 hover:bg-white hover:shadow-xl hover:border-gold/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-gold/10 text-gold-deep flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <item.icon className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-2xl text-forest-deep mb-3">{item.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCategories() {
  const categories = [
    { name: "Cloud Farming", role: "FLAGSHIP ECOSYSTEM", img: orchardImg },
    { name: "Open Plots", role: "STRATEGIC LOCATIONS", img: imgCommercial },
    { name: "Residential Plots", role: "UPCOMING PROJECTS", img: imgResidential },
    
  ];
  
  return (
    <section className="relative py-16 sm:py-24 bg-background flex justify-center items-center">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-8 w-full">
        <div className="rounded-[2rem] bg-[#1a2015] text-cream p-6 sm:p-10 flex flex-col md:flex-row items-center gap-10 shadow-2xl">
          
          <div className="flex gap-4 w-full md:w-[60%] overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar">
            {categories.map((c) => (
              <div key={c.name} className="relative min-w-[200px] w-1/3 aspect-[3/4] sm:aspect-[4/5] rounded-2xl overflow-hidden group shadow-lg shrink-0 snap-center border border-white/10">
                <img src={c.img} alt={c.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-left">
                  <div className="font-display text-lg text-gold leading-tight drop-shadow-md">{c.name}</div>
                  <div className="text-[9px] tracking-[0.2em] uppercase text-cream/70 mt-1 font-bold">{c.role}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full md:w-[40%] text-left">
            <p className="text-[10px] sm:text-xs tracking-[0.2em] uppercase text-gold font-bold">PROJECT PORTFOLIO</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl leading-tight text-cream">Diverse Investment Categories</h2>
            <p className="mt-5 text-sm text-cream/80 leading-relaxed">
              From our flagship 250+ acre Cloud Farming ecosystem to upcoming premium residential and commercial open plots across Hyderabad's growth corridors.
            </p>
            <Link to="/showcase" className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-forest-deep transition-transform hover:scale-105" style={{ background: "var(--gradient-gold)", boxShadow: "0 4px 14px rgba(212,175,55,0.4)" }}>
              View Showcase <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
        </div>
      </div>
    </section>
  );
}


function ExperienceExcellence() {
  return (
    <section className="relative py-16 sm:py-20 bg-secondary border-y border-border">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_1.05fr_minmax(0,1fr)] gap-8 lg:gap-12 items-center">
          <div>
            <p className="text-[11px] tracking-[0.4em] uppercase text-gold-deep">Premium Developments</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Excellence In Real Estate</h2>
            <div className="mt-4 h-[2px] w-16 bg-gold-deep/60" />
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-md">
              At V5 Prime, we believe land ownership should be transparent,
              stress-free and generational. We specialize in curating high-value
              open plots and premium agricultural estates like Cloud Farming.
            </p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-3 rounded-full px-5 py-2.5 text-[13px] font-medium text-cream bg-forest-deep hover:brightness-125 transition">
              Learn About Us <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="relative rounded-2xl overflow-hidden aspect-[4/5] lg:aspect-[4/5] shadow-xl border border-gold/20">
            <img src={imgExperience} alt="V5 Prime premium development" loading="lazy" className="w-full h-full object-cover" />
          </div>

          <div className="space-y-6">
            {[
              { icon: Building, title: "Strategic Zoning", desc: "Plots located in high-growth infrastructure corridors." },
              { icon: FileCheck, title: "Legally Sound", desc: "100% clear titles, strictly approved layouts." },
              { icon: TrendingUp, title: "High Appreciation", desc: "Curated for short-term gains and long-term legacy." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-4">
                <span className="grid place-items-center w-10 h-10 rounded-full bg-white border border-gold/40 text-gold-deep shrink-0 shadow-sm">
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </span>
                <div>
                  <h4 className="font-display text-base text-forest-deep">{title}</h4>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedBenefits() {
  const cards = [
    { tag: "Legal", value: "100%", title: "Clear Titles & Approvals", meta: ["Verified", "Zero Risk", "Transparent"], img: imgBenefit1 },
    { tag: "Growth", value: "High ROI", title: "Strategic Corridors", meta: ["Highways", "Infrastructure", "Appreciation"], img: imgBenefit2, featured: true },
    { tag: "Support", value: "Lifetime", title: "Advisory Services", meta: ["Resale", "Plotting", "Consulting"], img: imgBenefit3 },
  ];
  return (
    <section className="relative py-16 sm:py-20 bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="text-[11px] tracking-[0.4em] uppercase text-gold-deep">V5 Prime Advantages</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Why Invest With Us</h2>
          </div>
          <Link to="/contact" className="shrink-0 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13px] font-medium text-forest-deep border border-gold/40 hover:bg-gold/10 transition">
            Speak to an Advisor <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {cards.map((c) => (
            <article key={c.title} className="group rounded-3xl overflow-hidden border border-gold/20 bg-card hover:-translate-y-2 hover:shadow-xl transition-all duration-500">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={c.img} alt={c.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                {c.featured && <span className="absolute top-4 right-4 px-3 py-1 rounded-md text-[10px] font-bold text-forest-deep shadow-lg" style={{ background: "var(--gradient-gold)" }}>FEATURED</span>}
                <div className="absolute bottom-4 left-4">
                  <div className="font-display text-3xl text-gold">{c.value}</div>
                </div>
              </div>
              <div className="p-6">
                <div className="text-[9px] tracking-[0.25em] uppercase text-gold-deep font-bold">{c.tag}</div>
                <h3 className="mt-2 font-display text-xl">{c.title}</h3>
                <div className="mt-5 flex flex-wrap gap-3 pt-4 border-t border-gold/15 text-[11px] text-muted-foreground font-medium">
                  {c.meta.map((m) => <span key={m} className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-gold-deep" /> {m}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BottomTrustBar() {
  const items = [
    { icon: FileCheck, t: "Verified", d: "Approved Layouts" },
    { icon: ShieldCheck, t: "Clear Titles", d: "Zero Legal Risk" },
    { icon: Map, t: "Prime Locations", d: "High Growth Zones" },
    { icon: TrendingUp, t: "High ROI", d: "Guaranteed Appreciation" },
    { icon: Briefcase, t: "Expert Advisory", d: "Lifetime Support" },
  ];
  return (
    <section className="bg-secondary border-y border-gold/15 py-6">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
        {items.map(({ icon: Icon, t, d }) => (
          <div key={t} className="flex items-center gap-4 min-w-0 bg-white p-3 rounded-xl border border-border shadow-sm">
            <span className="grid place-items-center w-10 h-10 rounded-lg bg-gold/10 border border-gold/30 text-gold-deep shrink-0">
              <Icon className="w-5 h-5" strokeWidth={1.5} />
            </span>
            <div className="min-w-0">
              <div className="font-display text-sm truncate text-forest-deep">{t}</div>
              <div className="text-[9px] tracking-wider uppercase text-muted-foreground truncate">{d}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function LatestInsights() {
  const posts = [
    {
      date: "August 12, 2026",
      category: "Market Trends",
      title: "Why Hyderabad's Western Corridor is the Next Real Estate Goldmine",
      img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=800&auto=format&fit=crop"
    },
    {
      date: "July 28, 2026",
      category: "Sustainability",
      title: "The Rise of Cloud Farming: Earning Passive Income through Agriculture",
      img: "https://images.unsplash.com/photo-1589923188900-85dae523342b?q=80&w=800&auto=format&fit=crop"
    },
    {
      date: "July 05, 2026",
      category: "Investment Guide",
      title: "5 Things to Check Before Buying an Open Plot in Telangana",
      img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <section className="relative py-20 bg-secondary/50 border-t border-border">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center mb-12">
          <p className="text-[11px] tracking-[0.4em] uppercase text-gold-deep font-semibold">News & Updates</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-forest-deep">Latest Insights</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <article key={i} className="bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
              <div className="relative h-48 overflow-hidden">
                <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground font-semibold mb-3">
                  <span className="text-gold-deep">{post.category}</span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>
                <h3 className="font-display text-xl text-forest-deep leading-tight group-hover:text-gold-deep transition-colors">
                  {post.title}
                </h3>
                <div className="mt-5 inline-flex items-center text-[12px] font-bold text-forest-deep uppercase tracking-wider group-hover:text-gold-deep transition-colors">
                  Read Article <ArrowRight className="w-3.5 h-3.5 ml-2" />
                </div>
              </div>
            </article>
          ))}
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
      <AboutV5Prime />
      <Commitments />
      <ProjectHub />
      <OurProjectsList />
      <ProjectCategories />
    
    <ExperienceExcellence />
      <FeaturedBenefits />
      <LatestInsights />
      
      <BottomTrustBar />
      
      <SiteFooter />
    </main>
  );
}

export default function HomePage() {
  return <HomePageInner />;
}