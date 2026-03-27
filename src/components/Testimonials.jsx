import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Alex Rivera", role: "Growth Lead @ TechFlow", text: "The conversion rates we've seen since switching to AI-generated videos are absolutely astronomical. A complete game changer." },
  { name: "Sarah Chen", role: "CEO @ Visionary", text: "Finally, an AI video tool that doesn't look like an AI video tool. The quality is indistinguishable from real human footage." },
  { name: "Marcus Thorne", role: "Digital Marketer", text: "Scaling my outreach from 10 to 1000 personalized videos per day was seamless. The ROI was immediate." },
  { name: "Elena Kovic", role: "Founder @ ScaleUp", text: "The split-testing capabilities combined with AI voice cloning is the moat our marketing team needed this year." },
  { name: "Jordan Smith", role: "Product Designer", text: "Exceptional UI/UX. It’s rare to find a tool this powerful that is also this intuitive to use." },
  { name: "David Lee", role: "Sales Director", text: "Our response rates tripled. These videos create a level of trust that static emails simply cannot match." },
];

export default function Testimonials() {
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const timeline1 = useRef(null);
  const timeline2 = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Row 1 Marquee (Left)
      timeline1.current = gsap.to(row1Ref.current, {
        xPercent: -50,
        repeat: -1,
        duration: 40,
        ease: "linear",
      });

      // Row 2 Marquee (Right)
      gsap.set(row2Ref.current, { xPercent: -50 });
      timeline2.current = gsap.to(row2Ref.current, {
        xPercent: 0,
        repeat: -1,
        duration: 45,
        ease: "linear",
      });
    });

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = (tl) => {
    gsap.to(tl.current, { timeScale: 0.15, duration: 0.8, ease: "power2.out" });
  };

  const handleMouseLeave = (tl) => {
    gsap.to(tl.current, { timeScale: 1, duration: 1.2, ease: "power2.inOut" });
  };

  return (
    <section id="testimonials" className="py-32 bg-black overflow-hidden relative">
      {/* Edge Gradients - Portal Effect */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-20 pointer-events-none" />
      
      <div className="container mx-auto px-6 mb-24 text-center relative z-10">
        <div className="text-secondary-500 font-black uppercase tracking-[0.4em] text-[10px] mb-8">Proof / Performance</div>
        <h2 className="text-5xl md:text-8xl font-black mb-8 text-gradient">The Human Verdict</h2>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg md:text-xl font-medium leading-relaxed">
          Over 2,000 teams use PotionClone to bridge the gap between AI automation and human trust.
        </p>
      </div>

      <div className="flex flex-col gap-12 marquee-mask">
        {/* Row 1 */}
        <div 
          className="flex whitespace-nowrap gap-10 cursor-none"
          onMouseEnter={() => handleMouseEnter(timeline1)}
          onMouseLeave={() => handleMouseLeave(timeline1)}
        >
          <div ref={row1Ref} className="flex gap-10">
            {[...testimonials, ...testimonials].map((t, i) => (
              <TestimonialCard key={i} testimonial={t} index={i} />
            ))}
          </div>
        </div>

        {/* Row 2 */}
        <div 
          className="flex whitespace-nowrap gap-10 cursor-none"
          onMouseEnter={() => handleMouseEnter(timeline2)}
          onMouseLeave={() => handleMouseLeave(timeline2)}
        >
          <div ref={row2Ref} className="flex gap-10">
            {[...testimonials, ...testimonials].map((t, i) => (
              <TestimonialCard key={i} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </div>
      
      {/* Background Decorative Accent */}
      <div className="absolute bottom-[-10%] left-[20%] w-[30%] h-[30%] bg-secondary-500/5 rounded-full blur-[140px] pointer-events-none" />
    </section>
  );
}

function TestimonialCard({ testimonial, index }) {
  const cardRef = useRef(null);

  useEffect(() => {
    // Subtle Floating Physics for each card
    gsap.to(cardRef.current, {
      y: (index % 2 === 0 ? -15 : 15),
      duration: 3 + (index % 3),
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, [index]);

  return (
    <div 
      ref={cardRef}
      className="w-[450px] sm:w-[550px] glass p-12 rounded-[3rem] border-white/5 flex flex-col gap-8 group hover:bg-white/[0.04] transition-all duration-700 shadow-2xl relative"
    >
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-primary-600 text-primary-600 group-hover:scale-110 transition-transform duration-500" style={{ transitionDelay: `${i * 100}ms` }} />
          ))}
        </div>
        <div className="w-12 h-12 rounded-full glass flex items-center justify-center opacity-40 group-hover:opacity-100 group-hover:bg-primary-500/10 transition-all duration-700">
          <Quote className="w-6 h-6 text-white group-hover:text-primary-400 transition-colors" />
        </div>
      </div>
      
      <p className="text-gray-400 text-lg md:text-xl font-medium leading-relaxed italic group-hover:text-gray-200 transition-colors duration-700">
        "{testimonial.text}"
      </p>
      
      <div className="flex items-center gap-5 mt-auto border-t border-white/5 pt-8">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-gray-900 to-gray-800 border-white/5 flex items-center justify-center font-black text-xl text-white shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-all duration-700">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <h4 className="font-black text-xl text-white group-hover:text-primary-400 transition-colors duration-500">{testimonial.name}</h4>
          <p className="text-[10px] text-gray-500 font-black tracking-[0.2em] uppercase">{testimonial.role}</p>
        </div>
      </div>
      
      {/* Highlight Corner */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary-500/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
    </div>
  );
}
