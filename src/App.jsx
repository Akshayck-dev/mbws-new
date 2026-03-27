import { useEffect, useRef } from "react";
import gsap from "gsap";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";

export default function App() {
  const cursorRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const glow = glowRef.current;
    
    // Smooth trailing effect for cursor and glow
    const moveCursor = (e) => {
      const { clientX, clientY } = e;
      
      // Main Cursor (Faster)
      gsap.to(cursor, {
        x: clientX - 6,
        y: clientY - 6,
        duration: 0.2,
        ease: "power2.out",
      });

      // Soft Glow (Slower trailing)
      gsap.to(glow, {
        x: clientX,
        y: clientY,
        duration: 0.8,
        ease: "power3.out",
      });
    };

    const handleMouseEnter = () => {
      cursor.classList.add("active");
      gsap.to(glow, { scale: 1.5, opacity: 0.8, duration: 0.5 });
    };

    const handleMouseLeave = () => {
      cursor.classList.remove("active");
      gsap.to(glow, { scale: 1, opacity: 1, duration: 0.5 });
    };

    window.addEventListener("mousemove", moveCursor);
    
    // Delegate magnetic events
    const setupMagnetic = () => {
      const magneticElements = document.querySelectorAll(".magnetic");
      magneticElements.forEach((el) => {
        el.addEventListener("mouseenter", handleMouseEnter);
        el.addEventListener("mouseleave", handleMouseLeave);
      });
    };

    setupMagnetic();
    
    // Re-setup on potential dynamic changes
    const observer = new MutationObserver(setupMagnetic);
    observer.observe(document.body, { childList: true, subtree: true });

    // Global Scroll Progress
    gsap.to("#scroll-progress", {
      width: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1, // Smoother scrub
      },
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-primary-500/30 font-sans">
      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-[2px] bg-primary-500/10 z-[200]">
        <div id="scroll-progress" className="h-full bg-primary-600 w-0 shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
      </div>

      {/* Noise Overlay */}
      <div className="noise-overlay" />
      
      {/* Custom Cursor Elements */}
      <div ref={cursorRef} className="cursor-follower" />
      <div ref={glowRef} className="cursor-glow" />
      
      {/* Dynamic Background Environment */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-primary-600/10 rounded-full blur-[160px] animate-pulse-slow" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-secondary-500/5 rounded-full blur-[160px] animate-pulse-slow" style={{ animationDelay: '3s' }} />
        
        {/* Additional Layer for Depth */}
        <div className="absolute top-[40%] left-[30%] w-[30%] h-[30%] bg-primary-400/5 rounded-full blur-[140px] animate-float" />
      </div>

      <div className="relative z-10 transition-opacity duration-1000 animate-in fade-in fill-mode-both">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <Testimonials />
          <Pricing />
        </main>
        
        <footer className="py-24 border-t border-white/5 text-center px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-8 scale-150">
              <div className="w-6 h-6 bg-gradient-to-tr from-primary-500 to-secondary-500 rounded-md" />
              <span className="text-lg font-bold tracking-tight text-white">PotionClone</span>
            </div>
            <p className="text-gray-500 text-sm mb-8 leading-relaxed">
              Precision engineered for high-performance teams. <br />
              Building the future of interactive AI communication.
            </p>
            <div className="flex items-center justify-center gap-8 mb-12">
              {['Twitter', 'LinkedIn', 'YouTube', 'GitHub'].map(link => (
                <a key={link} href="#" className="text-xs font-semibold text-gray-400 hover:text-white transition-colors link-underline">
                  {link}
                </a>
              ))}
            </div>
            <div className="text-[10px] text-gray-700 uppercase tracking-[0.2em] font-black">
              © 2026 PotionClone Labs / All Rights Reserved
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
