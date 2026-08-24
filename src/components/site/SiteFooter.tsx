import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function SiteFooter() {
  const [devOpen, setDevOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  function openNow() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDevOpen(true);
  }
  function scheduleClose(delay = 1200) {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setDevOpen(false), delay);
  }

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(e.target as Node)) setDevOpen(false);
    }
    if (devOpen) document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [devOpen]);

  return (
    <footer id="contact" className="bg-forest-deep text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="font-display text-3xl text-gold">V5 PRIME</div>
          <div className="text-[10px] tracking-[0.4em] text-cream/85 mt-1">
            PROJECTS PVT LTD · VISION TO VICTORY
          </div>
          <p className="mt-6 font-display italic text-lg text-cream/90 max-w-md">
            "Plots today. Prosperity tomorrow. Victory forever."
          </p>
          <p className="mt-6 text-sm text-cream/70 max-w-md">
            5 Commitments. 1 Promise. Your trust, our responsibility — Premium approved plots across Hyderabad, Telangana.
          </p>
        </div>
        <div>
          <p className="text-xs tracking-[0.3em] text-gold mb-4">EXPLORE</p>
          <ul className="space-y-2 text-sm text-cream/90">
            <li><Link to="/" className="hover:text-gold">Home</Link></li>
            <li><Link to="/orchards" className="hover:text-gold">Orchards &amp; CBG</Link></li>
            <li><Link to="/showcase" className="hover:text-gold">Projects &amp; Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-[0.3em] text-gold mb-4">CONTACT</p>
          <ul className="space-y-3 text-sm text-cream/90">
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-gold" /> +91 9989890810</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-gold" /> info@v5prime.com</li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-gold mt-0.5" />
              <span>Hyderabad | Telangana</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gold/15 py-5 text-center text-[11px] tracking-[0.4em] text-gold/90">
        © {new Date().getFullYear()} V5 PRIME PROJECTS PVT LTD · ALL RIGHTS RESERVED
      </div>
      <div className="pb-4 text-center text-[10px] tracking-[0.3em] text-cream/60 flex items-center justify-center gap-4 flex-wrap px-4">
        <Link to="/contact" className="hover:text-gold">PRIVACY POLICY</Link>
        <span className="text-gold/30">·</span>
        <Link to="/contact" className="hover:text-gold">TERMS &amp; CONDITIONS</Link>
        <span className="text-gold/30">·</span>
        <Link to="/contact" className="hover:text-gold">REFUND POLICY</Link>
      </div>
      <div className="pb-5 text-center text-[10px] tracking-[0.3em] text-cream/60">
        <div
          ref={wrapRef}
          className="relative inline-block"
          onMouseEnter={openNow}
          onMouseLeave={() => scheduleClose()}
        >
          <button
            type="button"
            onClick={() => (devOpen ? setDevOpen(false) : openNow())}
            className="cursor-pointer tracking-[0.3em] text-cream/60 hover:text-cream transition-colors"
          >
            WEB DEVELOPERS <span className="text-gold/90">↗</span>
          </button>
          <div
            role="tooltip"
            onMouseEnter={openNow}
            onMouseLeave={() => scheduleClose()}
            className={`absolute left-1/2 bottom-full mb-3 -translate-x-1/2 whitespace-nowrap rounded-xl border border-gold/30 bg-forest-deep/95 backdrop-blur px-5 py-4 text-left shadow-2xl transition-all duration-200 ${
              devOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-1 pointer-events-none"
            }`}
          >
            <a
              href="https://srikonda-sanjay-portfolio.ai.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[11px] tracking-[0.25em] text-cream hover:text-gold transition-colors"
            >
              SANJAY <span className="text-gold/80">· FRONTEND DEV</span>
            </a>
            <a
              href="https://srikonda-sanjay-portfolio.ai.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-[11px] tracking-[0.25em] text-cream hover:text-gold transition-colors"
            >
              YUGENDHAR <span className="text-gold/80">· BACKEND DEV</span>
            </a>
            <span
              aria-hidden
              className="absolute left-1/2 top-full -translate-x-1/2 -mt-px w-2 h-2 rotate-45 bg-forest-deep border-r border-b border-gold/30"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}