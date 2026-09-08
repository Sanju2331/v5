import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useState, useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Sprout,
  Leaf,
  Droplets,
  Cpu,
  ArrowRight,
  Clock,
  TreePine,
  Wind,
  Wallet,
  Calendar,
  MapPin,
  CheckCircle2,
  Handshake,
  Award,
  X,
  Play,
  HelpCircle,
  Smartphone,
  FlaskConical,
  Utensils,
  Factory,
  Zap,
  Compass,
  Eye,
  ShieldCheck,
  TrendingUp,
  Camera,
  Gauge,
  ChevronUp,
  ChevronDown,
  MessageCircle,
  Activity,
  FileText,
  Banknote,
  Sun,
  TestTube,
  Shield,
  Send,
  Plus,
  Minus,
  Key,
  Recycle,
  Heart,
  BarChart3,
  Percent,
  Gift,
  Truck
} from "lucide-react";
import { allMedia, driveImg, driveEmbedUrl, type MediaItem } from "@/lib/gallery-media";

// Local Asset Imports
import heroFarm from "@/assets/hero-farm.png";
import orchardImg from "@/assets/orchard.jpg";
import cropPomegranate from "@/assets/crop-pomegranate.jpg";
import cropFig from "@/assets/crop-fig.jpg";
import cropMosambi from "@/assets/crop-mosambi.jpg";
import waterImg from "@/assets/water.jpg";
import smartFarmingImg from "@/assets/smart-farming.jpg";
import storeImgAsset1 from "@/assets/store1.png";
import canalImg from "@/assets/canal.png";
// Additional Realistic Premium Imagery (Unsplash)
const CROP_NAPIER = "https://i.pinimg.com/1200x/e6/11/af/e611af62be548c230cd40350cb000566.jpg";

// Specific Images for Advanced Facilities
const SOLAR_DRYER_IMG = "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=1024&auto=format&fit=crop";
const PESTICIDE_CENTER_IMG = "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1024&auto=format&fit=crop";

// Video embed URLs
const canalVideoEmbed = "https://drive.google.com/file/d/15Z3FOgIJqE8iA4n3B0xHif3sPU0wzhcj/preview";

const pesticideVideoEmbed = "https://drive.google.com/file/d/1O8SV4bbVmHPmFJ8JaVit4kN6GWTik_bA/preview";

export const Route = createFileRoute("/showcase")({
  head: () => ({
    meta: [
      { title: "Cloud Farming Project — V5 Prime X Shashi Agro's Flagship" },
      {
        name: "description",
        content:
          "Experience the 250+ acre Cloud Farming ecosystem by V5 Prime. A premium, technology-driven agricultural investment offering long-term wealth, sustainable yields, and complete transparency.",
      },
      { property: "og:title", content: "V5 Prime — Premium Cloud Farming Ecosystem" },
      { property: "og:description", content: "A complete walkthrough of the 250+ acre Cloud Farming ecosystem with our project partner Sashi's Agro Foods." },
      { property: "og:image", content: driveImg("1uYeTulZkbyRLOpBtyJh5JAY1YUPwqxGD") },
    ],
  }),
  component: ShowcasePage,
});

const FadeIn = ({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

function ScrollTopButton() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-6 right-5 sm:right-8 z-50 grid place-items-center h-12 w-12 sm:h-14 sm:w-14 rounded-full text-forest-deep transition-all duration-300 shadow-[var(--shadow-gold)] ${
        visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
      style={{ background: "var(--gradient-gold)" }}
    >
      <ChevronUp className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.4} />
    </button>
  );
}

/* --- Components --- */

function CoreConcepts() {
  return (
    <section id="concept" className="scroll-mt-20 sm:scroll-mt-0 py-24 bg-white text-forest-deep border-b border-border relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn className="text-center mb-16">
          <p className="text-gold-deep tracking-[0.4em] text-xs uppercase font-semibold">Core Concepts</p>
          <h2 className="font-display text-4xl sm:text-5xl text-forest-deep mt-4">Understanding <span className="italic text-gold-deep">Cloud Farming.</span></h2>
        </FadeIn>

        <div className="grid lg:grid-cols-3 gap-8">
          <FadeIn delay={0.1}>
            <div className="bg-secondary/50 rounded-3xl p-8 border border-border h-full flex flex-col hover:-translate-y-2 transition-transform">
              <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mb-6 text-gold-deep">
                <Smartphone className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl mb-4">What is Cloud Farming?</h3>
              <p className="text-forest/70 leading-relaxed flex-1">
                Cloud Farming is a passive agricultural investment model. You purchase and legally own the land, while our expert agronomy team manages the entire cultivation process end-to-end. You monitor crop health, yields, and returns directly through a smart app—without needing any farming experience.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-forest-deep text-cream rounded-3xl p-8 border border-gold/20 shadow-xl h-full flex flex-col hover:-translate-y-2 transition-transform">
              <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mb-6 text-gold">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl mb-4 text-gold">Why Cloud Farming?</h3>
              <p className="text-cream/80 leading-relaxed flex-1">
                Traditional real estate sits idle waiting for appreciation. Cloud Farming puts your land to work immediately. It combines the absolute security of physical land ownership with the high-yield recurring income of commercial agriculture and renewable biomass generation.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="bg-secondary/50 rounded-3xl p-8 border border-border h-full flex flex-col hover:-translate-y-2 transition-transform">
              <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mb-6 text-gold-deep">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl mb-4">Food Security</h3>
              <p className="text-forest/70 leading-relaxed flex-1">
                In a world of chemically processed foods, owning your source of nutrition is the ultimate luxury. By investing in this ecosystem, you secure an annual supply of lab-verified, naturally grown food for your family, safeguarding their long-term health and wellbeing.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function ProjectOverview() {
  return (
    <section className="py-24 bg-cream text-forest-deep relative overflow-hidden border-b border-border">
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <FadeIn>
          <div className="flex items-center gap-4 mb-8 justify-center">
            <div className="h-px w-12 bg-gold/30" />
            <p className="text-gold-deep tracking-[0.4em] text-xs uppercase font-semibold">Project Overview</p>
            <div className="h-px w-12 bg-gold/30" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-center max-w-4xl mx-auto leading-tight">
            The future of wealth is <span className="italic text-gold-deep">natural.</span>
          </h2>
          <p className="mt-8 text-lg text-forest/80 text-center max-w-3xl mx-auto leading-relaxed">
            Designed as a future-ready agricultural ecosystem, Cloud Farming focuses on sustainability, healthy food production, and long-term asset development. V5 Prime's flagship offering transforms bare land into a living orchard, entirely managed on your behalf.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

// 🆕 REPLACED SUPER NAPIER PROJECT WITH PROJECT A: CLOUD FARMING
function ProjectASection() {
  return (
    <section id="project-a" className="scroll-mt-20 sm:scroll-mt-0 py-24 bg-[#F9F7F3] text-forest-deep border-b border-border relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Header */}
        <FadeIn className="text-center mb-16">
          <p className="text-gold-deep tracking-[0.4em] text-[10px] sm:text-xs uppercase font-bold">Project A</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-forest-deep mt-4 tracking-tight">
            Cloud Farming <span className="italic text-gold-deep">Ecosystem</span>
          </h2>
          <p className="mt-4 text-forest/75 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            A premium, high-yield agricultural investment focusing on export-grade fruit cultivation, sustainable farming, and long-term asset appreciation.
          </p>
        </FadeIn>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-20">
          <FadeIn delay={0.1} className="bg-white rounded-[1.5rem] p-6 sm:p-8 border border-gold/10 shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <span className="text-gold-deep text-xl sm:text-2xl mb-3 font-medium">₹</span>
            <div className="text-3xl sm:text-4xl font-display text-forest-deep">₹749/-</div>
            <div className="text-[9px] sm:text-[10px] text-forest/60 font-bold uppercase tracking-[0.15em] mt-2">Per Square Yard</div>
          </FadeIn>
          
          <FadeIn delay={0.2} className="bg-white rounded-[1.5rem] p-6 sm:p-8 border border-gold/10 shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <Percent className="text-gold-deep w-6 h-6 sm:w-7 sm:h-7 mb-3" />
            <div className="text-3xl sm:text-4xl font-display text-forest-deep">30%</div>
            <div className="text-[9px] sm:text-[10px] text-forest/60 font-bold uppercase tracking-[0.15em] mt-2">Crop Value Share</div>
          </FadeIn>
          
          <FadeIn delay={0.3} className="bg-white rounded-[1.5rem] p-6 sm:p-8 border border-gold/10 shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <Gift className="text-gold-deep w-6 h-6 sm:w-7 sm:h-7 mb-3" />
            <div className="text-3xl sm:text-4xl font-display text-forest-deep">₹25,000</div>
            <div className="text-[9px] sm:text-[10px] text-forest/60 font-bold uppercase tracking-[0.15em] mt-2">Food Credit / Year</div>
          </FadeIn>
          
          <FadeIn delay={0.4} className="bg-white rounded-[1.5rem] p-6 sm:p-8 border border-gold/10 shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <Truck className="text-gold-deep w-6 h-6 sm:w-7 sm:h-7 mb-3" />
            <div className="text-3xl sm:text-4xl font-display text-forest-deep">32,00,000</div>
            <div className="text-[9px] sm:text-[10px] text-forest/60 font-bold uppercase tracking-[0.15em] mt-2">Per Acre Value</div>
          </FadeIn>
        </div>

        {/* Details Section */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <FadeIn delay={0.2} className="order-2 lg:order-1">
            <h3 className="font-display text-3xl sm:text-4xl text-forest-deep mb-8">Why Cloud Farming Project A?</h3>
            <ul className="space-y-4 sm:space-y-5">
              {[
                { text: "High-value fruit cultivation (Pomegranates, Figs, Mosambi)", icon: Sprout, color: "text-green-500" },
                { text: "100% managed by expert agronomy teams", icon: Handshake, color: "text-amber-500" },
                { text: "Smart drip irrigation with 9 months guaranteed water", icon: Droplets, color: "text-blue-500" },
                { text: "Zero artificial heat solar drying for maximum value", icon: Sun, color: "text-yellow-500" },
                { text: "Integrated pest management using bio-inputs", icon: ShieldCheck, color: "text-emerald-500" },
                { text: "Laboratory verified and certified organic produce", icon: FlaskConical, color: "text-indigo-500" },
                { text: "Completely passive income and asset appreciation", icon: TrendingUp, color: "text-teal-500" },
                { text: "Regular real-time monitoring via smart app", icon: Smartphone, color: "text-rose-500" }
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 text-forest-deep/90 text-sm sm:text-base font-medium">
                  <CheckCircle2 className="w-5 h-5 text-gold-deep shrink-0" />
                  <span className="flex items-center gap-2.5">
                    <item.icon className={`w-4 h-4 ${item.color} hidden sm:block shrink-0`} />
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </FadeIn>
          
          <FadeIn delay={0.4} className="order-1 lg:order-2">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-gold/20 aspect-[4/3] group">
              <img 
                src={orchardImg} 
                alt="Cloud Farming Premium Orchard" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <h4 className="text-white font-display text-2xl sm:text-3xl drop-shadow-md">Premium Cloud Farm</h4>
                <p className="text-white/80 text-xs sm:text-sm mt-1.5 drop-shadow-md tracking-wider font-light">Export-grade fruit cultivation</p>
              </div>
            </div>
          </FadeIn>
        </div>

      </div>
    </section>
  );
}

function CloudFarmingEcosystem() {
  const zones = [
    { 
      id: "ZONE 1", 
      crop: "Pomegranates", 
      tag: "Anchor Crop", 
      acres: "1.0 Acre",
      desc: "Premium export-grade fruit serving as the high-revenue foundation of your portfolio.",
      img: cropPomegranate,
      color: "border-emerald-400/50",
      bg: "from-emerald-900/40 to-emerald-800/20",
      gridRow: "row-span-2",
      gridCol: "col-span-1"
    },
    { 
      id: "ZONE 2", 
      crop: "Super Napier Grass", 
      tag: "Biomass Feedstock", 
      acres: "0.75 Acre",
      desc: "Fast-growing biomass crop fueling the CBG renewable energy plant.",
      img: CROP_NAPIER,
      color: "border-amber-400/50",
      bg: "from-amber-900/40 to-amber-800/20",
      gridRow: "row-span-1",
      gridCol: "col-span-1"
    },
    { 
      id: "ZONE 3", 
      crop: "Curated Variety 1", 
      tag: "71+ Farms Network", 
      acres: "0.625 Acre",
      desc: "Specialized crop like Anjeer, selected based on optimal seasonal soil health.",
      img: cropFig,
      color: "border-rose-400/50",
      bg: "from-rose-900/40 to-rose-800/20",
      gridRow: "row-span-1",
      gridCol: "col-span-1"
    },
    { 
      id: "ZONE 4", 
      crop: "Curated Variety 2", 
      tag: "71+ Farms Network", 
      acres: "0.625 Acre",
      desc: "Complementary orchard crop diversifying risk with a staggered harvest.",
      img: cropMosambi,
      color: "border-blue-400/50",
      bg: "from-blue-900/40 to-blue-800/20",
      gridRow: "row-span-1",
      gridCol: "col-span-1"
    },
  ];

  return (
    <section className="py-16 bg-white relative border-b border-border overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn className="text-center mb-10">
          <p className="text-gold-deep tracking-[0.4em] text-[10px] uppercase font-semibold">Cloud Farming Ecosystem</p>
          <h2 className="font-display text-3xl sm:text-4xl text-forest-deep mt-2">
            The <span className="italic text-gold-deep">3-Acre</span> Portfolio.
          </h2>
          <p className="mt-2 text-base font-display text-gold">Look • Feel • Experience</p>
          <p className="mt-3 text-forest/70 max-w-2xl mx-auto text-sm leading-relaxed">
            Your 3-acre parcel is architecturally structured into four high-value zones, balancing premium fruit harvests with biomass yields for maximum returns.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="relative max-w-3xl mx-auto">
            {/* Blueprint Container - Square Shape */}
            <div className="relative aspect-square bg-forest-deep rounded-2xl p-4 md:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.4)] overflow-hidden border-2 border-gold/40">
              
              {/* Blueprint Grid Background */}
              <div className="absolute inset-0 pointer-events-none opacity-15">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="blueprint-grid-main" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D4AF37" strokeWidth="0.8" strokeDasharray="3 3" />
                    </pattern>
                    <pattern id="blueprint-grid-sub" width="10" height="10" patternUnits="userSpaceOnUse">
                      <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#D4AF37" strokeWidth="0.3" strokeDasharray="1 1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#blueprint-grid-main)" />
                  <rect width="100%" height="100%" fill="url(#blueprint-grid-sub)" />
                </svg>
              </div>

              {/* Blueprint Corner Marks */}
              <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-gold/60" />
              <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-gold/60" />
              <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-gold/60" />
              <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-gold/60" />

              {/* Blueprint Title */}
              <div className="relative z-10 text-center mb-3">
                <div className="inline-block border border-gold/30 rounded-lg px-4 py-1 bg-black/30">
                  <span className="text-[8px] tracking-[0.3em] text-gold uppercase font-mono">3.0 Acres • Project Layout</span>
                </div>
              </div>

              {/* 3-Acre Land Grid - Square Layout */}
              <div className="relative z-10 grid grid-cols-2 grid-rows-2 gap-2 md:gap-3 h-[calc(100%-60px)]">
                {/* Zone 1 - Top Left (1 Acre) - spans 2 rows on left side */}
                <motion.div 
                  whileHover={{ scale: 1.02, zIndex: 20 }}
                  className={`relative bg-gradient-to-br ${zones[0].bg} border-2 ${zones[0].color} rounded-lg overflow-hidden shadow-lg group row-span-2 col-span-1`}
                >
                  {/* Zone Number Badge */}
                  <div className="absolute top-1 left-1 z-10 bg-black/70 backdrop-blur px-1.5 py-0.5 rounded border border-gold/30">
                    <span className="text-[6px] font-mono text-gold tracking-wider">ZONE 1</span>
                  </div>

                  {/* Acreage Badge */}
                  <div className="absolute top-1 right-1 z-10 bg-black/70 backdrop-blur px-1.5 py-0.5 rounded border border-white/20">
                    <span className="text-[6px] font-mono text-cream/80">1.0 Acre</span>
                  </div>

                  {/* Image */}
                  <div className="relative h-full w-full">
                    <img src={zones[0].img} alt={zones[0].crop} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    
                    {/* Crop Name Overlay */}
                    <div className="absolute bottom-2 left-2 right-2 z-10">
                      <h3 className="font-display text-sm sm:text-base text-cream leading-tight drop-shadow-lg">{zones[0].crop}</h3>
                      <span className="text-[7px] sm:text-[8px] text-gold/80 tracking-[0.1em] uppercase font-mono">{zones[0].tag}</span>
                    </div>
                  </div>

                  {/* Description - visible on hover */}
                  <div className="absolute inset-0 bg-black/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 z-20">
                    <p className="text-[9px] sm:text-[10px] text-cream/90 text-center leading-relaxed">{zones[0].desc}</p>
                  </div>

                  {/* Blueprint Measurement Lines */}
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold/20">
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[1px] h-2 bg-gold/30" />
                  </div>
                  <div className="absolute top-0 bottom-0 right-0 w-[2px] bg-gold/20">
                    <div className="absolute top-1/2 -translate-y-1/2 -right-1 w-2 h-[1px] bg-gold/30" />
                  </div>
                </motion.div>

                {/* Right Side - 3 zones stacked */}
                <div className="col-span-1 row-span-2 grid grid-rows-3 gap-2 md:gap-3">
                  {zones.slice(1).map((zone, idx) => (
                    <motion.div 
                      key={zone.id}
                      whileHover={{ scale: 1.02, zIndex: 20 }}
                      className={`relative bg-gradient-to-br ${zone.bg} border-2 ${zone.color} rounded-lg overflow-hidden shadow-lg group`}
                    >
                      {/* Zone Number Badge */}
                      <div className="absolute top-1 left-1 z-10 bg-black/70 backdrop-blur px-1.5 py-0.5 rounded border border-gold/30">
                        <span className="text-[6px] font-mono text-gold tracking-wider">{zone.id}</span>
                      </div>

                      {/* Acreage Badge */}
                      <div className="absolute top-1 right-1 z-10 bg-black/70 backdrop-blur px-1.5 py-0.5 rounded border border-white/20">
                        <span className="text-[6px] font-mono text-cream/80">{zone.acres}</span>
                      </div>

                      {/* Image */}
                      <div className="relative h-full w-full">
                        <img src={zone.img} alt={zone.crop} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                        
                        {/* Crop Name Overlay */}
                        <div className="absolute bottom-1 left-2 right-2 z-10">
                          <h3 className="font-display text-xs sm:text-sm text-cream leading-tight drop-shadow-lg">{zone.crop}</h3>
                          <span className="text-[6px] sm:text-[7px] text-gold/80 tracking-[0.1em] uppercase font-mono">{zone.tag}</span>
                        </div>
                      </div>

                      {/* Description - visible on hover */}
                      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-2 z-20">
                        <p className="text-[7px] sm:text-[8px] text-cream/90 text-center leading-relaxed">{zone.desc}</p>
                      </div>

                      {/* Blueprint Measurement Lines */}
                      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold/20">
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[1px] h-2 bg-gold/30" />
                      </div>
                      <div className="absolute top-0 bottom-0 right-0 w-[2px] bg-gold/20">
                        <div className="absolute top-1/2 -translate-y-1/2 -right-1 w-2 h-[1px] bg-gold/30" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Blueprint Footer - Total Acreage */}
              <div className="relative z-10 mt-2 flex flex-col sm:flex-row items-center justify-between gap-1 border-t border-gold/20 pt-2">
                <div className="flex items-center gap-2 flex-wrap justify-center">
                  <div className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 rounded-sm border border-emerald-400/50 bg-emerald-900/40" />
                    <span className="text-[6px] text-cream/60 font-mono">Zone 1</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 rounded-sm border border-amber-400/50 bg-amber-900/40" />
                    <span className="text-[6px] text-cream/60 font-mono">Zone 2</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 rounded-sm border border-rose-400/50 bg-rose-900/40" />
                    <span className="text-[6px] text-cream/60 font-mono">Zone 3</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 rounded-sm border border-blue-400/50 bg-blue-900/40" />
                    <span className="text-[6px] text-cream/60 font-mono">Zone 4</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[7px] text-gold/60 font-mono tracking-wider">TOTAL: 3.0 ACRES</span>
                  <span className="w-4 h-[1px] bg-gold/30" />
                  <span className="text-[7px] text-cream/40 font-mono">~12,140 SQ YDS</span>
                </div>
              </div>

              {/* Blueprint Scale Bar */}
              <div className="relative z-10 mt-1 flex justify-end">
                <div className="flex items-center gap-1">
                  <span className="text-[5px] text-cream/30 font-mono">SCALE</span>
                  <div className="flex items-center gap-0.5">
                    <div className="w-4 h-[2px] bg-gold/30" />
                    <div className="w-1 h-[3px] bg-gold/30" />
                    <div className="w-4 h-[2px] bg-gold/30" />
                    <div className="w-1 h-[3px] bg-gold/30" />
                    <div className="w-4 h-[2px] bg-gold/30" />
                  </div>
                  <span className="text-[5px] text-cream/30 font-mono">50m</span>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Infrastructure() {
  return (
    <section className="py-24 bg-secondary relative border-b border-border">
      <div className="mx-auto max-w-7xl px-6 space-y-24">

        {/* Solar Dryer */}
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          <FadeIn>
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl group">
              <img src={SOLAR_DRYER_IMG} alt="Solar Drying Facility" className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 border border-black/10 rounded-[2.5rem] pointer-events-none" />
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-forest-deep shadow-md flex items-center gap-3">
                <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-gold-deep" /> Zero Artificial Heat
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-gold-deep tracking-[0.4em] text-xs uppercase font-semibold">Infrastructure</p>
            <h2 className="font-display text-3xl sm:text-4xl text-forest-deep mt-4">Advanced <span className="italic text-gold-deep">Solar Drying.</span></h2>
            <p className="mt-6 text-forest/80 text-base sm:text-lg leading-relaxed">
              Our ecosystem goes beyond basic farming. We utilize state-of-the-art Solar Dryer Facilities to naturally preserve fruits, vegetables, and spices.
            </p>
            <p className="mt-4 text-forest/80 text-base sm:text-lg leading-relaxed">
              By controlling the drying environment without relying on artificial heating, we retain maximum nutritional value, color, and flavor, moving our produce up the value chain for premium retail pricing.
            </p>
          </FadeIn>
        </div>

        {/* Pesticide */}
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          <FadeIn delay={0.2} className="order-2 lg:order-1">
            <p className="text-gold-deep tracking-[0.4em] text-xs uppercase font-semibold">Crop Protection</p>
            <h2 className="font-display text-3xl sm:text-4xl text-forest-deep mt-4">Bio-Input & <span className="italic text-gold-deep">Pest Management.</span></h2>
            <p className="mt-6 text-forest/80 text-base sm:text-lg leading-relaxed">
              Integrated Pest Management (IPM) requires precision. Our dedicated on-site Fertilizer & Pesticides Center formulates natural, bio-friendly inputs tailored specifically to our soil and crop data.
            </p>
            <p className="mt-4 text-forest/80 text-base sm:text-lg leading-relaxed">
              This centralized approach drastically reduces chemical reliance, ensures rigorous safety standards before any application, and guarantees the long-term vitality of the ecosystem's soil.
            </p>
          </FadeIn>
          <FadeIn className="order-1 lg:order-2">
            <motion.div whileHover={{ scale: 1.02 }} className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-gold/20 aspect-video bg-black/10">
              <iframe
                src={pesticideVideoEmbed}
                className="w-full h-full"
                allow="autoplay; fullscreen"
                allowFullScreen
                title="Bio-Input and Pest Management Center"
              />
              <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-forest-deep shadow-md flex items-center gap-3">
                <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-gold-deep" /> Bio-Friendly Formulas
              </div>
            </motion.div>
          </FadeIn>
        </div>

        {/* Canal */}
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          <FadeIn>
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl group">
              <img src={canalImg} alt="NSP Right Canal" className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 border border-black/10 rounded-[2.5rem] pointer-events-none" />
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-forest-deep shadow-md flex items-center gap-3">
                <Wind className="w-4 h-4 sm:w-5 sm:h-5 text-gold-deep" /> NSP Right Canal Integration
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-gold-deep tracking-[0.4em] text-xs uppercase font-semibold">Water Management</p>
            <h2 className="font-display text-3xl sm:text-4xl text-forest-deep mt-4">Engineered <span className="italic text-gold-deep">Canal Integration.</span></h2>
            <p className="mt-6 text-forest/80 text-base sm:text-lg leading-relaxed">
              Water is the ultimate foundation of agriculture. The <strong>NSP Right Canal flows directly through the project</strong>, ensuring sustainable water management for approximately 9 months of guaranteed irrigation.
            </p>
            <p className="mt-4 text-forest/80 text-base sm:text-lg leading-relaxed">
              Coupled with a 4KM underground pipeline and two large storage ponds, the farm operates with immense hydraulic security—before a single tree is planted.
            </p>
          </FadeIn>
        </div>

        {/* Water Ponds */}
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          <FadeIn delay={0.2} className="order-2 lg:order-1">
            <p className="text-gold-deep tracking-[0.4em] text-xs uppercase font-semibold">Water Storage</p>
            <h2 className="font-display text-3xl sm:text-4xl text-forest-deep mt-4">On-Site <span className="italic text-gold-deep">Water Ponds.</span></h2>
            <p className="mt-6 text-forest/80 text-base sm:text-lg leading-relaxed">
              Two large strategically positioned storage ponds provide critical water reserves. These ponds capture and store water from the NSP Canal, ensuring the farm remains resilient during dry spells.
            </p>
            <p className="mt-4 text-forest/80 text-base sm:text-lg leading-relaxed">
              This redundant water storage system, combined with smart drip irrigation, reduces water waste by up to 40% while guaranteeing year-round crop health.
            </p>
          </FadeIn>
          <FadeIn className="order-1 lg:order-2">
            <motion.div whileHover={{ scale: 1.02 }} className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-gold/20 aspect-video bg-black/10">
              <iframe
                src={canalVideoEmbed}
                className="w-full h-full"
                allow="autoplay; fullscreen"
                allowFullScreen
                title="Water Pond Storage - Irrigation Security"
              />
              <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-forest-deep shadow-md flex items-center gap-3">
                <Droplets className="w-4 h-4 sm:w-5 sm:h-5 text-gold-deep" /> Dual Pond Storage
              </div>
            </motion.div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function NaturalFarming() {
  const features = [
    {
      icon: Droplets,
      title: "Precision Water Management",
      desc: "A redundant grid featuring smart drip systems reduces water waste by up to 40%."
    },
    {
      icon: Sprout,
      title: "Natural Soil Revitalization",
      desc: "We prioritize long-term land health through bio-fertilizers and beneficial microorganisms."
    },
    {
      icon: Camera,
      title: "Smart Farm Ecosystem",
      desc: "Monitored 24/7 via drones, soil sensors, and CCTV, providing real-time health scores."
    }
  ];

  const steps = [
    { step: "STEP 1", title: "CLOUD FARMING PROTOCOL", description: "Natural Farming • Soil Health Management • Integrated Pest Management • Reduced Chemical Dependency", icon: Leaf },
    { step: "STEP 2", title: "LABORATORY VERIFICATION", description: "NMR Testing • GC Analysis • Mass Spectrometry • Microbiological Testing", icon: FlaskConical },
    { step: "STEP 3", title: "BATCH SAMPLING", description: "Random Farm Selection • Product Sampling • Independent Verification • Quality Monitoring", icon: Activity },
    { step: "STEP 4", title: "CERTIFICATION", description: "Approved Produce Only • Certified Quality Standards • Farm Traceability • Consumer Confidence", icon: Award },
  ];

  return (
    <>
      <section className="relative py-24 bg-secondary text-forest-deep border-b border-border">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase font-semibold">Natural Farming</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl text-forest-deep">Sustainable Farming Ecosystem</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 border border-border shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
                <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mb-6 text-gold-deep">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl text-forest-deep mb-3">{feature.title}</h3>
                <p className="text-sm text-forest/70 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 bg-cream text-forest-deep overflow-hidden border-b border-border">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-tight">Scientific Validation Process</h2>
            <p className="mt-3 text-lg text-gold-deep italic font-display">Every Batch Tested. Every Step Verified.</p>
          </div>
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gold/30 -translate-y-1/2 z-0" />
            {steps.map((s) => (
              <div key={s.step} className="group relative bg-white border border-gold/20 rounded-2xl p-6 hover:shadow-2xl hover:border-gold transition-all text-center z-10 flex flex-col h-full">
                <div className="flex flex-col items-center flex-1">
                  <div className="bg-forest-deep text-cream text-[10px] tracking-[0.2em] font-bold px-4 py-1.5 rounded-full mb-6 uppercase shadow-md">{s.step}</div>
                  <h3 className="font-display text-lg text-forest-deep mb-4 px-2">{s.title}</h3>
                  <div className="h-[1px] w-12 bg-gold/50 mb-4" />
                  <p className="text-xs text-muted-foreground leading-relaxed flex-1 flex items-center">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// 🆕 UPDATED GALLERY SECTION: Images Only + Load More
function GallerySection({ visible, setFilter, filter, setLightbox, tags }: any) {
  const [displayCount, setDisplayCount] = useState(6);

  // Reset display count when filter changes
  useEffect(() => {
    setDisplayCount(6);
  }, [filter]);

  const visibleItems = visible.slice(0, displayCount);
  const hasMore = visible.length > displayCount;

  const handleLoadMore = () => {
    setDisplayCount(prev => prev + 6);
  };

  return (
    <section id="gallery" className="scroll-mt-20 sm:scroll-mt-0 py-24 sm:py-32 bg-secondary border-b border-border">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn className="text-center mb-16">
          <p className="text-[11px] tracking-[0.4em] uppercase text-gold-deep font-semibold">Gallery</p>
          <h2 className="font-display text-4xl sm:text-5xl text-forest-deep mt-4">Inside the <span className="italic text-gold-deep">Estate.</span></h2>
          <p className="mt-4 text-forest/70 text-sm sm:text-base">A live feed of on-ground project verification, drone passes, and infrastructure.</p>
        </FadeIn>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-12">
          {tags.map((t: string) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-5 sm:px-6 py-2 rounded-full text-[10px] sm:text-xs tracking-[0.2em] uppercase font-semibold transition-all ${
                filter === t ? "bg-forest-deep text-cream shadow-md scale-105" : "bg-white text-forest/70 hover:bg-gold/10 border border-border"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {visibleItems.map((it: MediaItem, idx: number) => (
            <FadeIn key={(it.drive ?? "") + it.src + it.alt} delay={idx * 0.1} className="h-full">
              <button 
                onClick={() => setLightbox(it)} 
                className="group relative w-full h-full overflow-hidden rounded-3xl bg-white border border-border text-left shadow-sm hover:shadow-xl transition-all aspect-[4/3]"
              >
                <div className="relative w-full h-full overflow-hidden">
                  <img 
                    src={it.src} 
                    alt={it.alt} 
                    loading="lazy" 
                    referrerPolicy="no-referrer" 
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-forest-deep/10 group-hover:bg-transparent transition-colors" />
                  {it.drive && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-black/50 backdrop-blur-md border border-white/40 flex items-center justify-center">
                        <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white ml-1" />
                      </span>
                    </div>
                  )}
                </div>
              </button>
            </FadeIn>
          ))}
        </div>

        {hasMore && (
          <div className="flex justify-center mt-12">
            <button
              onClick={handleLoadMore}
              className="px-8 py-3 rounded-full bg-forest-deep text-cream text-sm font-semibold hover:bg-forest-deep/90 transition-colors shadow-lg flex items-center gap-2"
            >
              Load More <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const faqs = [
    { q: "What does 'Vision to Victory' mean?", a: "It represents our five core commitments: Vision, Value, Verification, Velocity, and Victory. We ensure every investment is strategically chosen, legally sound, and positioned for long-term success." },
    { q: "Are your projects approved?", a: "Yes. Every single plot and project we offer goes through rigorous legal scrutiny and holds 100% clear titles with all necessary strict layout approvals." },
    { q: "Who is V5 Prime?", a: "We are a trusted Hyderabad-based real estate developer specializing in premium plotted land, commercial zones, and innovative agricultural real estate like Cloud Farming." },
    { q: "What is the Cloud Farming project?", a: "It is our flagship 250+ acre premium orchard ecosystem where investors can own productive agricultural land that is 100% managed by our execution partner, Sashi's Agro Foods." },
    { q: "Do you offer post-purchase support?", a: "Absolutely. We believe in Lifetime Advisory. We stay with you long after the handover for resale assistance, plotting advice, and future opportunities." },
  ];

  return (
    <section className="relative py-24 bg-white border-b border-border">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-16">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase font-semibold">FAQs</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            Frequently Asked <span className="italic text-gold-deep">Questions.</span>
          </h2>
        </div>
        <div className="space-y-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="rounded-2xl border border-gold/20 bg-secondary overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md">
                <button type="button" onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-gold/5 transition-colors">
                  <span className="font-display text-lg sm:text-xl text-forest-deep">{f.q}</span>
                  {isOpen ? <Minus className="w-5 h-5 text-gold-deep shrink-0" /> : <Plus className="w-5 h-5 text-gold-deep shrink-0" />}
                </button>
                <div className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}>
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
// 🆕 SECTIONS BASED ON BROCHURE
// ============================================================

function KeyPillarsStrip() {
  const pillars = [
    { icon: Leaf, label: "Clean Food" },
    { icon: TreePine, label: "Productive Land" },
    { icon: Droplets, label: "Water Security" },
    { icon: Recycle, label: "Sustainable Ecosystems" },
    { icon: Heart, label: "Healthy Agriculture" },
  ];

  return (
    <section className="py-12 bg-forest-deep text-cream border-y border-gold/20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div key={idx} className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-cream/80">
                  {pillar.label}
                </span>
              </div>
            );
          })}
        </div>
        <p className="text-center text-[10px] text-cream/40 mt-4 tracking-[0.2em] uppercase">
          The Future of Wealth is Natural
        </p>
      </div>
    </section>
  );
}

function PremiumOrchard() {
  return (
    <section className="py-24 bg-white border-b border-border">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold-deep tracking-[0.4em] text-xs uppercase font-semibold">Premium Orchard</p>
            <h2 className="font-display text-4xl sm:text-5xl text-forest-deep mt-4">
              Premium Orchard <span className="italic text-gold-deep">Ecosystem.</span>
            </h2>
            <p className="mt-6 text-forest/80 text-base sm:text-lg leading-relaxed">
              Premium orchard cultivation designed for healthy food production and long-term agricultural sustainability.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "🌳 High-value fruit cultivation",
                "🌱 Sustainable farming practices",
                "📈 Long-term agricultural sustainability",
                "🍎 Healthy food production"
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-forest/70 text-sm">
                  <span className="text-gold-deep">✦</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gold/20">
            <img 
              src={orchardImg} 
              alt="Premium Orchard Ecosystem" 
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
              <div className="text-cream">
                <p className="font-display text-xl">Premium Orchard Cultivation</p>
                <p className="text-cream/70 text-sm">Sustainable. Healthy. Productive.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SmartFarming() {
  return (
    <section className="py-24 bg-secondary border-b border-border">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img 
              src={smartFarmingImg} 
              alt="Smart Farming Technology"
              className="rounded-2xl shadow-2xl border border-gold/20 w-full h-[350px] object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-gold-deep tracking-[0.4em] text-xs uppercase font-semibold">Technology & Investment</p>
            <h2 className="font-display text-4xl sm:text-5xl text-forest-deep mt-4">
              Smart Farming. <span className="italic text-gold-deep">Smart Investing.</span>
            </h2>
            <p className="mt-6 text-forest/80 text-base sm:text-lg leading-relaxed">
              Cloud Farming combines cutting-edge agricultural technology with smart investment principles. Monitor your investment growth in real-time through our proprietary platform.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { label: "Real-time Monitoring", icon: Eye },
                { label: "Data-Driven Insights", icon: TrendingUp },
                { label: "Yield Tracking", icon: Activity },
                { label: "ROI Dashboard", icon: Wallet },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-2 bg-white/50 rounded-xl p-3 border border-gold/10">
                    <Icon className="w-4 h-4 text-gold-deep" />
                    <span className="text-[10px] text-forest/70 font-medium">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ValueCreation() {
  const steps = [
    { icon: Sprout, label: "Farm Harvest", desc: "Premium organic produce" },
    { icon: Factory, label: "Processing", desc: "Value-added products" },
    { icon: Sun, label: "Solar Drying", desc: "Natural preservation" },
    { icon: Zap, label: "CBG Energy", desc: "Waste to energy" },
  ];

  return (
    <section className="py-24 bg-white border-b border-border">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-gold-deep tracking-[0.4em] text-xs uppercase font-semibold">Value Creation</p>
          <h2 className="font-display text-4xl sm:text-5xl text-forest-deep mt-4">
            From Farm to <span className="italic text-gold-deep">Value Creation.</span>
          </h2>
          <p className="mt-4 text-forest/60 text-sm">
            Integrated agricultural processing infrastructure supporting value-added food ecosystems.
          </p>
        </div>

        <div className="relative">
          <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-gold/20 hidden md:block -translate-y-1/2" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="relative">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center z-10 shadow-lg">
                      <Icon className="w-8 h-8 text-gold-deep" />
                    </div>
                    <div className="mt-4">
                      <div className="text-lg font-display text-forest-deep">{step.label}</div>
                      <div className="text-xs text-forest/50">{step.desc}</div>
                    </div>
                    {idx < steps.length - 1 && (
                      <ArrowRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gold/30" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function FutureVision() {
  return (
    <section className="py-24 bg-secondary border-b border-border">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-gold-deep tracking-[0.4em] text-xs uppercase font-semibold">Vision & Scale</p>
          <h2 className="font-display text-4xl sm:text-5xl text-forest-deep mt-4">
            Building the Future of <span className="italic text-gold-deep">Natural Agriculture.</span>
          </h2>
        </div>

        <div className="relative">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center">
              <div className="text-5xl font-display text-gold-deep">250+</div>
              <div className="text-sm text-forest/60 mt-2">Current Acres</div>
              <div className="w-24 h-1 bg-gold/20 mx-auto mt-3" />
            </div>

            <div className="flex-1 flex items-center gap-2">
              <div className="h-[2px] flex-1 bg-gradient-to-r from-gold/30 to-gold/60" />
              <ArrowRight className="w-6 h-6 text-gold/60" />
              <div className="h-[2px] flex-1 bg-gradient-to-r from-gold/60 to-gold/30" />
            </div>

            <div className="text-center">
              <div className="text-5xl font-display text-gold-deep">2000+</div>
              <div className="text-sm text-forest/60 mt-2">Future Vision</div>
              <div className="w-24 h-1 bg-gold/20 mx-auto mt-3" />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { label: "Current Phase", value: "250+ Acres" },
              { label: "Expansion Phase", value: "1000+ Acres" },
              { label: "Full Vision", value: "2000+ Acres" },
              { label: "Impact", value: "Sustainable Future" },
            ].map((item) => (
              <div key={item.label} className="bg-white/50 rounded-xl p-4 border border-gold/10">
                <div className="text-xs text-forest/50 uppercase tracking-wider">{item.label}</div>
                <div className="font-display text-lg text-forest-deep mt-1">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CloudFarmingHighlights() {
  const highlights = [
    {
      icon: MapPin,
      title: "250+ Acres",
      description: "Currently under cultivation with expansion plans to 2000+ acres",
      color: "from-emerald-500/20 to-emerald-500/5"
    },
    {
      icon: Droplets,
      title: "Water Security",
      description: "9 months guaranteed irrigation with NSP Canal integration",
      color: "from-blue-500/20 to-blue-500/5"
    },
    {
      icon: Sprout,
      title: "Premium Crops",
      description: "High-value organic produce for premium domestic and export markets",
      color: "from-amber-500/20 to-amber-500/5"
    },
    {
      icon: Shield,
      title: "Sustainable",
      description: "Eco-friendly farming with zero chemical reliance and bio-inputs",
      color: "from-green-500/20 to-green-500/5"
    },
  ];

  return (
    <section className="py-24 bg-white border-b border-border">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-gold-deep tracking-[0.4em] text-xs uppercase font-semibold">Highlights</p>
          <h2 className="font-display text-4xl sm:text-5xl text-forest-deep mt-4">
            Cloud Farming <span className="italic text-gold-deep">Highlights.</span>
          </h2>
          <p className="mt-4 text-forest/60 text-sm">
            Where Productive Land Meets Technology, Sustainability, and Healthy Food.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className={`bg-gradient-to-br ${item.color} rounded-2xl p-6 border border-gold/20 text-center hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl h-full flex flex-col items-center justify-center`}>
                  <div className="w-16 h-16 rounded-full bg-white/50 backdrop-blur border border-gold/20 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-gold-deep" />
                  </div>
                  <h3 className="font-display text-xl text-forest-deep">{item.title}</h3>
                  <p className="text-xs text-forest/60 mt-2 leading-relaxed">{item.description}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HighwayExpansion() {
  return (
    <section className="py-16 bg-forest-deep text-cream border-b border-gold/20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="h-px w-12 bg-gold/30" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold">Infrastructure</span>
          <div className="h-px w-12 bg-gold/30" />
        </div>
        <h3 className="font-display text-3xl sm:text-4xl text-white">
          4 Lane Highway <span className="italic text-gold">Expansion in Progress.</span>
        </h3>
        <p className="mt-4 text-cream/70 max-w-2xl mx-auto text-sm">
          Improved connectivity and accessibility to the Cloud Farming project, enhancing logistics and market reach.
        </p>
        <div className="mt-6 flex justify-center gap-6 text-xs text-cream/40 uppercase tracking-wider flex-wrap">
          <span>🚗 Better Access</span>
          <span>📦 Improved Logistics</span>
          <span>📈 Higher Value</span>
        </div>
      </div>
    </section>
  );
}

function ClosingBanner() {
  return (
    <section className="relative py-20 bg-forest-deep text-cream overflow-hidden border-b border-gold/20">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80')] bg-cover bg-center" />
      </div>
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <Leaf className="w-16 h-16 text-gold mx-auto mb-6" />
        <h2 className="font-display text-4xl sm:text-6xl leading-tight">
          Growing Nature. <br/>
          <span className="italic text-gold">Empowering Futures.</span>
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-cream/60">
          <span>🌱 Sustainable Agriculture</span>
          <span>💧 Water Security</span>
          <span>🌿 Healthy Food</span>
          <span>📈 Smart Investing</span>
        </div>
      </div>
    </section>
  );
}

function ShowcasePageInner() {
  const [filter, setFilter] = useState<"All" | "Aerial" | "Photos" | "Videos">("All");
  const [lightbox, setLightbox] = useState<MediaItem | null>(null);
  const tags = ["All", "Aerial", "Photos", "Videos"] as const;
  const visible = filter === "All" ? allMedia : allMedia.filter((i) => i.tag === filter);

  return (
    <main data-theme="brochure" className="min-h-screen bg-background text-foreground selection:bg-gold/30">
      <SiteNav transparent />
      
      {/* ============================================================
          HERO SECTION - MOBILE ONLY PADDING & RESPONSIVE HEIGHT
          ============================================================ */}
      <section className="relative min-h-screen sm:min-h-0 sm:h-screen w-full overflow-hidden flex items-center justify-center text-cream pt-24 sm:pt-0 pb-12 sm:pb-0">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 3, ease: "easeOut" }}
            src={heroFarm}
            alt="Premium Cloud Farming Estate at Golden Hour"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-transparent to-black/40" />
        </div>

        {/* Green Particles */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full shadow-[0_0_12px_rgba(74,222,128,0.8)]"
              style={{
                background: `radial-gradient(circle, rgba(74,222,128,0.9), rgba(34,197,94,0.4))`,
              }}
              initial={{
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              }}
              animate={{
                y: [null, Math.random() * -300 - 50],
                x: [null, (Math.random() - 0.5) * 100],
                opacity: [0, 0.8, 0],
                scale: [0, 1.5, 0.5],
              }}
              transition={{
                duration: Math.random() * 6 + 4,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>

        {/* Larger green particles */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={`large-${i}`}
              className="absolute w-3 h-3 rounded-full opacity-30"
              style={{
                background: `radial-gradient(circle, rgba(74,222,128,0.5), rgba(34,197,94,0.1))`,
                filter: "blur(2px)",
              }}
              initial={{
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              }}
              animate={{
                y: [null, (Math.random() - 0.5) * 200],
                x: [null, (Math.random() - 0.5) * 200],
                opacity: [0.1, 0.4, 0.1],
              }}
              transition={{
                duration: Math.random() * 10 + 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>

        {/* Content - Centered with mobile-only padding */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 w-full flex flex-col md:flex-row justify-center md:justify-between items-center gap-8 md:gap-12 pt-4 pb-12 sm:pt-24 lg:pt-28 sm:pb-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-2xl flex-1"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-gold/50 bg-black/50 backdrop-blur-md text-gold text-xs tracking-[0.3em] uppercase mb-6 shadow-xl">
              <Sprout className="w-4 h-4" /> V5 Prime X Shashi Agro's Flagship Cloud Farming Project
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]">
              Premium Projects.<br/>
              <span className="italic text-gold drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]">Prosperous Futures.</span>
            </h1>
            <p className="mt-4 text-gold tracking-[0.3em] text-sm uppercase font-display drop-shadow-lg">
              The Future of Wealth is Natural
            </p>
            <p className="mt-6 text-base sm:text-lg md:text-xl text-white/95 leading-relaxed font-medium max-w-xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
              The healthiest soil is the greatest wealth. Experience the 250+ acre Cloud Farming ecosystem—where clean food, productive land, and sustainable tech converge.
            </p>
            
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 sm:gap-5">
              <a href="#pricing" className="inline-flex items-center gap-3 rounded-full px-6 sm:px-8 py-3 sm:py-4 text-sm font-semibold text-forest-deep bg-gradient-to-r from-gold to-yellow-400 hover:scale-105 transition-transform shadow-[0_4px_14px_rgba(212,175,55,0.4)]">
                View Pricing & Tiers <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#concept" className="inline-flex items-center gap-3 rounded-full px-6 sm:px-8 py-3 sm:py-4 text-sm font-semibold text-white border border-gold/40 hover:bg-gold/20 backdrop-blur-md transition-colors bg-black/40 shadow-lg">
                Explore the Estate
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex flex-col gap-3 sm:gap-4 w-full md:w-auto md:min-w-[220px]"
          >
            {[
              { l: "Ecosystem Size", v: "250+ Acres", icon: MapPin },
              { l: "Vision Scale", v: "2000+ Acres", icon: Eye },
              { l: "Water Security", v: "fully integrated", icon: Droplets },
              { l: "Premium Crops", v: "Diversified Yields", icon: Leaf },
            ].map((stat, i) => (
              <div key={i} className="group flex items-center gap-4 sm:gap-5 rounded-2xl border border-white/20 bg-black/50 backdrop-blur-xl px-4 sm:px-6 py-3 sm:py-4 shadow-[0_8px_30px_rgba(0,0,0,0.6)] hover:border-gold/60 transition-colors cursor-default">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gold/15 flex items-center justify-center border border-gold/40">
                  <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 text-gold group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <div className="text-[8px] sm:text-[10px] tracking-[0.2em] uppercase text-white/80 drop-shadow-md">{stat.l}</div>
                  <div className="font-display text-lg sm:text-2xl text-white mt-0.5 drop-shadow-md">{stat.v}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.a 
          href="#concept"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 text-gold hover:text-yellow-300 flex flex-col items-center gap-2 transition-colors z-20 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase font-bold">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </motion.a>
      </section>

      {/* ============================================================
          REORDERED SECTIONS - LOGICAL NARRATIVE FLOW
          ============================================================ */}

      <ProjectOverview />
      
      {/* 🆕 PROJECT A: CLOUD FARMING (Moved to Start) */}
      <ProjectASection />
      
      <KeyPillarsStrip />
      <CoreConcepts />
      <PremiumOrchard />
      <CloudFarmingEcosystem />
      <SmartFarming />
      <NaturalFarming />
      <Infrastructure />
      <ValueCreation />
      <HighwayExpansion />
      <FutureVision />
      <CloudFarmingHighlights />
      <GallerySection visible={visible} setFilter={setFilter} filter={filter} setLightbox={setLightbox} tags={tags} />
      
      <FaqSection />
      <ClosingBanner />

      <SiteFooter />
      <ScrollTopButton />

      {/* Lightbox Implementation */}
      <AnimatePresence>
        {lightbox && (
          <div
            className="fixed inset-0 z-[60] bg-forest-deep/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setLightbox(null)}
            role="dialog"
          >
            <button
              aria-label="Close"
              className="absolute top-4 sm:top-6 right-4 sm:right-6 text-cream hover:text-gold transition-colors bg-white/10 rounded-full p-2 z-50"
              onClick={() => setLightbox(null)}
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            {lightbox.drive && driveEmbedUrl(lightbox.drive) ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-[95vw] sm:w-[90vw] max-w-5xl" 
                onClick={(e) => e.stopPropagation()}
              >
                <iframe
                  src={driveEmbedUrl(lightbox.drive)!}
                  title={lightbox.alt}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="w-full aspect-video rounded-xl sm:rounded-2xl border border-gold/40 shadow-2xl bg-black"
                />
                <div className="mt-4 sm:mt-6 text-cream text-center">
                  <h3 className="font-display text-2xl sm:text-3xl">{lightbox.alt}</h3>
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-cream/70 max-w-2xl mx-auto">{lightbox.desc}</p>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center max-w-[95vw] sm:max-w-[90vw]" 
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={lightbox.src}
                  alt={lightbox.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] sm:max-h-[75vh] max-w-full rounded-xl sm:rounded-2xl object-contain shadow-2xl border border-white/10"
                />
                <div className="mt-4 sm:mt-6 text-cream text-center max-w-2xl">
                  <h3 className="font-display text-2xl sm:text-3xl">{lightbox.alt}</h3>
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-cream/70">{lightbox.desc}</p>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default function ShowcasePage() {
  return <ShowcasePageInner />;
}