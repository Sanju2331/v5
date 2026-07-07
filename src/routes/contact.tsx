import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { SiteNav } from "@/components/site/SiteNav";
import { Phone, Mail, MapPin, Send, Linkedin, Award, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact V5 Prime — Meet Our Team & Book a Site Visit" },
      {
        name: "description",
        content:
          "Get in touch with V5 Prime. Meet our leadership team and request a site visit or investment consultation for our DTCP/RERA approved plots and CBG plant projects.",
      },
      { property: "og:title", content: "Contact V5 Prime — Meet Our Team" },
      {
        property: "og:description",
        content: "Talk to the V5 Prime team. Book a site visit or investment consultation today.",
      },
    ],
  }),
  component: ContactPage,
});

const team = [
  {
    name: "Venkat Reddy",
    role: "Founder & Managing Director",
    bio: "8+ years pioneering plotted-land development across Hyderabad's growth corridors. Leads the Vision to Victory strategy.",
    excellence: ["Strategic Vision", "Land Acquisition", "Investor Relations"],
  },
  {
    name: "Ravi Kumar",
    role: "Head of Operations",
    bio: "Oversees layout development, on-ground execution and delivery across every V5 Prime project.",
    excellence: ["Project Delivery", "Site Development", "Team Leadership"],
  },
  {
    name: "Adv. Priya Sharma",
    role: "Head of Legal & Compliance",
    bio: "Ensures every plot ships with clear titles, DTCP/RERA approvals and airtight documentation.",
    excellence: ["Title Verification", "RERA Compliance", "Due Diligence"],
  },
  {
    name: "Anil Verma",
    role: "Head of Sales & Advisory",
    bio: "Guides families and investors through curated plots — from first site visit to final registration.",
    excellence: ["Client Advisory", "Market Research", "After-Sales Care"],
  },
];

function ContactPage() {
  return (
    <main data-theme="brochure" className="min-h-screen bg-background">
      <SiteNav transparent />
      <ContactHero />
      <TeamSection />
      <ContactFormSection />
      <QuickInfo />
    </main>
  );
}

function ContactHero() {
  return (
    <section className="relative min-h-[52vh] flex items-center overflow-hidden bg-forest-deep text-cream">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 30% 40%, oklch(0.28 0.05 150 / 0.8) 0%, oklch(0.09 0.015 260) 70%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 pt-36 pb-20 w-full">
        <p className="text-[11px] tracking-[0.4em] text-gold uppercase">Contact V5 Prime</p>
        <h1 className="mt-4 font-display text-5xl sm:text-6xl leading-[1.05] tracking-tight max-w-3xl">
          Talk to the team behind <span className="italic text-gold">every winning plot.</span>
        </h1>
        <p className="mt-6 max-w-xl text-cream/75 text-[15px] leading-relaxed">
          Meet the people who make Vision to Victory real — and share your requirement to book a
          site visit, get a call back, or request an investment consultation.
        </p>
      </div>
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

function TeamSection() {
  return (
    <section className="relative py-24 bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase">Our Team</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            Excellence, <span className="italic text-gold-deep">personified.</span>
          </h2>
          <p className="mt-5 max-w-2xl mx-auto text-muted-foreground leading-relaxed text-[15px]">
            A close-knit team of specialists in land, law, delivery and advisory — working together
            to make every V5 Prime purchase a long-term win.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m) => (
            <article
              key={m.name}
              className="group rounded-2xl border border-gold/20 bg-cream/40 p-8 hover:border-gold/50 transition-colors"
            >
              <div
                className="w-16 h-16 rounded-full grid place-items-center text-forest-deep font-display text-2xl"
                style={{ background: "var(--gradient-gold)" }}
              >
                {m.name
                  .split(" ")
                  .filter((s) => !s.endsWith("."))
                  .map((s) => s[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <h3 className="mt-6 font-display text-xl leading-tight">{m.name}</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold-deep">{m.role}</p>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{m.bio}</p>
              <div className="mt-5 pt-5 border-t border-gold/15 space-y-2">
                {m.excellence.map((e) => (
                  <div key={e} className="flex items-center gap-2 text-xs text-foreground/80">
                    <Award className="w-3.5 h-3.5 text-gold-deep shrink-0" />
                    <span>{e}</span>
                  </div>
                ))}
              </div>
              <a
                href="#"
                className="mt-6 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-gold-deep transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                Connect on LinkedIn
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactFormSection() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || name.length > 100) {
      toast.error("Please enter your name (max 100 characters).");
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (phone && phone.length > 20) {
      toast.error("Phone number seems too long.");
      return;
    }
    if (message.length > 1000) {
      toast.error("Message must be under 1000 characters.");
      return;
    }

    setSubmitting(true);
    // Placeholder submit — swap for real endpoint later.
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      toast.success("Thanks! Our team will reach out within 24 hours.");
      form.reset();
    }, 700);
  }

  return (
    <section id="visit" className="relative py-24 bg-secondary text-foreground scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
        <div>
          <p className="text-[11px] tracking-[0.4em] text-gold-deep uppercase">Book a Site Visit</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl leading-tight">
            Request a <span className="italic text-gold-deep">visit or callback.</span>
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed text-[15px]">
            Share a few details and our advisory team will get back to you within 24 hours to
            arrange a guided site visit or a private consultation.
          </p>

          <div className="mt-10 space-y-5">
            {[
              { icon: Phone, label: "Call us", value: "+91 90000 00000" },
              { icon: Mail, label: "Email", value: "hello@v5prime.com" },
              { icon: MapPin, label: "Office", value: "Financial District, Hyderabad, TS 500032" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4">
                <span
                  className="w-10 h-10 rounded-lg grid place-items-center text-forest-deep shrink-0"
                  style={{ background: "var(--gradient-gold)" }}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">{label}</div>
                  <div className="font-display text-base">{value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-gold/20 bg-card p-8 sm:p-10"
          style={{ boxShadow: "var(--shadow-elegant)" }}
        >
          {submitted && (
            <div className="mb-6 flex items-center gap-3 rounded-lg border border-gold/30 bg-cream/50 px-4 py-3 text-sm">
              <CheckCircle2 className="w-4 h-4 text-gold-deep" />
              Your request is in. We'll be in touch shortly.
            </div>
          )}
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Full Name *" name="name" required maxLength={100} placeholder="Your name" />
            <Field label="Email *" name="email" type="email" required maxLength={255} placeholder="you@example.com" />
            <Field label="Phone" name="phone" type="tel" maxLength={20} placeholder="+91 ..." />
            <div>
              <label className="text-[11px] tracking-[0.25em] uppercase text-muted-foreground">Interest</label>
              <select
                name="interest"
                defaultValue="Site Visit"
                className="mt-2 w-full rounded-lg border border-gold/20 bg-background px-4 py-3 text-sm outline-none focus:border-gold-deep"
              >
                <option>Site Visit</option>
                <option>Cloud Farming Investment</option>
                <option>CBG Plant Enquiry</option>
                <option>Plot Purchase</option>
                <option>Partnership</option>
                <option>Other</option>
              </select>
            </div>
            <Field label="Preferred Visit Date" name="visitDate" type="date" />
            <div>
              <label className="text-[11px] tracking-[0.25em] uppercase text-muted-foreground">Budget Range</label>
              <select
                name="budget"
                defaultValue=""
                className="mt-2 w-full rounded-lg border border-gold/20 bg-background px-4 py-3 text-sm outline-none focus:border-gold-deep"
              >
                <option value="">Select range</option>
                <option>Under ₹10 L</option>
                <option>₹10 L – ₹25 L</option>
                <option>₹25 L – ₹50 L</option>
                <option>₹50 L – ₹1 Cr</option>
                <option>₹1 Cr+</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label className="text-[11px] tracking-[0.25em] uppercase text-muted-foreground">Message</label>
            <textarea
              name="message"
              rows={4}
              maxLength={1000}
              placeholder="Tell us what you're looking for…"
              className="mt-2 w-full rounded-lg border border-gold/20 bg-background px-4 py-3 text-sm outline-none focus:border-gold-deep resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium text-forest-deep disabled:opacity-60"
            style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
          >
            {submitting ? "Sending…" : "Submit Request"}
            <Send className="w-4 h-4" />
          </button>
          <p className="mt-4 text-xs text-muted-foreground">
            By submitting, you agree to be contacted by V5 Prime regarding your enquiry.
          </p>
        </form>
      </div>
    </section>
  );
}

function Field({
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
    <div>
      <label className="text-[11px] tracking-[0.25em] uppercase text-muted-foreground">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        maxLength={maxLength}
        className="mt-2 w-full rounded-lg border border-gold/20 bg-background px-4 py-3 text-sm outline-none focus:border-gold-deep"
      />
    </div>
  );
}

function QuickInfo() {
  return (
    <section className="relative bg-forest-deep text-cream py-16">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <p className="text-[11px] tracking-[0.4em] text-gold uppercase">Vision to Victory</p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl">
          Every enquiry is answered <span className="italic text-gold">within 24 hours.</span>
        </h2>
        <p className="mt-4 text-cream/70 max-w-xl mx-auto text-sm">
          Our advisory team is available Monday to Saturday, 10 AM – 7 PM IST.
        </p>
      </div>
    </section>
  );
}