import React, { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import {
  MapPin, Phone, Mail, MessageCircle, Send, ShieldCheck, 
  FileText, ArrowRight, Users, Target, BookOpen, TrendingUp, 
  Leaf, Building2, Heart, Shield, Award, Clock, Star,
  Newspaper, Landmark, ChevronUp, CheckCircle2, 
  Sparkles, Gift, Truck, Recycle, Zap, Compass,
  Linkedin, Plus, Minus, Calendar, ChevronRight, Play
} from "lucide-react";
import { useState, useEffect, useRef, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

// Import logo video
import logoVideo from "@/assets/logo.mp4";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "About Us | V5 Prime — Vision to Victory" },
      {
        name: "description",
        content: "Learn more about V5 Prime, our leadership team, our insights into agriculture and real estate, and how to get in touch.",
      },
    ],
  }),
  component: AboutPage,
});

/* ---------- Animation Wrapper ---------- */
const FadeIn = ({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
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
      className={`fixed bottom-6 right-5 sm:right-8 z-50 grid place-items-center h-12 w-12 rounded-full text-forest-deep transition-all duration-300 shadow-[var(--shadow-gold)] ${
        visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
      style={{ background: "var(--gradient-gold)" }}
    >
      <ChevronUp className="w-5 h-5" strokeWidth={2.4} />
    </button>
  );
}

/* ============================================================
   SECTIONS
   ============================================================ */

function Hero() {
  return (
    <section className="relative pt-40 pb-24 lg:pt-48 lg:pb-32 bg-forest-deep text-cream overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop" alt="Corporate Building" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep to-transparent" />
      </div>
      
      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
        <FadeIn>
          <p className="text-[11px] tracking-[0.4em] text-gold uppercase font-semibold mb-6">Discover V5 Prime</p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-tight drop-shadow-lg">
            Vision to <span className="italic text-gold">Victory.</span>
          </h1>
          <p className="mt-8 text-lg sm:text-xl text-cream/80 leading-relaxed font-light max-w-2xl mx-auto">
            We are a collective of real estate visionaries, agricultural experts, and wealth strategists dedicated to redefining sustainable investments in Hyderabad.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/showcase" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-forest-deep bg-gold hover:bg-yellow-400 transition-colors">
              Explore Our Projects <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-cream border border-gold/40 hover:bg-gold/20 transition-colors">
              Contact Us
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ============================================================
// About V5 Prime Section with Logo Video
// ============================================================

function AboutV5Prime() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Play video automatically on mount (safari/iOS needs playsInline & muted)
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.log("Autoplay prevented:", e));
    }
  }, []);

  return (
    <section className="py-20 bg-white border-b border-border">
      <div className="mx-auto max-w-9xl px-8">
        <FadeIn className="text-center mb-12">
          <p className="text-[11px] tracking-[0.4em] uppercase text-gold-deep font-semibold">Who We Are</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl text-forest-deep">About <span className="italic text-gold-deep">V5 Prime</span></h2>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Video Section */}
          <FadeIn>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gold/20">
              <video
                ref={videoRef}
                src={logoVideo}
                className="w-full h-[600px] object-cover"
                loop
                muted
                playsInline
                autoPlay
              />
              
              {/* Bottom Gradient Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 pointer-events-none">
                <p className="text-cream font-display text-xl">V5 Prime — Vision to Victory</p>
                <p className="text-cream/60 text-sm">Building Legacy Through Land</p>
              </div>
            </div>
          </FadeIn>

          {/* Content Section */}
          <FadeIn delay={0.2}>
            <p className="text-forest/80 text-base leading-relaxed">
              <span className="font-bold text-forest-deep">V5 Prime Projects Pvt Ltd</span> is a premier real estate organization headquartered in Hyderabad, Telangana. We specialize in curating high-value open plots, premium residential layouts, commercial zones, and innovative agricultural ecosystems like Cloud Farming.
            </p>
            <p className="mt-4 text-forest/80 text-base leading-relaxed">
              Our name is built on <span className="font-bold text-gold-deep">5 Core Commitments</span>: <strong>Vision</strong> to identify future-ready locations, <strong>Value</strong> through transparent pricing, <strong>Verification</strong> of every title, <strong>Velocity</strong> in execution, and <strong>Victory</strong> for every investor.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {[
                { label: "Projects Delivered", value: "25+" },
                { label: "Acres Developed", value: "250+" },
                { label: "Happy Investors", value: "500+" },
                { label: "Years of Trust", value: "7+" },
              ].map((stat, idx) => (
                <div key={idx} className="bg-secondary/50 rounded-xl p-4 text-center border border-gold/10">
                  <div className="font-display text-2xl text-gold-deep">{stat.value}</div>
                  <div className="text-[9px] text-forest/50 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {["⚡ 100% Clear Titles", "🌿 HMDA/DTCP Approved", "🏆 Lifetime Advisory"].map((tag) => (
                <span key={tag} className="text-xs bg-gold/10 text-gold-deep px-3 py-1 rounded-full border border-gold/20">
                  {tag}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Company Culture
// ============================================================

function CompanyCulture() {
  const values = [
    { icon: ShieldCheck, t: "Absolute Transparency", d: "100% clear titles, zero hidden clauses, and open communication at every step." },
    { icon: Heart, t: "Client-Centric Growth", d: "We succeed only when our clients' investments flourish. Lifetime advisory is our promise." },
    { icon: Leaf, t: "Sustainable Innovation", d: "From real estate to Cloud Farming, we integrate eco-friendly practices that protect the future." },
    { icon: Award, t: "Excellence", d: "We strive for excellence in every project, from land acquisition to final handover." },
    { icon: Users, t: "Community First", d: "Building communities, not just properties. We create lasting value for generations." },
    { icon: Clock, t: "Timely Delivery", d: "We respect your time and deliver on our promises, every single time." },
  ];

  return (
    <section className="py-20 bg-secondary border-b border-border">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn className="text-center mb-16">
          <p className="text-[11px] tracking-[0.4em] uppercase text-gold-deep font-semibold">Our Values</p>
          <h2 className="font-display text-3xl sm:text-4xl text-forest-deep">Our Company Culture</h2>
          <p className="mt-4 text-forest/70 max-w-2xl mx-auto">
            Built on integrity, driven by innovation, and committed to transparency. Our culture is the foundation of every project we deliver.
          </p>
        </FadeIn>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((c, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div className="bg-white p-6 rounded-2xl border border-gold/20 shadow-sm text-center h-full hover:shadow-lg hover:-translate-y-1 transition-all">
                <div className="w-14 h-14 mx-auto bg-gold/10 rounded-full flex items-center justify-center mb-4 border border-gold/30">
                  <c.icon className="w-6 h-6 text-gold-deep" />
                </div>
                <h3 className="font-display text-lg text-forest-deep mb-2">{c.t}</h3>
                <p className="text-sm text-forest/70 leading-relaxed">{c.d}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Insights Section - UPDATED with proper page links
// ============================================================

function InsightsSection() {
  const insights = [
    { 
      icon: Newspaper, 
      t: "Company Updates", 
      d: "Latest milestones, new project launches, and corporate announcements from V5 Prime.",
      link: "/", 
      linkText: "Visit Blog" 
    },
    { 
      icon: Leaf, 
      t: "Agriculture", 
      d: "Field notes on natural farming, smart irrigation, and maximizing crop yields.",
      link: "/showcase",
      linkText: "Explore Cloud Farming"
    },
    { 
      icon: Shield, 
      t: "Food Security", 
      d: "Insights into sustainable food ecosystems and the importance of lab-verified pure produce.",
      link: "/organic-store",
      linkText: "Visit Organic Store"
    },
    { 
      icon: BookOpen, 
      t: "Investment Education", 
      d: "Guides on land acquisition, legal verification (DTCP/HMDA), and portfolio diversification.",
      link: "/contact",
      linkText: "Talk to Expert"
    },
    { 
      icon: TrendingUp, 
      t: "Industry Trends", 
      d: "Real estate analysis, highway corridor growth, and market appreciation forecasts.",
      link: "/showcase",
      linkText: "View Projects"
    },
    { 
      icon: Recycle, 
      t: "Sustainability", 
      d: "Eco-friendly practices, renewable energy integration, and sustainable agriculture.",
      link: "/showcase",
      linkText: "Learn More"
    },
  ];

  return (
    <section className="py-24 bg-secondary border-b border-border">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn className="text-center mb-16">
          <p className="text-[11px] tracking-[0.4em] uppercase text-gold-deep font-semibold">Knowledge Hub</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl text-forest-deep">Our Insights</h2>
          <p className="mt-4 text-forest/70 max-w-2xl mx-auto">Explore our research, market analysis, and thought leadership across real estate and sustainable agriculture.</p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {insights.map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <Link 
                to={item.link} 
                className="group block h-full bg-white p-6 rounded-2xl border border-border hover:border-gold/40 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-forest-deep/5 text-forest-deep flex items-center justify-center mb-4 group-hover:bg-gold/10 group-hover:text-gold-deep transition-colors">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg text-forest-deep mb-2">{item.t}</h3>
                <p className="text-sm text-forest/70 leading-relaxed mb-4">{item.d}</p>
                <div className="text-[10px] font-bold uppercase tracking-wider text-gold-deep flex items-center gap-2">
                  {item.linkText} <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FAQ Section
// ============================================================

function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const faqs = [
    { 
      q: "What does 'Vision to Victory' mean?", 
      a: "It represents our five core commitments: Vision, Value, Verification, Velocity, and Victory. We ensure every investment is strategically chosen, legally sound, and positioned for long-term success." 
    },
    { 
      q: "Are your projects DTCP/HMDA approved?", 
      a: "Yes. Every single plot and project we offer goes through rigorous legal scrutiny and holds 100% clear titles with all necessary strict layout approvals from DTCP/HMDA before hitting the market." 
    },
    { 
      q: "Who is V5 Prime?", 
      a: "We are a trusted Hyderabad-based real estate developer specializing in premium plotted land, commercial zones, and innovative agricultural real estate like Cloud Farming. Founded in 2018, we have developed over 250+ acres across Hyderabad's fastest-growing corridors." 
    },
    { 
      q: "What is the Cloud Farming project?", 
      a: "It is our flagship 250+ acre premium orchard ecosystem where investors can own productive agricultural land that is 100% managed by our execution partner, Sashi's Agro Foods. You earn passive income through crop yields." 
    },
    { 
      q: "Do you offer post-purchase support?", 
      a: "Absolutely. We believe in Lifetime Advisory. We stay with you long after the handover for resale assistance, plotting advice, and future opportunities. Our team is always available to guide you." 
    },
    { 
      q: "Can I visit the project site before buying?", 
      a: "We highly encourage it. We offer complimentary site visits with our advisory team so you can walk the land, understand the location's potential, and verify the developments firsthand." 
    },
    { 
      q: "How does the booking process work?", 
      a: "You can book a plot or Cloud Farming investment with just ₹10,000. Our team will guide you through the entire process - from site visit to registration. We handle all the paperwork and legal verification." 
    },
    { 
      q: "What are the payment options available?", 
      a: "We offer flexible payment plans including upfront payment, construction-linked payments, and EMI options through our banking partners. Our advisory team will help you choose the best plan." 
    },
  ];

  return (
    <section className="relative py-24 bg-white border-b border-border">
      <div className="mx-auto max-w-4xl px-6">
        <FadeIn className="text-center mb-16">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase font-semibold">Clarity First</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-forest-deep">
            Frequently Asked <span className="italic text-gold-deep">Questions.</span>
          </h2>
          <p className="mt-3 text-forest/60 text-sm max-w-2xl mx-auto">
            Everything you need to know about V5 Prime, our projects, and the investment process.
          </p>
        </FadeIn>
        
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
// Legal Section
// ============================================================

function LegalSection() {
  const [activePolicy, setActivePolicy] = useState<string | null>("privacy");

  const policies = [
    {
      id: "privacy",
      title: "Privacy Policy",
      icon: Shield,
      content: "V5 Prime Projects Pvt Ltd is committed to protecting your privacy. We collect personal information solely for the purpose of property transaction processing, advisory services, and enhancing your user experience. We do not sell, rent, or share your data with third parties without your explicit consent, except where required by law. All data is stored securely using industry-standard encryption.",
      details: [
        "Data collected: Name, Contact Information, Property Preferences",
        "Purpose: Transaction processing, Advisory services, Communication",
        "Data Security: Industry-standard encryption, Secure servers",
        "Your Rights: Access, Correction, Deletion of your data"
      ]
    },
    {
      id: "terms",
      title: "Terms & Conditions",
      icon: FileText,
      content: "By accessing and using V5 Prime services, you agree to comply with our terms. All property dimensions, prices, and availability are subject to change without prior notice. Project approvals (HMDA/DTCP) are maintained as per government regulations. Cloud Farming yield projections are based on agronomic models and historical data, but actual returns may vary depending on natural factors.",
      details: [
        "Property dimensions and prices subject to change",
        "Approvals maintained as per government regulations",
        "Yield projections based on agronomic models",
        "Booking amount terms as per individual agreement"
      ]
    },
    {
      id: "refund",
      title: "Refund & Cancellation",
      icon: Landmark,
      content: "Booking advance amounts are subject to a lock-in period as specified in the individual booking agreement. Cancellations made within the stipulated window may be eligible for a partial or full refund, minus administrative charges. Once the sale deed is registered, no cancellations or refunds are permitted. Specific terms for Cloud Farming buy-back options apply after the completion of the 5-year lock-in period.",
      details: [
        "Lock-in period as per individual agreement",
        "Partial refunds available within stipulated window",
        "No refunds after sale deed registration",
        "Cloud Farming buy-back after 5-year lock-in"
      ]
    },
    {
      id: "disclaimer",
      title: "Legal Disclaimer",
      icon: CheckCircle2,
      content: "The information provided on this website is for general informational purposes only. V5 Prime Projects Pvt Ltd makes no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the information contained on this website. Any reliance you place on such information is strictly at your own risk.",
      details: [
        "Information provided is for general purposes only",
        "No express or implied warranties",
        "Reliance is at your own risk",
        "Consult legal experts for specific advice"
      ]
    }
  ];

  const active = policies.find(p => p.id === activePolicy);

  return (
    <section className="py-20 bg-secondary text-center border-b border-border">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <p className="text-[11px] tracking-[0.4em] uppercase text-gold-deep font-semibold">Legal & Policies</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-forest-deep">Our <span className="italic text-gold-deep">Commitments.</span></h2>
        </FadeIn>
        
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8 mb-8">
          {policies.map(p => (
            <button 
              key={p.id}
              onClick={() => setActivePolicy(p.id)}
              className={`flex items-center gap-2 px-4 py-2 border rounded-full transition-all text-xs font-medium ${
                activePolicy === p.id 
                  ? "bg-forest-deep text-cream border-forest-deep" 
                  : "bg-white border-border hover:border-gold/40 hover:shadow-sm text-forest-deep"
              }`}
            >
              <p.icon className={`w-3.5 h-3.5 ${activePolicy === p.id ? "text-gold" : "text-gold-deep"}`} /> 
              {p.title}
            </button>
          ))}
        </div>

        {active && (
          <FadeIn className="text-left bg-white p-6 sm:p-8 rounded-2xl border border-border shadow-sm max-w-3xl mx-auto">
            <h4 className="font-display text-xl text-forest-deep mb-3">
              {active.title}
            </h4>
            <p className="text-sm text-forest/80 leading-relaxed mb-4">
              {active.content}
            </p>
            <div className="bg-secondary/50 rounded-xl p-4 border border-gold/10">
              <p className="text-[10px] text-forest/50 uppercase tracking-wider font-semibold mb-2">Key Highlights</p>
              <ul className="space-y-1">
                {active.details.map((detail, i) => (
                  <li key={i} className="text-xs text-forest/70 flex items-center gap-2">
                    <CheckCircle2 className="w-3 h-3 text-gold-deep" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        )}

        <p className="mt-8 text-xs text-forest/50">
          V5 Prime Projects Pvt Ltd adheres to strict data protection regulations. All land acquisitions and investments are subject to individual contract terms and conditions.
        </p>
      </div>
    </section>
  );
}

// ============================================================
// Contact Section (With Web3Forms)
// ============================================================

function ContactSection() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    
    // 1. Basic Validation
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const message = String(data.get("message") || "").trim();
    
    if (!name || name.length > 100) return toast.error("Please enter your name.");
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast.error("Please enter a valid email.");
    if (phone && phone.length > 20) return toast.error("Phone number seems too long.");
    if (message.length > 1000) return toast.error("Message must be under 1000 characters.");
    
    setSubmitting(true);

    // 2. Add Web3Forms Configuration
    data.append("access_key", "47eb6f40-fc17-4bb2-800b-98f03a4104ab"); 
    data.append("subject", "New Lead: V5 Prime About Page Enquiry"); 
    data.append("from_name", "V5 Prime Website");

    try {
      // 3. Send to Web3Forms
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data
      });
      
      const result = await res.json();
      
      if (result.success) {
        setSubmitted(true);
        toast.success("Thanks! Our team will reach out within 24 hours.");
        form.reset();
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch (error) {
      toast.error("Network error. Please check your connection.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="py-24 bg-white border-b border-border" id="contact">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Information */}
          <FadeIn>
            <p className="text-[11px] tracking-[0.4em] uppercase text-gold-deep font-semibold">Get In Touch</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl text-forest-deep">Connect With Us</h2>
            <p className="mt-6 text-forest/80 leading-relaxed mb-10">
              Our advisory team is ready to guide you through our premium layouts and Cloud Farming investments. Reach out today to secure your future.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0 border border-gold/30">
                  <MapPin className="w-5 h-5 text-gold-deep" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-forest-deep mb-1">Office Address</h4>
                  <p className="text-sm text-forest/70 leading-relaxed">
                    Flat No: G-3, Plot No: 17 & 18, Vishnu Avenue,<br/>
                    Kritika Layout, Jaihind Enclave, Madhapur,<br/>
                    Hyderabad - 500081, Telangana, India
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0 border border-gold/30">
                  <Phone className="w-5 h-5 text-gold-deep" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-forest-deep mb-1">Phone</h4>
                  <p className="text-sm text-forest/70 leading-relaxed">+91 9989890810</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0 border border-gold/30">
                  <Mail className="w-5 h-5 text-gold-deep" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-forest-deep mb-1">Email</h4>
                  <p className="text-sm text-forest/70 leading-relaxed">info@v5prime.com</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-[#25D366]/10 flex items-center justify-center shrink-0 border border-[#25D366]/30">
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-forest-deep mb-1">WhatsApp</h4>
                  <a href="https://wa.me/919989890810" className="text-sm text-forest/70 hover:text-[#25D366] transition-colors underline underline-offset-4">Chat with our Advisors</a>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder */}
            <div className="mt-10 w-full h-64 bg-secondary rounded-2xl border border-border overflow-hidden relative">
              <iframe 
                title="V5 Prime Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.331585642457!2d78.38883621537021!3d17.443831888044736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9158f201b205%3A0x11bbe7be7792411b!2sMadhapur%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin" 
                className="absolute inset-0 w-full h-full border-0 grayscale opacity-80 mix-blend-multiply" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeIn>

          {/* Contact Form */}
          <FadeIn delay={0.2}>
            <div className="bg-forest-deep rounded-[2.5rem] p-8 sm:p-12 shadow-2xl border border-gold/20 text-cream">
              <h3 className="font-display text-3xl text-gold mb-2">Send a Message</h3>
              <p className="text-sm text-cream/70 mb-8">Fill out the form below and we will get back to you shortly.</p>
              
              {submitted && (
                <div className="mb-6 flex items-center gap-3 rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm text-cream">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  <span className="font-medium">Your request has been successfully submitted.</span>
                </div>
              )}

              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-cream/60 mb-1.5">Full Name *</label>
                  <input name="name" type="text" placeholder="John Doe" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors text-white" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-cream/60 mb-1.5">Phone Number</label>
                    <input name="phone" type="tel" placeholder="+91 XXXXX XXXXX" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors text-white" />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-cream/60 mb-1.5">Email Address *</label>
                    <input name="email" type="email" placeholder="john@example.com" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors text-white" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-cream/60 mb-1.5">Interest Area</label>
                  <select name="interest" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors text-white appearance-none">
                    <option value="Cloud Farming (3 Acres)" className="text-black">Cloud Farming (3 Acres)</option>
                    <option value="Residential Plots" className="text-black">Residential Plots</option>
                    <option value="Commercial Zones" className="text-black">Commercial Zones</option>
                    <option value="Super Napier Grass" className="text-black">Super Napier Grass</option>
                    <option value="Organic Store Investment" className="text-black">Organic Store Investment</option>
                    <option value="General Inquiry" className="text-black">General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-cream/60 mb-1.5">Message</label>
                  <textarea name="message" rows={4} placeholder="How can we help you?" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors text-white resize-none" />
                </div>
                <button disabled={submitting} type="submit" className="w-full bg-gradient-to-r from-gold to-yellow-400 text-forest-deep font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-70">
                  {submitting ? "Sending..." : "Send Message"} <Send className="w-4 h-4" />
                </button>
                <p className="text-[9px] text-cream/30 text-center">We'll respond within 24 hours. No spam.</p>
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Main Page Component
// ============================================================

function AboutPageInner() {
  return (
    <main data-theme="brochure" className="min-h-screen overflow-x-hidden">
      <SiteNav transparent />
      <Hero />
      <AboutV5Prime />
      <CompanyCulture />
      <InsightsSection />
      <FaqSection />
      <ContactSection />
      <LegalSection />
      <SiteFooter />
      <ScrollTopButton />
    </main>
  );
}

export default function AboutPage() {
  return <AboutPageInner />;
}