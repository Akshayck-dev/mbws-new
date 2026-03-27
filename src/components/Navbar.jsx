import { useState, useEffect } from "react";
import { MoveRight } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ease-expo ${scrolled ? 'py-5' : 'py-10'}`}>
      <div className="container mx-auto px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 group cursor-pointer transition-transform duration-500 hover:scale-105">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-600 to-secondary-500 rounded-xl rotate-45 group-hover:rotate-90 transition-transform duration-700 shadow-[0_0_20px_rgba(99,102,241,0.3)]" />
            <div className="absolute inset-0 flex items-center justify-center text-white font-black text-xl">P</div>
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">PotionClone</span>
        </div>
        
        {/* Desktop Nav Links */}
        <div className={`hidden lg:flex items-center gap-10 px-10 py-4 rounded-full transition-all duration-700 ${scrolled ? 'glass bg-black/40 border-white/5 shadow-2xl backdrop-blur-3xl' : ''}`}>
          {["Features", "Testimonials", "Pricing"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 hover:text-white transition-all link-underline py-1"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex items-center gap-6">
          <a href="#" className="hidden sm:block text-xs font-black uppercase tracking-[0.2em] text-gray-500 hover:text-white transition-colors link-underline">
            Login
          </a>
          <button className="magnetic group relative px-10 py-4 bg-white text-black font-black rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 flex items-center gap-3 shadow-[0_20px_40px_-10px_rgba(255,255,255,0.2)]">
            <span className="relative z-10 text-xs uppercase tracking-widest">Get Started</span>
            <MoveRight className="w-5 h-5 group-hover:translate-x-2 transition-transform relative z-10 text-primary-600" />
            <div className="absolute inset-0 bg-primary-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>
        </div>
      </div>
      
      {/* Bottom Border Glow on Scroll */}
      <div className={`absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent transition-opacity duration-700 ${scrolled ? 'opacity-100' : 'opacity-0'}`} />
    </nav>
  );
}
