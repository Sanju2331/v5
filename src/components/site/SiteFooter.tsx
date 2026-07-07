import { Link } from "@tanstack/react-router";
import { Globe, MapPin, Phone } from "lucide-react";

export function SiteFooter() {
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
            5 Commitments. 1 Promise. Your trust, our responsibility — DTCP / RERA approved plots across Hyderabad, Telangana.
          </p>
        </div>
        <div>
          <p className="text-xs tracking-[0.3em] text-gold mb-4">EXPLORE</p>
          <ul className="space-y-2 text-sm text-cream/90">
            <li><Link to="/" className="hover:text-gold">Home</Link></li>
            <li><Link to="/about" className="hover:text-gold">About</Link></li>
            <li><Link to="/orchards" className="hover:text-gold">Orchards &amp; CBG</Link></li>
            <li><Link to="/showcase" className="hover:text-gold">Projects &amp; Gallery</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-[0.3em] text-gold mb-4">CONTACT</p>
          <ul className="space-y-3 text-sm text-cream/90">
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-gold" /> +91 9XXXXXXXX</li>
            <li className="flex items-center gap-2"><Globe className="w-4 h-4 text-gold" /> www.v5prime.com</li>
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
      <div className="pb-5 text-center text-[10px] tracking-[0.3em] text-cream/60">
        POWERED BY <span className="text-gold/90">SANJAY &amp; YUGENDHAR</span>
      </div>
    </footer>
  );
}