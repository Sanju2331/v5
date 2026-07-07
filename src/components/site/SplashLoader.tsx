import { useEffect, useState } from "react";

/**
 * Full-screen intro splash showing the V5 logo. Renders once per session
 * (persists across route navigations via sessionStorage), fades out after
 * a short delay. Client-only — safely a no-op during SSR.
 */
export function SplashLoader() {
  const [mounted, setMounted] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    document.body.style.overflow = "hidden";
    const leave = window.setTimeout(() => setLeaving(true), 1800);
    const done = window.setTimeout(() => {
      setMounted(false);
      document.body.style.overflow = "";
    }, 2500);
    return () => {
      window.clearTimeout(leave);
      window.clearTimeout(done);
      document.body.style.overflow = "";
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-700 ${
        leaving ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(ellipse at center, oklch(0.14 0.03 82) 0%, #050505 70%)",
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.82 0.15 85) 1px, transparent 1px), linear-gradient(90deg, oklch(0.82 0.15 85) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="relative flex flex-col items-center">
        <div
          className="relative rounded-full p-8 animate-[v5pulse_1.6s_ease-in-out_infinite]"
          style={{
            background:
              "radial-gradient(circle, oklch(0.82 0.15 85 / 0.25), transparent 70%)",
            boxShadow:
              "0 0 60px 10px oklch(0.82 0.15 85 / 0.35), inset 0 0 40px oklch(0.82 0.15 85 / 0.2)",
          }}
        >
          <img
            src="/logo.png"
            alt="V5 Prime"
            className="w-40 h-40 object-contain drop-shadow-[0_0_25px_rgba(212,175,55,0.65)]"
          />
        </div>
        <p
          className="mt-8 text-[10px] tracking-[0.6em] uppercase"
          style={{ color: "oklch(0.82 0.15 85)" }}
        >
          Vision to Victory
        </p>
        <div className="mt-6 h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full animate-[v5bar_1.6s_ease-in-out_infinite]"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(0.82 0.15 85), transparent)",
            }}
          />
        </div>
      </div>
    </div>
  );
}