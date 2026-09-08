import { Link, useLocation } from "@tanstack/react-router";
import { useState, useEffect, type FormEvent } from "react";
import { Menu, X, Send, CircleCheck, Store, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// Local Asset Imports
import shashiLogo from "@/assets/shashi.png";
const defaultLogoSrc = "/logo1.png";

const navigationItems = [
  { name: "Home", href: "/", isNew: false },
  { name: "Cloud Farming", href: "/showcase", isNew: false },
  { name: "CBG Plant", href: "/orchards", isNew: false },
  { name: "Organic Store", href: "/organic-store", isNew: true },
  { name: "About Us", href: "/contact", isNew: false },
];

const POPUP_DELAY = 4000;

export function SiteNav({ 
  transparent = false,
  brandSize = "default"
}: { 
  transparent?: boolean;
  brandSize?: "default" | "small" | "compact";
}) {
  const [open, setOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  const isCloudFarming =
    location.pathname === "/showcase" ||
    location.pathname.startsWith("/showcase/") ||
    location.pathname === "/cloud-farming" ||
    location.pathname.startsWith("/cloud-farming/");

  const activeLogo = isCloudFarming ? shashiLogo : defaultLogoSrc;

  // ⏱️ Auto popup: Runs ONLY on hard refresh/initial load, NOT on internal route changes
  useEffect(() => {
    const alreadyPoppedInSession = sessionStorage.getItem("v5_nav_popped");

    if (!alreadyPoppedInSession) {
      const timer = window.setTimeout(() => {
        setContactOpen(true);
        sessionStorage.setItem("v5_nav_popped", "true");
      }, POPUP_DELAY);

      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const handleSplashDone = () => {
      window.setTimeout(() => {
        setContactOpen(true);
      }, POPUP_DELAY);
    };

    window.addEventListener("splash-loader-completed", handleSplashDone);
    return () => window.removeEventListener("splash-loader-completed", handleSplashDone);
  }, []);

  useEffect(() => {
    const handleBeforeUnload = () => {
      sessionStorage.removeItem("v5_nav_popped");
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);

  useEffect(() => {
    if (!transparent) return;
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent]);

  useEffect(() => {
    const handler = () => setContactOpen(true);
    window.addEventListener("open-contact-modal", handler);
    return () => window.removeEventListener("open-contact-modal", handler);
  }, []);

  const isTransparent = transparent && !scrolled && !open;

  // Brand size classes - Balanced approach
  const getBrandSizeClasses = () => {
    if (brandSize === "compact") {
      return {
        mainText: "text-[10px] sm:text-base tracking-[0.12em] sm:tracking-[0.2em]",
        subText: "text-[5px] sm:text-[7px] tracking-[0.15em] sm:tracking-[0.25em]",
        container: "gap-0 sm:gap-0.5",
        wrapper: "scale-80 sm:scale-90 origin-left",
        logoGap: "gap-1.5 sm:gap-4 lg:gap-6"
      };
    }
    if (brandSize === "small") {
      return {
        mainText: "text-[11px] sm:text-lg tracking-[0.18em] sm:tracking-[0.24em]",
        subText: "text-[5.5px] sm:text-[8px] tracking-[0.2em] sm:tracking-[0.28em]",
        container: "gap-0 sm:gap-0.5",
        wrapper: "scale-85 sm:scale-95 origin-left",
        logoGap: "gap-2 sm:gap-4 lg:gap-6"
      };
    }
    return {
      mainText: "text-sm sm:text-xl tracking-[0.22em] sm:tracking-[0.28em]",
      subText: "text-[6.5px] sm:text-[9px] tracking-[0.26em] sm:tracking-[0.32em]",
      container: "gap-0.5 sm:gap-1",
      wrapper: "",
      logoGap: "gap-2 sm:gap-3.5"
    };
  };

  const brandClasses = getBrandSizeClasses();

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          isTransparent ? "py-4 sm:py-6" : "py-2.5 sm:py-3.5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6">
          <div
            className={`relative flex items-center justify-between gap-1.5 sm:gap-4 rounded-full transition-all duration-500 min-h-[52px] sm:min-h-[64px] ${
              isTransparent
                ? "bg-transparent border border-transparent px-2 py-1"
                : "bg-forest-deep/90 backdrop-blur-lg border border-gold/20 shadow-2xl px-3 sm:px-6 py-1.5 sm:py-2"
            }`}
          >
            {/* Brand Section: Home = [Logo][Text], Cloud Farming = [Text][Logo] (Shashi to the right) */}
            <Link
              to="/"
              className={`flex items-center shrink-0 z-10 overflow-visible transition-all duration-500 ${
                isCloudFarming
                  ? `flex-row-reverse ${brandClasses.logoGap}`
                  : `flex-row gap-1.5 sm:gap-3.5`
              } ${brandClasses.wrapper}`}
            >
              {/* Logo Container */}
              <div
                className={`relative shrink-0 flex items-center justify-center overflow-visible transition-all duration-500 ${
                  isCloudFarming
                    ? isTransparent
                      ? "h-[160px] w-[160px] sm:h-[190px] sm:w-[190px] lg:h-[210px] lg:w-[210px] -my-12 sm:-my-16 lg:-my-[72px]"
                      : "h-[110px] w-[110px] sm:h-[140px] sm:w-[140px] lg:h-[155px] lg:w-[155px] -my-7 sm:-my-10 lg:-my-11"
                    : isTransparent
                      ? "h-[100px] w-[100px] sm:h-[120px] sm:w-[120px] lg:h-[160px] lg:w-[160px] -my-7 sm:-my-9 lg:-my-12"
                      : "h-12 w-12 sm:h-14 sm:w-14 lg:h-20 lg:w-20 -top-1 sm:-top-1.5 lg:-top-1 -my-2 sm:-my-2.5 lg:-my-4"
                }`}
              >
                <img
                  key={activeLogo}
                  src={activeLogo}
                  alt="V5 Prime logo"
                  className={`w-full h-full object-contain transition-all duration-500 ${
                    isCloudFarming
                      ? isTransparent
                        ? "scale-[1.05] sm:scale-[1.1]"
                        : "scale-[1.25] sm:scale-[1.3] drop-shadow-md"
                      : isTransparent
                        ? "scale-100"
                        : "scale-110 drop-shadow-md"
                  }`}
                />
              </div>

              {/* V5 PRIME Brand Text */}
              <span
                className={`leading-none flex flex-col transition-all duration-500 z-10 ${
                  isTransparent ? "text-cream" : "text-gold"
                } ${brandClasses.container}`}
              >
                <span className={`block font-display drop-shadow-sm ${brandClasses.mainText}`}>
                  V5 PRIME
                </span>
                <span className={`block opacity-70 uppercase mt-0 drop-shadow-sm ${brandClasses.subText}`}>
                  Vision to Victory
                </span>
              </span>
            </Link>

            {/* Center Navigation - Hidden on mobile */}
            <nav className="hidden lg:flex flex-1 justify-center px-4 z-10">
              <ul className="flex items-center gap-5 xl:gap-8">
                {navigationItems.map((item, index) => {
                  const isStore = item.name === "Organic Store";
                  return (
                    <li
                      key={index}
                      className="relative flex cursor-pointer flex-col items-center overflow-visible"
                    >
                      <Link
                        to={item.href}
                        className={`relative flex items-center gap-2 group transition-all ${
                          isStore && !isTransparent
                            ? "bg-gold/10 px-4 py-2 rounded-full hover:bg-gold/20"
                            : "px-2 py-2"
                        }`}
                      >
                        {isStore && (
                          <Store
                            className={`w-4 h-4 transition-colors ${
                              isTransparent
                                ? "text-cream group-hover:text-gold"
                                : "text-gold"
                            }`}
                          />
                        )}
                        <TextRoll
                          center
                          className={`text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                            isTransparent
                              ? "text-cream hover:text-gold"
                              : "text-cream/90 hover:text-gold"
                          }`}
                        >
                          {item.name}
                        </TextRoll>
                        {item.isNew && (
                          <span className="absolute -top-2.5 -right-5 text-[7px] bg-gold text-forest-deep font-bold px-1.5 py-0.5 rounded-full animate-pulse">
                            NEW
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* CTA & Mobile Toggle */}
            <div className="flex items-center justify-end gap-1.5 sm:gap-4 shrink-0 z-10">
              {/* Book Us CTA - Shows "Book" on mobile, "Book Us" on desktop */}
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="inline-flex items-center rounded-full px-2.5 py-1.5 text-[10px] sm:px-6 sm:py-2.5 sm:text-xs font-bold text-forest-deep uppercase tracking-wider transition-transform hover:scale-105 active:scale-95 shrink-0"
                style={{
                  background: "var(--gradient-gold)",
                  boxShadow: "var(--shadow-gold)",
                }}
              >
                <span className="sm:hidden">Book</span>
                <span className="hidden sm:inline">Book Us</span>
              </button>

              <button
                type="button"
                aria-label="Menu"
                className={`lg:hidden p-1.5 sm:p-2.5 rounded-full border backdrop-blur-sm transition-colors ${
                  isTransparent
                    ? "border-white/20 bg-black/20 text-cream"
                    : "border-gold/40 bg-black/30 text-gold"
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((v) => !v);
                }}
              >
                {open ? (
                  <X className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                ) : (
                  <Menu className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {open && (
          <div className="lg:hidden mx-3 mt-2 sm:mt-3 rounded-2xl sm:rounded-3xl bg-forest-deep/95 backdrop-blur-xl border border-gold/25 px-4 sm:px-6 py-4 sm:py-6 flex flex-col gap-1 sm:gap-2 text-cream shadow-2xl">
            {navigationItems.map((l) => (
              <Link
                key={l.name}
                to={l.href}
                onClick={() => setOpen(false)}
                className="py-2.5 sm:py-3.5 text-base sm:text-lg font-display border-b border-gold/10 last:border-0 flex items-center justify-between hover:text-gold transition-colors"
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  {l.name === "Organic Store" && (
                    <Store className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
                  )}
                  <span>{l.name}</span>
                </div>
                {l.isNew && (
                  <span className="text-[8px] sm:text-[9px] bg-gold text-forest-deep font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full animate-pulse">
                    NEW
                  </span>
                )}
              </Link>
            ))}

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setContactOpen(true);
              }}
              className="mt-2 sm:mt-4 w-full inline-flex items-center justify-center rounded-full px-4 sm:px-5 py-3 sm:py-4 text-xs sm:text-sm font-bold text-forest-deep uppercase tracking-widest hover:scale-[1.02] transition-transform"
              style={{
                background: "var(--gradient-gold)",
                boxShadow: "var(--shadow-gold)",
              }}
            >
              Book Us
            </button>
          </div>
        )}
      </header>

      {/* Floating WhatsApp Action Button - Fixed at bottom-right corner of page */}
      <a
        href="https://wa.me/919989890810?text=I'm%20interested"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] text-white px-4 py-3 shadow-2xl hover:bg-[#20bd5a] hover:scale-105 active:scale-95 transition-all group"
      >
        <MessageCircle className="w-6 h-6 fill-white" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-xs">
          Chat with us
        </span>
      </a>

      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </>
  );
}

/* ============================================================
   TEXT ROLL ANIMATION COMPONENT
   ============================================================ */

const STAGGER = 0.025;

const TextRoll: React.FC<{
  children: string;
  className?: string;
  center?: boolean;
}> = ({ children, className, center = false }) => {
  return (
    <motion.div
      initial="initial"
      whileHover="hovered"
      className={cn("relative flex overflow-hidden", className)}
    >
      <div className="flex">
        {children.split("").map((l, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (children.length - 1) / 2)
            : STAGGER * i;

          return (
            <motion.span
              variants={{
                initial: { y: 0 },
                hovered: { y: "-100%" },
              }}
              transition={{ ease: "easeInOut", delay }}
              className="inline-block whitespace-pre leading-normal"
              key={i}
            >
              {l}
            </motion.span>
          );
        })}
      </div>
      <div className="absolute inset-0 flex">
        {children.split("").map((l, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (children.length - 1) / 2)
            : STAGGER * i;

          return (
            <motion.span
              variants={{
                initial: { y: "100%" },
                hovered: { y: 0 },
              }}
              transition={{ ease: "easeInOut", delay }}
              className="inline-block whitespace-pre leading-normal"
              key={i}
            >
              {l}
            </motion.span>
          );
        })}
      </div>
    </motion.div>
  );
};

/* ============================================================
   CONTACT MODAL
   ============================================================ */

function ContactModal({ onClose }: { onClose: () => void }) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);

    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || name.length > 100) return toast.error("Please enter your name.");
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return toast.error("Please enter a valid email.");
    if (phone && phone.length > 20)
      return toast.error("Phone number seems too long.");
    if (message.length > 1000)
      return toast.error("Message must be under 1000 characters.");

    setSubmitting(true);

    data.append("access_key", "47eb6f40-fc17-4bb2-800b-98f03a4104ab");
    data.append("subject", "New Lead: V5 Prime Booking Enquiry");
    data.append("from_name", "V5 Prime Website");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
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
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Contact V5 Prime"
    >
      <div
        className="absolute inset-0 bg-forest-deep/80 backdrop-blur-md"
        onClick={onClose}
      />

      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border border-gold/25 bg-background p-6 sm:p-8 text-foreground shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 grid place-items-center w-9 h-9 rounded-full border border-gold/25 text-foreground/70 hover:text-gold-deep hover:border-gold-deep transition-colors bg-secondary/50"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-[10px] tracking-[0.35em] uppercase text-gold-deep font-semibold">
          Get in Touch
        </p>
        <h2 className="mt-2 font-display text-2xl sm:text-3xl leading-tight text-forest-deep">
          Contact <span className="italic text-gold-deep">V5 Prime.</span>
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Share a few details and our advisory team will respond within 24 hours.
        </p>

        {submitted && (
          <div className="mt-5 flex items-center gap-3 rounded-xl border border-gold/30 bg-gold/5 px-4 py-3 text-xs text-forest-deep">
            <CircleCheck className="w-5 h-5 text-gold-deep shrink-0" />
            <span className="font-medium">
              Your request has been successfully submitted.
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
          <ModalField
            label="Full Name *"
            name="name"
            required
            maxLength={100}
            placeholder="Your name"
          />
          <ModalField
            label="Email *"
            name="email"
            type="email"
            required
            maxLength={255}
            placeholder="you@example.com"
          />
          <ModalField
            label="Phone"
            name="phone"
            type="tel"
            maxLength={20}
            placeholder="+91 ..."
          />

          <div className="flex flex-col gap-2">
            <label className="text-[10px] tracking-[0.25em] uppercase font-semibold text-muted-foreground">
              Interested In
            </label>
            <select
              name="interest"
              defaultValue="Site Visit"
              className="w-full rounded-xl border border-gold/20 bg-secondary/50 px-4 py-3 text-sm outline-none focus:border-gold-deep focus:ring-1 focus:ring-gold/30 transition-all text-forest-deep"
            >
              <option value="Site Visit">Site Visit</option>
              <option value="Cloud Farming Investment">Cloud Farming</option>
              <option value="CBG Plant Enquiry">CBG Plant</option>
              <option value="Plot Purchase">Plot Purchase</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] tracking-[0.25em] uppercase font-semibold text-muted-foreground">
              Message
            </label>
            <textarea
              name="message"
              rows={3}
              maxLength={1000}
              placeholder="Tell us what you're looking for…"
              className="w-full rounded-xl border border-gold/20 bg-secondary/50 px-4 py-3 text-sm outline-none focus:border-gold-deep resize-none focus:ring-1 focus:ring-gold/30 transition-all text-forest-deep placeholder:text-muted-foreground/50"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-bold text-forest-deep disabled:opacity-60 transition-transform hover:scale-[1.02] active:scale-[0.98] mt-2 shadow-[var(--shadow-gold)]"
            style={{ background: "var(--gradient-gold)" }}
          >
            {submitting ? "Sending…" : "Submit Request"}
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

function ModalField({
  label,
  name,
  type = "text",
  required,
  placeholder,
  maxLength,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  maxLength?: number;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[10px] tracking-[0.25em] uppercase font-semibold text-muted-foreground">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        maxLength={maxLength}
        className="w-full rounded-xl border border-gold/20 bg-secondary/50 px-4 py-3 text-sm outline-none focus:border-gold-deep focus:ring-1 focus:ring-gold/30 transition-all text-forest-deep placeholder:text-muted-foreground/50"
      />
    </div>
  );
}