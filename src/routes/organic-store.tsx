import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { 
  Store, Leaf, Clock, MapPin, Phone, Mail, 
  Apple, Carrot, IceCream, Sprout, Utensils, Milk,
  ArrowRight, CheckCircle2, Sparkles, Gift, 
  Truck, Shield, Award, Users, Star, Heart,
  ShoppingBag, Package, Search, X, BadgeCheck,
  Coffee, Wheat, Flower2, Droplet, Sun, Moon,
  ShieldCheck, TrendingUp, Trophy, Scissors, Plus, Minus
} from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

// Local Asset Imports
import storeImgAsset from "@/assets/store.png";
import storeImgAsset1 from "@/assets/store1.png";
import heroStoreLocal from "@/assets/storehero.png";

export const Route = createFileRoute("/organic-store")({
  head: () => ({
    meta: [
      { title: "V5 Organic Store — Coming Soon | Hyderabad" },
      {
        name: "description",
        content:
          "V5 Organic Store is coming soon to Hyderabad! Fresh organic fruits, vegetables, pulp based ice creams, cold press oils, idly/dosa batter, and more. A world of better choice.",
      },
      { property: "og:title", content: "V5 Organic Store — Coming Soon" },
      {
        property: "og:description",
        content: "A world of better choice. Your one-stop organic store coming soon to Hyderabad.",
      },
    ],
  }),
  component: ComingSoonOrganicStore,
});

/* ============================================================
   DATA
   ============================================================ */

// Using local hero image
const heroStoreImage = heroStoreLocal;

const categories = [
  { id: "all", label: "All Items", icon: Store },
  { id: "fruits", label: "Fruits", icon: Apple },
  { id: "vegetables", label: "Vegetables", icon: Carrot },
  { id: "icecreams", label: "Pulp Based Ice Creams", icon: IceCream },
  { id: "oils", label: "Cold Press Oils", icon: Droplet },
  { id: "batters", label: "Batters & Mixes", icon: Utensils },
  { id: "powders", label: "Superfood Powders", icon: Sprout },
  { id: "dairy", label: "Dairy & More", icon: Milk },
];

const products = [
  // Fruits
  {
    id: 1,
    name: "Organic Pomegranate",
    category: "fruits",
    image: "https://images.unsplash.com/photo-1541344999736-83eca272f6fc?auto=format&fit=crop&w=600&q=80",
    badge: "Fresh",
    badgeColor: "bg-emerald-500",
    description: "Sweet, juicy Bhagwa pomegranates packed with antioxidants."
  },
  {
    id: 2,
    name: "Organic Anjeer (Figs)",
    category: "fruits",
    image: "https://i.pinimg.com/control1/1200x/6a/a3/ef/6aa3eff52a557f492be14b4f933b5b4f.jpg",
    badge: "Premium",
    badgeColor: "bg-gold",
    description: "Sun-dried organic figs with natural sweetness."
  },
  {
    id: 3,
    name: "Organic Mosambi",
    category: "fruits",
    image: "https://images.pexels.com/photos/30925639/pexels-photo-30925639.jpeg",
    badge: "Fresh",
    badgeColor: "bg-emerald-500",
    description: "Fresh, juicy sweet limes packed with Vitamin C."
  },
  {
    id: 4,
    name: "Organic Mangoes",
    category: "fruits",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80",
    badge: "Seasonal",
    badgeColor: "bg-amber-500",
    description: "Sweet, aromatic organic mangoes. Alphonso variety."
  },
  {
    id: 5,
    name: "Organic Bananas",
    category: "fruits",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80",
    badge: "Fresh",
    badgeColor: "bg-emerald-500",
    description: "Naturally ripened organic bananas. Rich in potassium."
  },
  // Vegetables
  {
    id: 6,
    name: "Organic Tomatoes",
    category: "vegetables",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80",
    badge: "Fresh",
    badgeColor: "bg-emerald-500",
    description: "Farm-fresh organic tomatoes. Perfect for salads and curries."
  },
  {
    id: 7,
    name: "Organic Spinach",
    category: "vegetables",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80",
    badge: "Fresh",
    badgeColor: "bg-emerald-500",
    description: "Fresh organic spinach leaves. Rich in iron and vitamins."
  },
  {
    id: 8,
    name: "Organic Carrots",
    category: "vegetables",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80",
    badge: "Fresh",
    badgeColor: "bg-emerald-500",
    description: "Sweet, crunchy organic carrots. Rich in beta-carotene."
  },
  // Ice Creams (Pulp Based)
 
  {
    id: 10,
    name: "Fig Pulp Ice Cream",
    category: "icecreams",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80",
    badge: "New",
    badgeColor: "bg-purple-500",
    description: "Exclusive pulp-based fig ice cream blended with natural sun-dried fig puree."
  },
 
  // Cold Press Oils
  {
    id: 21,
    name: "Cold Press Groundnut Oil",
    category: "oils",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80",
    badge: "Cold Pressed",
    badgeColor: "bg-amber-600",
    description: "100% pure cold-pressed groundnut oil. Extracted naturally retaining rich aroma."
  },
  {
    id: 22,
    name: "Cold Press Sesame Oil",
    category: "oils",
    image: "https://images.pexels.com/photos/20689447/pexels-photo-20689447.jpeg",
    badge: "Cold Pressed",
    badgeColor: "bg-amber-600",
    description: "Traditional cold-pressed sesame (gingelly) oil for heart-healthy cooking."
  },
  {
    id: 23,
    name: "Cold Press Coconut Oil",
    category: "oils",
    image: "https://images.pexels.com/photos/11809347/pexels-photo-11809347.jpeg",
    badge: "Virgin",
    badgeColor: "bg-emerald-500",
    description: "Extra virgin cold-pressed coconut oil. Ideal for diet, skin, and culinary uses."
  },
  // Batters
  {
    id: 12,
    name: "Organic Idly Batter",
    category: "batters",
    image: "https://i.pinimg.com/1200x/b1/ee/d0/b1eed006518e4fc6cf02f9e4be38c961.jpg",
    badge: "Fresh",
    badgeColor: "bg-emerald-500",
    description: "Freshly ground organic idly batter. Made with organic rice and urad dal."
  },
  {
    id: 13,
    name: "Organic Dosa Batter",
    category: "batters",
    image: "https://i.pinimg.com/236x/38/36/c0/3836c0036ec091eb60f584050d38b361.jpg",
    badge: "Fresh",
    badgeColor: "bg-emerald-500",
    description: "Traditional organic dosa batter with perfect fermentation for crispy dosas."
  },
  
  // Powders
  {
    id: 15,
    name: "Organic Moringa Powder",
    category: "powders",
    image: "https://i.pinimg.com/736x/3c/f0/1a/3cf01a5b7839469484d259300e98662e.jpg",
    badge: "Superfood",
    badgeColor: "bg-emerald-700",
    description: "Pure organic moringa powder. Rich in vitamins, iron, and natural antioxidants."
  },
  {
    id: 16,
    name: "Organic Wheatgrass Powder",
    category: "powders",
    image: "https://i.pinimg.com/1200x/b8/ac/07/b8ac07b254df1162947caa9352d6ae12.jpg",
    badge: "Superfood",
    badgeColor: "bg-emerald-700",
    description: "Fresh organic wheatgrass powder for ultimate daily detoxification and energy."
  },
  {
    id: 17,
    name: "Organic Turmeric Powder",
    category: "powders",
    image: "https://i.pinimg.com/control1/736x/82/87/b5/8287b5cdbc4e6f6ee4b812b66295b922.jpg",
    badge: "Pure",
    badgeColor: "bg-amber-600",
    description: "High-curcumin pure organic turmeric powder for cooking and deep wellness."
  },
  // Dairy
  {
    id: 18,
    name: "Organic Ghee",
    category: "dairy",
    image: "https://i.pinimg.com/736x/4d/73/a5/4d73a54b122f12ba2f21e1263361c6f2.jpg",
    badge: "Pure",
    badgeColor: "bg-amber-600",
    description: "Pure organic bilona ghee from grass-fed cows. Rich in nutrients and taste."
  },
  {
    id: 19,
    name: "Organic Curd",
    category: "dairy",
    image: "https://i.pinimg.com/control1/736x/de/f5/14/def514b1a5227053e3410c7de77f09e9.jpg",
    badge: "Fresh",
    badgeColor: "bg-emerald-500",
    description: "Fresh organic curd from A2 milk. Probiotic-rich, thick, and delicious."
  },
  {
    id: 20,
    name: "Organic Paneer",
    category: "dairy",
    image: "https://i.pinimg.com/736x/c2/6c/6e/c26c6e623463b24581dce8e4f32ea784.jpg",
    badge: "Fresh",
    badgeColor: "bg-emerald-500",
    description: "Fresh organic paneer from A2 milk. Exceptionally soft, rich, and perfect for curries."
  },
];

const features = [
  { icon: Leaf, title: "100% Organic", desc: "Certified organic produce from our farms" },
  { icon: Droplet, title: "Purity Preserved", desc: "Cold pressed oils and natural processing" },
  { icon: Shield, title: "Quality Assured", desc: "Lab-tested for purity & nutrition" },
  { icon: Award, title: "Farm Direct", desc: "Direct from farm to your doorstep" },
  { icon: Users, title: "Community Supported", desc: "Support local farmers" },
  { icon: Clock, title: "Convenient Hours", desc: "9:00 AM - 9:00 PM, 7 days a week" },
];

const productCategories = [
  { icon: Apple, label: "Organic Fruits", count: "5 varieties" },
  { icon: Carrot, label: "Fresh Vegetables", count: "3 varieties" },
  { icon: IceCream, label: "Pulp Ice Creams", count: "3 flavors" },
  { icon: Droplet, label: "Cold Press Oils", count: "3 varieties" },
  { icon: Utensils, label: "Batters & Mixes", count: "3 types" },
  { icon: Milk, label: "Dairy & More", count: "3 items" },
];

const storeHighlights = [
  { icon: BadgeCheck, label: "Certified Organic", color: "bg-emerald-500" },
  { icon: Droplet, label: "Cold Pressed", color: "bg-amber-500" },
  { icon: Leaf, label: "100% Natural", color: "bg-green-500" },
  { icon: Heart, label: "Health First", color: "bg-rose-500" },
];

/* ============================================================
   FAQ SECTION
   ============================================================ */

function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  
  const faqs = [
    {
      q: "When is the V5 Organic Store opening?",
      a: "The V5 Organic Store is coming soon to Hyderabad! Subscribe to our newsletter to be the first to know about our grand opening date and exclusive launch offers."
    },
    {
      q: "Where will the store be located?",
      a: "The store will be located in Hyderabad, Telangana. The exact address will be announced closer to the opening date. Stay tuned for updates!"
    },
    {
      q: "What products will be available at the store?",
      a: "We will offer a wide range of organic products including fresh fruits and vegetables, pulp-based ice creams, cold-pressed oils, idly/dosa batters, superfood powders, dairy products, and more."
    },
    {
      q: "Are all products 100% organic and certified?",
      a: "Yes! Every product in our store is 100% organic and certified. We source directly from our own farms and partner farms that follow strict organic farming practices."
    },
    {
      q: "What are cold-pressed oils?",
      a: "Cold-pressed oils are extracted using traditional methods without heat, preserving the natural nutrients, antioxidants, and flavor. We offer groundnut, sesame, and coconut oils."
    },
    {
      q: "What is pulp-based ice cream?",
      a: "Pulp-based ice creams are made with real fruit pulp instead of artificial flavors. We offer mango, fig, and strawberry pulp ice creams made with 100% natural ingredients."
    },
    {
      q: "Do you offer home delivery?",
      a: "Initially, we will focus on the in-store experience. Home delivery options will be announced after the store opens. Subscribe to our updates for the latest information."
    },
    {
      q: "How can I stay updated about the store opening?",
      a: "You can subscribe to our newsletter on this page, follow us on social media, or check back regularly for updates. We'll announce the opening date and all special offers through these channels."
    }
  ];

  return (
    <section className="relative py-24 bg-white border-b border-gold/10">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-16">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase font-semibold">Clarity First</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-forest-deep">
            Frequently Asked <span className="italic text-gold-deep">Questions.</span>
          </h2>
          <p className="mt-3 text-forest/60 text-sm max-w-2xl mx-auto">
            Everything you need to know about V5 Organic Store, our products, and the launch.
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

export function RibbonReveal() {
  const [isVisible, setIsVisible] = useState(true);
  const [isCut, setIsCut] = useState(false);

  useEffect(() => {
    // Lock scroll while playing
    document.body.style.overflow = "hidden";

    // Trigger the cut at 0.9s
    const cutTimer = setTimeout(() => setIsCut(true), 900);

    // Unmount and unlock scroll at 3.5s
    const cleanupTimer = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = "unset";
    }, 3500);

    return () => {
      clearTimeout(cutTimer);
      clearTimeout(cleanupTimer);
      document.body.style.overflow = "unset";
    };
  }, []);

  if (!isVisible) return null;

  // Ribbon SVG Paths from your provided code
  const leftRibbonInit = "M 0 220 C 200 228, 400 228, 500 220 L 500 280 C 400 288, 200 288, 0 280 Z";
  const leftRibbonDraped = "M 0 220 C 120 270, 180 460, 230 580 L 180 590 C 130 470, 70 360, 0 280 Z";

  const rightRibbonInit = "M 1000 220 C 800 228, 600 228, 500 220 L 500 280 C 600 288, 800 288, 1000 280 Z";
  const rightRibbonDraped = "M 1000 220 C 880 270, 820 460, 770 580 L 820 590 C 870 470, 930 360, 1000 280 Z";

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden select-none bg-[#0d1a12]">
      
      {/* Dynamic Scoped Styles for Particles & Gradients */}
      <style>{`
        .gold-dust {
          position: absolute;
          background: radial-gradient(circle, #D4AF37, #fbbf24);
          border-radius: 50%;
          box-shadow: 0 0 12px rgba(212, 175, 55, 0.6);
          animation: dustFloat 3s ease-in-out infinite;
        }
        @keyframes dustFloat {
          0%, 100% { opacity: 0.1; transform: translateY(0px) scale(1); }
          50% { opacity: 0.8; transform: translateY(-60px) scale(1.5); }
        }
        .sparkle-trail {
          position: absolute;
          width: 6px;
          height: 6px;
          background: #D4AF37;
          border-radius: 50%;
          box-shadow: 0 0 20px rgba(212, 175, 55, 0.8);
          animation: sparkleTrail 1.2s ease forwards;
          opacity: 0;
        }
        @keyframes sparkleTrail {
          0% { opacity: 0; transform: scale(0) rotate(0deg); }
          30% { opacity: 1; transform: scale(2) rotate(180deg); }
          100% { opacity: 0; transform: scale(0.5) rotate(360deg) translateY(-80px); }
        }
        .flash-ring {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 60px; height: 60px;
          border-radius: 50%;
          border: 3px solid #D4AF37;
          box-shadow: 0 0 60px rgba(212, 175, 55, 0.3), inset 0 0 60px rgba(212, 175, 55, 0.1);
        }
      `}</style>

      {/* Gold Dust Particles */}
      <div className="absolute inset-0 z-[5] pointer-events-none">
        {[
          { l: "5%", d: "0.2s", s: "3px" }, { l: "15%", d: "1.2s", s: "5px" },
          { l: "25%", d: "0.6s", s: "3px" }, { l: "35%", d: "1.8s", s: "6px" },
          { l: "45%", d: "0.4s", s: "4px" }, { l: "55%", d: "1.4s", s: "3px" },
          { l: "65%", d: "0.8s", s: "5px" }, { l: "75%", d: "1.6s", s: "4px" },
          { l: "85%", d: "0.3s", s: "3px" }, { l: "95%", d: "1.0s", s: "5px" },
          { l: "10%", d: "2.0s", s: "4px" }, { l: "50%", d: "0.7s", s: "6px" },
          { l: "70%", d: "1.3s", s: "3px" }, { l: "30%", d: "1.9s", s: "4px" },
          { l: "90%", d: "0.5s", s: "5px" },
        ].map((dust, i) => (
          <div 
            key={i} 
            className="gold-dust" 
            style={{ left: dust.l, top: "80%", animationDelay: dust.d, width: dust.s, height: dust.s }} 
          />
        ))}
      </div>

      {/* Left Glass Panel */}
      <motion.div
        className="absolute left-0 top-0 w-1/2 h-full z-20"
        style={{
          background: "linear-gradient(135deg, rgba(13, 26, 18, 0.95), rgba(13, 26, 18, 0.6))",
          backdropFilter: "blur(24px)",
          borderRight: "2px solid rgba(212, 175, 55, 0.2)",
          boxShadow: "4px 0 60px rgba(212, 175, 55, 0.05)",
        }}
        initial={{ x: 0 }}
        animate={{ x: "-100%" }}
        transition={{ delay: 1.8, duration: 1.4, ease: "easeInOut" }}
      >
        <div className="absolute right-[-2px] top-0 bottom-0 w-[4px] bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent opacity-60" />
      </motion.div>

      {/* Right Glass Panel */}
      <motion.div
        className="absolute right-0 top-0 w-1/2 h-full z-20"
        style={{
          background: "linear-gradient(225deg, rgba(13, 26, 18, 0.95), rgba(13, 26, 18, 0.6))",
          backdropFilter: "blur(24px)",
          borderLeft: "2px solid rgba(212, 175, 55, 0.2)",
          boxShadow: "-4px 0 60px rgba(212, 175, 55, 0.05)",
        }}
        initial={{ x: 0 }}
        animate={{ x: "100%" }}
        transition={{ delay: 1.8, duration: 1.4, ease: "easeInOut" }}
      >
        <div className="absolute left-[-2px] top-0 bottom-0 w-[4px] bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent opacity-60" />
      </motion.div>

      {/* Luxury Velvet Ribbon */}
      <div className="absolute inset-0 z-30 flex items-center justify-center">
        <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id="velvetRed" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5c0e0e" />
              <stop offset="15%" stopColor="#8b1a1a" />
              <stop offset="35%" stopColor="#dc2626" />
              <stop offset="50%" stopColor="#f87171" />
              <stop offset="65%" stopColor="#dc2626" />
              <stop offset="85%" stopColor="#8b1a1a" />
              <stop offset="100%" stopColor="#5c0e0e" />
            </linearGradient>

            <linearGradient id="premiumGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#b8860b" />
              <stop offset="30%" stopColor="#D4AF37" />
              <stop offset="50%" stopColor="#FFF5D1" />
              <stop offset="70%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#b8860b" />
            </linearGradient>

            <filter id="premiumShadow" x="-10%" y="-10%" width="130%" height="130%">
              <feDropShadow dx="0" dy="15" stdDeviation="15" floodColor="#000000" floodOpacity="0.8" />
              <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#000000" floodOpacity="0.3" />
            </filter>
          </defs>

          {/* Left Ribbon Morph */}
          <motion.path
            d={isCut ? leftRibbonDraped : leftRibbonInit}
            fill="url(#velvetRed)"
            stroke="url(#premiumGold)"
            strokeWidth="3"
            filter="url(#premiumShadow)"
            transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
          />

          {/* Right Ribbon Morph */}
          <motion.path
            d={isCut ? rightRibbonDraped : rightRibbonInit}
            fill="url(#velvetRed)"
            stroke="url(#premiumGold)"
            strokeWidth="3"
            filter="url(#premiumShadow)"
            transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
          />
        </svg>
      </div>

      {/* Scissors Luxury Animation */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 text-[48px] md:text-[72px]"
        style={{ filter: "drop-shadow(0 0 40px rgba(212, 175, 55, 0.6))" }}
        initial={{ opacity: 0, scale: 0, rotate: -45 }}
        animate={isCut ? {
          opacity: [0, 1, 1, 1, 0],
          scale: [0, 1.3, 1.1, 1, 0.7],
          rotate: [-45, 5, -2, 0, 0],
          y: ["-50%", "-50%", "-50%", "-50%", "calc(-50% - 40px)"]
        } : { opacity: 0 }}
        transition={{ duration: 1.0, times: [0, 0.4, 0.6, 0.8, 1], ease: "easeOut" }}
      >
        ✂️
      </motion.div>

      {/* Flash Burst Premium */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[35] pointer-events-none rounded-full blur-[12px]"
        style={{ background: "radial-gradient(circle, rgba(212, 175, 55, 0.9), rgba(212, 175, 55, 0.2), transparent)" }}
        initial={{ opacity: 0, scale: 0 }}
        animate={isCut ? { opacity: [0, 1, 0], scale: [0, 2, 4] } : { opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="w-[120px] h-[120px]" />
      </motion.div>

      {/* Flash Ring */}
      {isCut && (
        <motion.div
          className="flash-ring"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 2.5, 4] }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.05 }}
        />
      )}

      {/* Sparkle Trails */}
      {isCut && (
        <div className="absolute inset-0 z-40 pointer-events-none">
          {[
            { t: "45%", l: "48%", d: 0.05 }, { t: "55%", l: "52%", d: 0.1 },
            { t: "50%", l: "45%", d: 0.15 }, { t: "50%", l: "55%", d: 0.2 },
            { t: "42%", l: "50%", d: 0.25 }, { t: "58%", l: "50%", d: 0.3 }
          ].map((spark, i) => (
            <div 
              key={i} 
              className="sparkle-trail" 
              style={{ top: spark.t, left: spark.l, animationDelay: `${spark.d}s` }} 
            />
          ))}
        </div>
      )}

      {/* Center Emblem Premium */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[45] flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.7, filter: "blur(8px)" }}
        animate={{
          opacity: [0, 1, 1, 1, 0],
          scale: [0.7, 1.05, 1.08, 1, 1.2],
          filter: ["blur(8px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(8px)"]
        }}
        transition={{ duration: 2.0, times: [0, 0.3, 0.6, 0.8, 1], ease: "easeInOut", delay: 0.1 }}
      >
        <div className="w-[100px] h-[100px] md:w-[140px] md:h-[140px] rounded-full flex flex-col items-center justify-center relative overflow-visible"
             style={{
               background: "radial-gradient(circle at 30% 30%, rgba(13, 26, 18, 0.9), rgba(13, 26, 18, 0.98))",
               backdropFilter: "blur(16px)",
               border: "3px solid #D4AF37",
               boxShadow: "0 0 60px rgba(212, 175, 55, 0.2), inset 0 0 60px rgba(212, 175, 55, 0.05)"
             }}>
          
          {/* Rotating Rings */}
          <motion.div 
            className="absolute -inset-[8px] rounded-full border-[2px] border-transparent border-t-[#D4AF37] border-r-[#fbbf24]"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <motion.div 
            className="absolute -inset-[16px] rounded-full border-[2px] border-transparent border-b-[#D4AF37] border-l-[#fbbf24]"
            animate={{ rotate: -360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />

          <Store className="w-8 h-8 md:w-11 md:h-11 text-gold drop-shadow-[0_0_20px_rgba(212,175,55,0.3)] mb-1" />
          <span className="text-[7px] md:text-[11px] font-bold text-[#D4AF37] uppercase text-center leading-tight tracking-[0.35em] font-serif">
            <span className="block">Grand</span>
            <span className="block">Opening</span>
          </span>
        </div>
      </motion.div>

    </div>
  );
}
/* ============================================================
   NEW SECTIONS
   ============================================================ */

// 1. Why Organic Banner Section
function WhyOrganic() {
  const benefits = [
    { icon: ShieldCheck, title: "100% Chemical Free", desc: "No synthetic pesticides, fertilizers, or GMOs" },
    { icon: Heart, title: "Better Nutrition", desc: "Higher antioxidant levels and essential nutrients" },
    { icon: Leaf, title: "Eco-Friendly", desc: "Sustainable farming that protects soil and water" },
    { icon: Award, title: "Certified Quality", desc: "Lab-tested and verified for purity" },
  ];

  return (
    <section className="py-20 bg-white border-b border-gold/10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase font-semibold">Why Organic</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-forest-deep">
            Choose <span className="italic text-gold-deep">Pure. Choose Organic.</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-2xl border border-gold/20 bg-secondary/30 p-6 text-center hover:border-gold/50 hover:-translate-y-1 transition-all">
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center text-gold-deep mx-auto border border-gold/20">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg mt-4 text-forest-deep">{item.title}</h3>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// 2. Farm to Store Journey Section
function FarmToStore() {
  const steps = [
    { icon: Sprout, label: "Our Farms", desc: "Certified organic farms" },
    { icon: Truck, label: "Fresh Harvest", desc: "Picked at peak ripeness" },
    { icon: Shield, label: "Quality Check", desc: "Lab-verified purity" },
    { icon: Store, label: "Your Store", desc: "Fresh on your shelf" },
  ];

  return (
    <section className="py-20 bg-secondary border-b border-gold/10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase font-semibold">Our Promise</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-forest-deep">
            From Farm to <span className="italic text-gold-deep">Your Table.</span>
          </h2>
        </div>
        <div className="relative">
          <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-gold/20 hidden md:block -translate-y-1/2" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="flex flex-col items-center text-center relative">
                  <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center z-10 shadow-lg">
                    <Icon className="w-7 h-7 text-gold-deep" />
                  </div>
                  <div className="mt-3">
                    <div className="font-display text-base text-forest-deep">{step.label}</div>
                    <div className="text-[10px] text-muted-foreground">{step.desc}</div>
                  </div>
                  {idx < steps.length - 1 && (
                    <ArrowRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gold/30" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function HealthyFoodBanner() {
  return (
    <section className="relative py-24 bg-forest-deep text-cream overflow-hidden border-b border-gold/20">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80')] bg-cover bg-center mix-blend-overlay" />
      </div>
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <Sprout className="w-16 h-16 text-gold mx-auto mb-6" />
        <h2 className="font-display text-4xl sm:text-6xl leading-tight">
          Healthy Food <br/><span className="italic text-gold">is the Future.</span>
        </h2>
        <p className="mt-6 text-cream/80 max-w-2xl mx-auto text-lg">
          Pure Food Today. A Better Tomorrow.
        </p>
        <div className="mt-8 flex justify-center gap-8 text-sm text-cream/60 flex-wrap">
          <span>🌿 100% Natural</span>
          <span>🧪 Lab Verified</span>
          <span>🌱 Chemical Free</span>
        </div>
      </div>
    </section>
    
  );
}


// 3. Seasonal Produce Section - Watermelons instead of Mangoes
function SeasonalProduce() {
  const seasonal = [
    { name: "Watermelons", icon: "🍉", season: "Summer Favorite" },
    { name: "Pomegranates", icon: "🍎", season: "Winter Favorite" },
    { name: "Figs", icon: "🍐", season: "Premium Harvest" },
    { name: "Mosambi", icon: "🍊", season: "Vitamin C Season" },
  ];

  return (
    <section className="py-16 bg-white border-b border-gold/10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-8">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase font-semibold">Seasonal Picks</p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl text-forest-deep">
            What's <span className="italic text-gold-deep">Fresh Today?</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {seasonal.map((item) => (
            <div key={item.name} className="rounded-2xl bg-gradient-to-br from-gold/5 to-emerald-50/30 border border-gold/20 p-6 text-center hover:border-gold/50 transition-all">
              <div className="text-4xl mb-2">{item.icon}</div>
              <div className="font-display text-lg text-forest-deep">{item.name}</div>
              <div className="text-[8px] text-gold-deep uppercase tracking-wider font-semibold">{item.season}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 4. Store Features Section
function StoreFeatures() {
  const storeFeatures = [
    { icon: "🌿", title: "100% Organic", desc: "Every product is certified organic and sourced from our own farms" },
    { icon: "🧪", title: "Lab Verified", desc: "All products undergo rigorous laboratory testing for purity" },
    { icon: "🚚", title: "Farm Fresh", desc: "Direct from farm to store, ensuring maximum freshness" },
    { icon: "💧", title: "Cold Pressed", desc: "Oils and juices extracted using traditional cold-press methods" },
    { icon: "🌍", title: "Sustainable", desc: "Eco-friendly practices that protect our planet" },
    { icon: "❤️", title: "Healthy Living", desc: "Supporting your family's health with pure, natural food" },
  ];

  return (
    <section className="py-20 bg-secondary border-b border-gold/10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase font-semibold">Store Features</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-forest-deep">
            Why Shop at <span className="italic text-gold-deep">V5 Organic Store?</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {storeFeatures.map((item) => (
            <div key={item.title} className="rounded-2xl border border-gold/20 bg-card p-6 hover:border-gold/50 hover:-translate-y-1 transition-all">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-display text-lg text-forest-deep">{item.title}</h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 5. Community Section
function CommunitySection() {
  return (
    <section className="py-20 bg-forest-deep text-cream border-b border-gold/20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <div className="text-5xl mb-4">🌱</div>
        <h2 className="font-display text-3xl sm:text-4xl">
          Join the <span className="italic text-gold">Organic Community.</span>
        </h2>
        <p className="mt-4 text-cream/70 max-w-2xl mx-auto text-sm leading-relaxed">
          Be part of a growing community that values health, sustainability, and pure food.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-8">
          <div>
            <div className="font-display text-3xl text-gold">500+</div>
            <div className="text-[10px] text-cream/40 uppercase tracking-wider">Happy Customers</div>
          </div>
          <div>
            <div className="font-display text-3xl text-gold">50+</div>
            <div className="text-[10px] text-cream/40 uppercase tracking-wider">Organic Products</div>
          </div>
          <div>
            <div className="font-display text-3xl text-gold">100%</div>
            <div className="text-[10px] text-cream/40 uppercase tracking-wider">Satisfaction</div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email for updates"
            className="flex-1 px-4 py-3 rounded-full border border-gold/30 bg-white/10 backdrop-blur-sm text-cream placeholder:text-cream/50 focus:outline-none focus:border-gold/60 text-sm"
          />
          <button
            onClick={() => toast.success("Thanks for joining our community!")}
            className="px-6 py-3 rounded-full font-semibold text-forest-deep shadow-[var(--shadow-gold)] transition-transform hover:scale-105"
            style={{ background: "var(--gradient-gold)" }}
          >
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   MAIN PAGE COMPONENT
   ============================================================ */

function ComingSoonOrganicStore() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main data-theme="brochure" className="min-h-screen bg-background">
      {/* Ribbon Cutting Animation - RED */}
      <RibbonReveal />
      
      <SiteNav transparent />
      
      {/* Hero Section with local image */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden text-cream pt-24">
        <div className="absolute inset-0">
          <img
            src={heroStoreImage}
            alt="V5 Organic Store"
            className="w-full h-full object-cover brightness-110 contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/70 via-forest-deep/50 to-forest-deep/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/60 via-transparent to-transparent" />
        </div>

        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute top-20 left-20 w-64 h-64 rounded-full border border-gold/30" />
          <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full border border-gold/20" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-gold/10" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 py-16 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-black/20 backdrop-blur px-4 py-1.5 mb-6">
                <p className="text-[10px] sm:text-[11px] tracking-[0.4em] text-gold uppercase">PROJECT-C   </p>
                <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                <p className="text-[10px] sm:text-[11px] tracking-[0.4em] text-gold uppercase"> Coming Soon</p>
              </div>
              
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-tight drop-shadow-lg">
                V5 x shashi agro  
                <br />
                <span className="italic text-gold"> Organic Store</span>
              </h1>
              
              <p className="mt-4 font-display text-2xl sm:text-3xl text-gold-deep tracking-wide drop-shadow-md">
                "A world of better choice"
              </p>
              
              <p className="mt-6 text-lg sm:text-xl text-cream/90 max-w-xl leading-relaxed drop-shadow-md">
                Your one-stop destination for farm-fresh organic produce, cold press oils,
                healthy foods, and natural wellness products — coming soon to Hyderabad.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {storeHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <span
                      key={item.label}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-white shadow-sm ${item.color}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {item.label}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-center lg:justify-end w-full">
              <div className="relative w-full max-w-sm rounded-[2rem] overflow-hidden border border-gold/30 bg-black/30 backdrop-blur-xl p-10 flex flex-col items-center justify-center min-h-[360px] shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                
                <div className="relative w-28 h-28 mb-8">
                  <motion.div 
                    className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-gold border-r-gold/50 border-b-gold/20"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div 
                    className="absolute inset-3 rounded-full border-[3px] border-transparent border-l-gold-deep border-b-gold-deep/50"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Leaf className="w-8 h-8 text-gold drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]" />
                  </div>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl text-cream tracking-widest uppercase drop-shadow-md text-center">
                  Coming Soon
                </h3>
                <p className="mt-3 text-[10px] text-gold/80 tracking-[0.2em] uppercase text-center font-medium">
                  Curating the best of nature
                </p>
                
                <div className="mt-6 flex gap-2">
                  {[0, 1, 2].map((idx) => (
                    <motion.div
                      key={idx}
                      className="w-2 h-2 rounded-full bg-gold"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: idx * 0.2 }}
                    />
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* NEW: Why Organic Banner */}
      <WhyOrganic />

      {/* NEW: Farm to Store Journey */}
      <FarmToStore />
      
      <HealthyFoodBanner />

      {/* Store Interior Preview */}
      <section className="relative py-16 bg-secondary text-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase">Store Preview</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl leading-tight">
                A Space Designed for <span className="italic text-gold-deep">Wellness</span>
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our store is thoughtfully designed to create a warm, inviting atmosphere where 
                you can explore the best of organic produce. From fresh fruits and vegetables 
                to specialty health foods, every corner reflects our commitment to purity and wellness.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "🌿 Dedicated organic produce section",
                  "🍦 In-store pulp based organic ice cream counter",
                  "💧 Fresh cold pressed oil extraction display",
                  "🏷️ Transparent pricing and sourcing",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <span className="text-gold-deep">✦</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-3xl overflow-hidden border border-gold/20 shadow-xl">
              <img
                src={storeImgAsset1}
                alt="Store Interior Preview"
                className="w-full h-[300px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                <div className="text-cream">
                  <p className="font-display text-xl">Coming Soon</p>
                  <p className="text-cream/70 text-sm">V5 Organic Store Interior</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="relative py-12 bg-background border-b border-gold/10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-8">
            <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase">Shop by Category</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl">What We'll Offer</h2>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {productCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.label}
                  className="rounded-2xl border border-gold/20 bg-card p-4 text-center hover:border-gold/50 hover:-translate-y-1 transition-all cursor-pointer"
                  onClick={() => {
                    const category = categories.find(c => c.label === cat.label);
                    if (category) setActiveCategory(category.id);
                  }}
                >
                  <div className="w-12 h-12 rounded-full bg-gold/10 mx-auto flex items-center justify-center text-gold-deep">
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-[10px] font-medium mt-2 leading-tight">{cat.label}</p>
                  <p className="text-[8px] text-muted-foreground">{cat.count}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* NEW: Seasonal Produce - Watermelons */}
      <SeasonalProduce />

      {/* Product Grid Section - Removed Prices */}
      <section id="products" className="relative py-20 bg-background text-foreground scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase">Our Products</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl">
                Coming Soon to Our <span className="italic text-gold-deep">Store</span>
              </h2>
              <p className="text-sm text-muted-foreground mt-1">20+ organic products available at launch</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="pl-9 pr-4 py-2 rounded-full border border-gold/20 bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 text-sm w-40 sm:w-56"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                    isActive
                      ? "bg-gold text-forest-deep shadow-md"
                      : "bg-card border border-gold/20 text-foreground/70 hover:border-gold/50"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {cat.label}
                </button>
              );
            })}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-display text-xl">No products found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group rounded-2xl border border-gold/20 bg-card hover:border-gold/50 hover:shadow-xl transition-all overflow-hidden cursor-pointer flex flex-col"
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="relative aspect-square overflow-hidden shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <span className={`absolute top-2 left-2 text-[8px] font-medium text-white px-2 py-0.5 rounded-full shadow-sm ${product.badgeColor}`}>
                      {product.badge}
                    </span>
                    <div className="absolute bottom-2 left-2 right-2">
                      <span className="inline-block text-[9px] font-medium text-white bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/20">
                        Coming Soon
                      </span>
                    </div>
                  </div>

                  <div className="p-3 flex flex-col flex-1">
                    <h3 className="font-display text-sm text-forest-deep line-clamp-1">{product.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2 flex-1">{product.description}</p>
                    <div className="flex items-center justify-end mt-3 pt-2 border-t border-gold/10">
                      <ArrowRight className="w-3.5 h-3.5 text-gold group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Product Modal - Removed Prices */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-card rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl border border-gold/20"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors z-10 backdrop-blur"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="grid md:grid-cols-2 gap-6 p-6">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-inner border border-border">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between py-2">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`text-[10px] font-medium text-white px-3 py-1 rounded-full shadow-sm ${selectedProduct.badgeColor}`}>
                        {selectedProduct.badge}
                      </span>
                      <span className="text-[10px] font-medium text-gold-deep bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
                        Launching Soon
                      </span>
                    </div>
                    <h3 className="font-display text-3xl text-forest-deep leading-tight">{selectedProduct.name}</h3>
                    <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{selectedProduct.description}</p>
                    <div className="mt-6 p-4 rounded-xl border border-gold/20 bg-gold/5 flex gap-3 items-start">
                      <Store className="w-5 h-5 text-gold-deep shrink-0 mt-0.5" />
                      <p className="text-sm text-foreground/80 leading-relaxed">
                        <span className="font-medium text-forest-deep">Available exclusively in-store</span>
                        <br />
                        <span className="text-muted-foreground text-xs">V5 Organic Store, Hyderabad (Opening Soon)</span>
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      const email = prompt("Enter your email to get notified when this product is available:");
                      if (email) {
                        toast.success(`We'll notify you at ${email} when ${selectedProduct.name} is available!`);
                        setSelectedProduct(null);
                      }
                    }}
                    className="mt-6 w-full py-4 rounded-full font-semibold text-forest-deep transition-transform hover:scale-105 shadow-md flex justify-center items-center gap-2"
                    style={{ background: "var(--gradient-gold)" }}
                  >
                    Notify Me When Available <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* NEW: Store Features */}
      <StoreFeatures />

      {/* Features Section */}
      <section className="relative py-20 bg-secondary text-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase">Why Choose Us</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl leading-tight">
              Pure, Natural & <span className="italic text-gold-deep">Sustainable</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-gold/20 bg-card p-6 hover:border-gold/50 hover:-translate-y-1 transition-all"
                >
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold-deep border border-gold/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl mt-4">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="relative py-20 bg-background text-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase">Store Location</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl leading-tight">
                Find Us <span className="italic text-gold-deep">Soon</span>
              </h2>
              
              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold-deep shrink-0 border border-gold/20">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="pt-1">
                    <p className="text-sm font-bold text-forest-deep uppercase tracking-wider">Store Address</p>
                    <p className="text-sm text-muted-foreground mt-1">Coming Soon to Hyderabad, Telangana</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold-deep shrink-0 border border-gold/20">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="pt-1">
                    <p className="text-sm font-bold text-forest-deep uppercase tracking-wider">Phone</p>
                    <p className="text-sm text-muted-foreground mt-1">+91 90000 00000</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold-deep shrink-0 border border-gold/20">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="pt-1">
                    <p className="text-sm font-bold text-forest-deep uppercase tracking-wider">Email</p>
                    <p className="text-sm text-muted-foreground mt-1">organic@v5prime.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold-deep shrink-0 border border-gold/20">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="pt-1">
                    <p className="text-sm font-bold text-forest-deep uppercase tracking-wider">Store Hours</p>
                    <p className="text-sm text-muted-foreground mt-1">Opening Soon! 9:00 AM - 9:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative rounded-[2rem] overflow-hidden border border-gold/20 bg-gradient-to-br from-forest-deep to-forest-deep/50 min-h-[450px] flex flex-col items-center justify-center shadow-2xl">
              <img
                src={storeImgAsset1}
                alt="V5 Organic Store Interior"
                className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
              />
              <div className="relative text-center z-10 p-8">
                <div className="w-24 h-24 rounded-full bg-black/40 backdrop-blur mx-auto flex items-center justify-center border border-gold/30 mb-6 shadow-xl">
                  <Store className="w-10 h-10 text-gold" />
                </div>
                <h3 className="font-display text-4xl text-cream drop-shadow-md">V5 Organic Store</h3>
                <p className="text-gold mt-2 tracking-[0.2em] uppercase text-xs font-bold">Coming Soon to Hyderabad</p>
                <div className="mt-8 flex justify-center gap-3 flex-wrap">
                  {[Leaf, Apple, Carrot, IceCream, Sprout, Milk].map((Icon, i) => (
                    <span
                      key={i}
                      className="w-12 h-12 rounded-full bg-white/10 backdrop-blur border border-gold/20 flex items-center justify-center text-gold shadow-sm"
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: Community Section */}
      <CommunitySection />

      {/* NEW: FAQ Section */}
      <FaqSection />

      {/* CTA Section */}
      <section className="relative py-24 bg-forest-deep text-cream overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/80 to-transparent" />
        
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <Sparkles className="w-16 h-16 text-gold mx-auto mb-6" />
          <h2 className="font-display text-4xl sm:text-6xl leading-tight">
            Ready for Fresh, <br/><span className="italic text-gold">Organic</span> Goodness?
          </h2>
          <p className="mt-6 text-cream/80 max-w-2xl mx-auto text-lg">
            Be the first to know when we open our doors. Subscribe for updates and exclusive launch offers.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 rounded-full border border-gold/30 bg-white/10 backdrop-blur-sm text-cream placeholder:text-cream/50 focus:outline-none focus:border-gold/60 shadow-inner"
            />
            <button
              onClick={() => toast.success("Thanks! We'll notify you at launch.")}
              className="px-8 py-4 rounded-full font-bold text-forest-deep shadow-[var(--shadow-gold)] transition-transform hover:scale-105"
              style={{ background: "var(--gradient-gold)" }}
            >
              Notify Me
            </button>
          </div>
          
          <p className="mt-6 text-xs text-cream/40 uppercase tracking-widest font-semibold">
            No spam, unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}