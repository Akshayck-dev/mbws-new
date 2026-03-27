import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Zap, Sparkles, Cpu, Globe, Users } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  { title: "Enterprise Security", desc: "Military-grade encryption for all your AI video assets and data.", icon: Shield },
  { title: "Instant Rendering", desc: "Our GPU-accelerated engine renders 4K videos in seconds, not minutes.", icon: Zap },
  { title: "Hyper-Personalization", desc: "Unique voices, faces, and backgrounds for every single recipient.", icon: Sparkles },
  { title: "AI Voice Synthesis", desc: "Ultra-realistic voice cloning that mimics every nuance of human speech.", icon: Cpu },
  { title: "Global Scale", desc: "Distribute your videos globally with one click across 50+ languages.", icon: Globe },
  { title: "Team Collaboration", desc: "Seamless workflows for teams to build, edit, and share AI content.", icon: Users },
];

export default function Features() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title Animation with Expo easing
      gsap.from(".features-header", {
        opacity: 0,
        y: 60,
        filter: "blur(10px)",
        duration: 1.5,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".features-header",
          start: "top 85%",
        },
      });

      // Cards Animation with organic stagger
      gsap.from(cardsRef.current, {
        opacity: 0,
        y: 80,
        scale: 0.9,
        stagger: 0.1,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e, index) => {
    const card = cardsRef.current[index];
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    
    // Smooth 3D tilt
    const xPercent = (x / width - 0.5) * 15;
    const yPercent = (y / height - 0.5) * -15;

    gsap.to(card, {
      rotateX: yPercent,
      rotateY: xPercent,
      y: -10,
      scale: 1.02,
      boxShadow: "0 25px 50px -12px rgba(99, 102, 241, 0.2)",
      duration: 0.5,
      ease: "power2.out",
    });

    // Magnetic Inner Glow Follower
    const glow = card.querySelector(".inner-glow");
    gsap.to(glow, {
      opacity: 1,
      x: x - width / 2,
      y: y - height / 2,
      scale: 1.5,
      duration: 0.5,
      ease: "power3.out"
    });
  };

  const handleMouseLeave = (index) => {
    const card = cardsRef.current[index];
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      y: 0,
      scale: 1,
      boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      duration: 1,
      ease: "elastic.out(1, 0.5)",
    });
    
    const glow = card.querySelector(".inner-glow");
    gsap.to(glow, {
      opacity: 0,
      duration: 0.8,
    });
  };

  return (
    <section id="features" ref={sectionRef} className="py-32 relative overflow-hidden bg-black">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24 features-header transform-gpu">
          <div className="text-primary-500 font-black uppercase tracking-[0.3em] text-[10px] mb-6">Cutting Edge / Modules</div>
          <h2 className="text-5xl md:text-7xl font-black mb-8 text-gradient">The Engine of Change</h2>
          <p className="max-w-2xl mx-auto text-gray-500 text-lg md:text-xl font-medium leading-relaxed">
            We’ve rebuilt the AI video stack from the ground up for speed, quality, and human-like precision. 
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, i) => (
            <div
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              onMouseMove={(e) => handleMouseMove(e, i)}
              onMouseLeave={() => handleMouseLeave(i)}
              className="glass p-10 rounded-[2.5rem] border-white/5 relative overflow-hidden group perspective-2000 transform-gpu cursor-none active:scale-95 magnetic h-full shadow-2xl"
            >
              {/* Animated Inner Glow */}
              <div className="inner-glow absolute inset-0 bg-primary-500/10 rounded-full blur-[100px] opacity-0 pointer-events-none transition-opacity duration-700" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-[1.25rem] bg-white/[0.03] flex items-center justify-center mb-8 border border-white/5 group-hover:bg-primary-500/10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 shadow-inner">
                  <feature.icon className="w-8 h-8 text-primary-400 group-hover:text-primary-300" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:translate-x-2 transition-transform duration-500">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed font-medium group-hover:text-gray-400 transition-colors duration-500">{feature.desc}</p>
                
                <div className="mt-8 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary-400">Documentation</span>
                  <div className="h-px flex-grow bg-primary-500/20" />
                </div>
              </div>

              {/* Decorative Corner Element */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary-500/5 rounded-full blur-2xl group-hover:bg-primary-500/10 transition-colors" />
            </div>
          ))}
        </div>
      </div>
      
      {/* Background Decorative Element */}
      <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-primary-600/5 rounded-full blur-[160px] pointer-events-none z-0" />
    </section>
  );
}
