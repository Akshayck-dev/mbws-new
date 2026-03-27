import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveRight, Play } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split Text Animation - Refined with Expo easing
      const words = textRef.current.children;
      gsap.from(words, {
        y: 120,
        opacity: 0,
        rotateX: -45,
        stagger: 0.08,
        duration: 1.5,
        ease: "expo.out",
        delay: 0.2,
      });

      // Subtle Fade-in for subtext and buttons
      gsap.from(".hero-sub", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.8,
      });

      // Multi-Layer Parallax for Cards
      cardsRef.current.forEach((card, i) => {
        // Floating Physics
        gsap.to(card, {
          y: "-=30",
          duration: 3 + i,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Scroll Parallax with Depth (Scale + Blur)
        const depth = (i + 1) * 0.15;
        gsap.to(card, {
          y: (i + 1) * -180,
          rotate: (i % 2 === 0 ? 8 : -8),
          scale: 1 + depth,
          opacity: 1 - depth * 0.5,
          filter: `blur(${Math.max(0, (i - 1) * 2)}px)`, // Blur distant elements
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      });

      // Mouse Parallax for Hero Background Environment
      const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 60;
        const yPos = (clientY / window.innerHeight - 0.5) * 60;

        gsap.to(".hero-bg-glow", {
          x: xPos,
          y: yPos,
          duration: 2,
          ease: "power3.out",
        });
        
        // Tilt the whole container slightly for depth
        gsap.to(".hero-content", {
          rotateX: yPos * -0.05,
          rotateY: xPos * 0.05,
          duration: 1.5,
          ease: "power2.out",
        });
      };
      
      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-[110vh] flex items-center justify-center pt-24 overflow-hidden bg-black hero perspective-2000">
      {/* Background Environment */}
      <div className="hero-bg-glow absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-40">
        <div className="w-[1000px] h-[1000px] bg-primary-600/10 rounded-full blur-[180px] animate-pulse-slow" />
      </div>

      <div className="container mx-auto px-6 relative z-10 hero-content transform-gpu">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass border-white/10 bg-white/[0.03] mb-10 hero-sub shadow-inner">
            <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse shadow-[0_0_10px_#818cf8]" />
            <span className="text-[10px] sm:text-[11px] font-black tracking-[0.2em] uppercase text-primary-300">New: AI Engine v4.2 Early Access</span>
          </div>

          <h1 ref={textRef} className="text-6xl md:text-9xl font-black tracking-tight leading-[1.2] mb-12 perspective-1000">
            {"Create AI Videos That Convert".split(" ").map((word, i) => (
              <span key={i} className="inline-block mr-6 py-4 text-gradient hover:scale-110 transition-transform cursor-default">{word}</span>
            ))}
          </h1>

          <p className="hero-sub max-w-4xl mx-auto text-lg md:text-3xl text-gray-500 mb-16 leading-relaxed font-medium">
            Personalize your outreach at scale with hyper-realistic AI that feels human. <br className="hidden md:block" />
            Join 2,000+ top performers scaling their connection to the world.
          </p>

          <div className="hero-sub flex flex-col sm:flex-row items-center justify-center gap-8">
            <button className="magnetic group relative px-12 py-6 bg-white text-black font-black rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 flex items-center gap-4 shadow-[0_20px_40px_-10px_rgba(255,255,255,0.2)]">
              <span className="relative z-10 text-lg">Start Free Trial</span>
              <MoveRight className="w-6 h-6 group-hover:translate-x-2 transition-transform relative z-10" />
              <div className="absolute inset-0 bg-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </button>
            
            <button className="flex items-center gap-4 text-white font-bold text-lg hover:text-primary-300 transition-all group py-4 px-6 link-underline">
              <div className="w-14 h-14 rounded-full glass flex items-center justify-center group-hover:bg-white/10 group-hover:scale-110 transition-all duration-500 border-white/5 shadow-2xl">
                <Play className="w-6 h-6 fill-white ml-1" />
              </div>
              <span>Watch the Engine Reveal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Depth Parallax Cards */}
      <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
        {[
          { icon: "🎥", label: "AI Rendering", pos: "top-[10%] right-[5%]", color: "from-blue-500/20", delay: 0 },
          { icon: "⚡", label: "Fast Export", pos: "bottom-[20%] left-[5%]", color: "from-purple-500/20", delay: 1 },
          { icon: "🚀", label: "Dynamic Scale", pos: "top-[50%] left-[2%]", color: "from-cyan-500/20", delay: 2 },
          { icon: "✨", label: "Hyper Face", pos: "bottom-[10%] right-[5%]", color: "from-orange-500/20", delay: 3 },
          { icon: "📈", label: "240% Growth", pos: "top-[70%] right-[15%]", color: "from-emerald-500/20", delay: 4 },
        ].map((item, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className={`absolute ${item.pos} glass p-6 rounded-[2.5rem] border-white/10 flex items-center gap-5 shadow-2xl backdrop-blur-3xl`}
          >
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${item.color} to-transparent flex items-center justify-center text-3xl shadow-inner`}>
              {item.icon}
            </div>
            <div className="pr-4">
              <p className="text-sm font-black text-white mb-0.5">{item.label}</p>
              <p className="text-[9px] text-gray-500 uppercase font-black tracking-widest opacity-60">Status: Optimized</p>
            </div>
          </div>
        ))}
      </div>
      
      {/* Interactive Bottom Fade */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-black via-black/80 to-transparent z-30 pointer-events-none" />
    </section>
  );
}
