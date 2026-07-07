import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logoAsset from "@/assets/v5-prime-logo.jpeg.asset.json";

const links = [
  { to: "/", label: "Home" },
  { to: "/orchards", label: "CBG Plant" },
  { to: "/showcase", label: "Projects" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav({ transparent: _transparent = false }: { transparent?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute top-0 inset-x-0 z-50 text-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-20 sm:h-24 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logoAsset.url}
            alt="V5 Prime logo"
            className="h-11 w-11 rounded-sm object-cover border border-gold/60"
          />
          <span className="leading-tight">
            <span className="block font-display text-lg sm:text-xl tracking-[0.28em] text-cream">V5 PRIME</span>
            <span className="block text-[9px] tracking-[0.32em] text-gold/80 uppercase">Vision to Victory</span>
          </span>
        </Link>

        {/* Center links */}
        <nav className="hidden lg:flex items-center gap-8 text-[13px] tracking-wide">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              activeProps={{ className: "text-gold" }}
              inactiveProps={{ className: "text-cream/90 hover:text-gold" }}
              activeOptions={{ exact: true }}
              className="relative py-1 transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <Link
          to="/"
          hash="contact"
          className="hidden sm:inline-flex items-center rounded-full px-5 sm:px-6 py-2.5 text-[13px] font-medium text-forest-deep hover:brightness-110 transition"
          style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
        >
          Book a Site Visit
        </Link>

        <button
          type="button"
          aria-label="Menu"
          className="lg:hidden p-2 text-cream rounded-md border border-gold/40 bg-black/30"
          onClick={(e) => {
            e.stopPropagation();
            setOpen((v) => !v);
          }}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden mx-4 rounded-2xl bg-forest-deep/95 backdrop-blur border border-gold/25 px-6 py-4 flex flex-col gap-2 text-cream">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              onClick={() => setOpen(false)}
              className="py-2 text-sm border-b border-gold/10 last:border-0"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}