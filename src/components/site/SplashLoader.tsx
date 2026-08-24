import { useEffect, useState, useRef } from "react";

/**
 * Enhanced full-screen intro splash mirroring the cinematic motion, 
 * volumetric light sweep, and forceful zoom transitions of the source video.
 */
export function SplashLoader() {
  const [mounted, setMounted] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [progress, setProgress] = useState(0);
  
  // Start tiny to mimic the video's sudden initial burst out of darkness
  const [logoScale, setLogoScale] = useState(0.2); 
  const [textVisible, setTextVisible] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Generate and animate ambient cosmic dust particles
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    
    const particles: { x: number; y: number; size: number; speed: number; opacity: number; drift: number }[] = [];
    for (let i = 0; i < 90; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.5 + 1,
        speed: Math.random() * 0.6 + 0.2,
        opacity: Math.random() * 0.7 + 0.3,
        drift: Math.random() * 0.4 - 0.2,
      });
    }
    
    let frameId: number;
    const animate = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        p.y -= p.speed;
        p.x += p.drift;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        gradient.addColorStop(0, `rgba(212, 175, 55, ${p.opacity})`);
        gradient.addColorStop(0.5, `rgba(218, 165, 32, ${p.opacity * 0.4})`);
        gradient.addColorStop(1, `rgba(212, 175, 55, 0)`);
        ctx.fillStyle = gradient;
        ctx.fill();
      });
      
      frameId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  // Animation sequence to synchronize movement timings
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    document.body.style.overflow = "hidden";
    
    const timeouts: NodeJS.Timeout[] = [];
    let progressInterval: NodeJS.Timeout;
    
    // 0.1s - Quick, impactful explosion scale to full size
    timeouts.push(setTimeout(() => {
      setLogoScale(1.0);
    }, 100));

    // 0.7s - Settle into a slow, powerful camera push-in
    timeouts.push(setTimeout(() => {
      setLogoScale(1.08);
    }, 700));
    
    // 1.0s - Text elements and loader fade in. Start loading progress HERE.
    timeouts.push(setTimeout(() => {
      setTextVisible(true);
      
      // We have exactly 2000ms (from 1000ms to 3000ms) to reach 100%.
      const duration = 1800; // Finish slightly before the exit animation
      const intervalRate = 30; // Update every 30ms for smooth 60fps feel
      const steps = duration / intervalRate;
      const increment = 100 / steps;

      progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev + increment >= 100) {
            clearInterval(progressInterval);
            return 100;
          }
          return prev + increment;
        });
      }, intervalRate);
    }, 1000));
    
    // 3.0s - Cinematic Camera Shift: Explode forward through the screen
    timeouts.push(setTimeout(() => {
      setLeaving(true);
    }, 3000));
    
    // 3.8s - Clean up DOM
    timeouts.push(setTimeout(() => {
      setMounted(false);
      document.body.style.overflow = "";
    }, 3800));
    
    return () => {
      timeouts.forEach(t => clearTimeout(t));
      if (progressInterval) clearInterval(progressInterval);
      document.body.style.overflow = "";
    };
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Volumetric Rays & Shimmer CSS keyframes */}
      <style>{`
        @keyframes sweep-rays {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes subtle-shimmer {
          0%, 100% { filter: drop-shadow(0px 0px 30px rgba(212, 175, 55, 0.5)) brightness(1); }
          50% { filter: drop-shadow(0px 0px 55px rgba(255, 230, 120, 0.8)) brightness(1.15); }
        }
        .animate-sweep-rays {
          animation: sweep-rays 25s linear infinite;
        }
        .animate-shimmer {
          animation: subtle-shimmer 4s ease-in-out infinite;
        }
      `}</style>

      <div
        aria-hidden
        className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden transition-all ease-in-out ${
          leaving ? "opacity-0 scale-[2.2] duration-[700ms]" : "opacity-100 scale-100 duration-[2500ms]"
        }`}
        style={{
          background: "radial-gradient(ellipse at center, #06200D 0%, #020904 60%, #000000 100%)",
        }}
      >
        {/* Particle Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10" />

        {/* Volumetric Light Blast (Simulates the sweeping rays behind the logo) */}
        <div 
          className="absolute top-1/2 left-1/2 w-[180vw] h-[180vw] opacity-25 mix-blend-screen pointer-events-none animate-sweep-rays"
          style={{
            background: "conic-gradient(from 0deg, transparent 0deg, rgba(212,175,55,0.25) 15deg, transparent 35deg, rgba(212,175,55,0.3) 65deg, transparent 95deg, rgba(255,245,210,0.4) 120deg, transparent 150deg, rgba(212,175,55,0.2) 210deg, transparent 250deg, rgba(255,230,120,0.35) 290deg, transparent 330deg, rgba(212,175,55,0.25) 350deg, transparent 360deg)",
            maskImage: "radial-gradient(circle at center, white 5%, transparent 55%)",
            WebkitMaskImage: "radial-gradient(circle at center, white 5%, transparent 55%)"
          }}
        />

        {/* Dynamic Center Backdrop Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-yellow-600/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />

        {/* Layout Wrapper */}
        <div className="relative z-20 flex flex-col items-center">
          
          {/* Main Logo Container with strict scale physics */}
          <div
            className="relative p-12 transition-transform ease-out"
            style={{
              transform: `scale(${logoScale})`,
              transitionDuration: logoScale === 1.0 ? "400ms" : "2500ms", // Fast burst, slow push
            }}
          >
            {/* Ambient Dash Rings matching the rotational elements */}
            <svg className="absolute inset-4 w-[calc(100%-32px)] h-[calc(100%-32px)] animate-[spin_12s_linear_infinite]">
              <circle cx="50%" cy="50%" r="47%" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5" strokeDasharray="6 18" opacity="0.6" />
              <defs>
                <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D4AF37" />
                  <stop offset="50%" stopColor="#FFF5D1" />
                  <stop offset="100%" stopColor="#D4AF37" />
                </linearGradient>
              </defs>
            </svg>
            <svg className="absolute inset-0 w-full h-full animate-[spin_18s_linear_infinite_reverse]">
              <circle cx="50%" cy="50%" r="48%" fill="none" stroke="url(#goldGradient)" strokeWidth="1" strokeDasharray="3 24" opacity="0.3" />
            </svg>

            {/* The Asset Image with Shimmer/Glow physics applied */}
            <img
              src="/logo.png"
              alt="V5 Prime"
              className="relative z-10 w-64 h-64 md:w-[28rem] md:h-[28rem] lg:w-[32rem] lg:h-[32rem] object-contain animate-shimmer"
            />
          </div>

          {/* Subtitle & Tracking Accent Line */}
          <div className="flex flex-col items-center overflow-hidden">
            <p
              className="mt-6 text-[13px] md:text-[15px] tracking-[0.7em] uppercase font-bold transition-all duration-1000 ease-out"
              style={{
                color: "#E5C158",
                opacity: textVisible ? 1 : 0,
                transform: textVisible ? "translateY(0)" : "translateY(25px)",
                textShadow: "0 4px 15px rgba(212, 175, 55, 0.3)",
              }}
            >
              V5 Prime Projects Pvt ltd
            </p>
            
            <div
              className="mt-4 h-[1px] rounded-full transition-all duration-[1200ms] ease-in-out"
              style={{
                width: textVisible ? "220px" : "0px",
                background: "linear-gradient(90deg, transparent, #D4AF37, transparent)",
              }}
            />
          </div>

          {/* Precision Loading Status Indicator */}
          <div 
            className="mt-10 flex items-center gap-4 transition-all duration-1000 ease-out"
            style={{ 
              opacity: textVisible ? 0.85 : 0,
              transform: textVisible ? "translateY(0)" : "translateY(15px)"
            }}
          >
            <div className="h-[3px] w-40 overflow-hidden rounded-full bg-neutral-900/80 border border-yellow-950/30">
              <div
                className="h-full relative transition-all duration-75 ease-linear"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #96761E, #FBE289, #D4AF37)",
                  boxShadow: "0 0 10px rgba(212, 175, 55, 0.8)",
                }}
              />
            </div>
            <span className="text-[11px] font-mono tracking-widest text-yellow-500/90 w-8 text-right">
              {Math.floor(progress)}%
            </span>
          </div>

        </div>
      </div>
    </>
  );
}