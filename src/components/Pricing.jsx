import { Check, Zap, Sparkles, Rocket, MoveRight } from "lucide-react";

const plans = [
  { name: "Starter", price: "49", target: "Individuals", features: ["120 Personalizations / mo", "720p HD Exports", "Basic AI Voice Tones", "Cloud Storage (10GB)"], icon: Zap, color: "from-blue-500/10" },
  { name: "Professional", price: "129", target: "Growth Teams", features: ["Unlimited Personalizations", "4K Ultra HD Exports", "Ultra-Realistic Cloning", "Custom Backgrounds", "Priority Support"], icon: Sparkles, color: "from-primary-500/20", popular: true },
  { name: "Enterprise", price: "499", target: "Scale Leaders", features: ["Custom API Integration", "Dedicated Success Manager", "White-label Portal", "SLA & SSO", "Custom Model Training"], icon: Rocket, color: "from-emerald-500/10" },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 bg-black relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-radial-gradient from-primary-600/5 to-transparent blur-[160px] pointer-events-none z-0" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <div className="text-primary-500 font-black uppercase tracking-[0.4em] text-[10px] mb-8">Investment / Valuation</div>
          <h2 className="text-5xl md:text-8xl font-black mb-8 text-gradient">Scale Your Vision</h2>
          <p className="max-w-xl mx-auto text-gray-400 text-lg md:text-xl font-medium leading-relaxed">
            Plans built for every stage of growth. <br className="hidden md:block" />
            No hidden fees. No compromises. Just results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-stretch">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative group glass rounded-[3rem] p-12 border transition-all duration-700 flex flex-col transform-gpu ${
                plan.popular 
                ? "border-primary-500/40 bg-primary-500/[0.03] scale-100 md:scale-110 z-20 shadow-[0_50px_100px_-20px_rgba(99,102,241,0.2)]" 
                : "border-white/5 scale-100 z-10 hover:border-white/20"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-8 right-8 px-6 py-2 bg-primary-600 text-white text-[9px] font-black uppercase tracking-[0.2em] rounded-full shadow-[0_0_20px_rgba(99,102,241,0.5)]">
                  Most Preferred
                </div>
              )}

              <div className={`w-18 h-18 rounded-[1.5rem] bg-gradient-to-tr ${plan.color} to-transparent flex items-center justify-center mb-10 border border-white/5 shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-all duration-700`}>
                <plan.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-3xl font-black mb-2 tracking-tight">{plan.name}</h3>
              <p className="text-gray-500 text-sm font-semibold mb-10 uppercase tracking-widest">{plan.target}</p>
              
              <div className="flex items-baseline gap-2 mb-12">
                <span className="text-4xl font-black text-gray-500">$</span>
                <span className="text-8xl font-black tracking-tighter text-white">{plan.price}</span>
                <span className="text-gray-500 font-bold">/mo</span>
              </div>

              <div className="space-y-5 mb-14 flex-grow">
                {plan.features.map((f, j) => (
                  <div key={j} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-white/[0.03] border border-white/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary-400 font-bold" />
                    </div>
                    <span className="text-gray-500 text-sm md:text-base font-medium transition-colors group-hover:text-gray-300">{f}</span>
                  </div>
                ))}
              </div>

              <button className={`magnetic group relative w-full py-6 rounded-[1.75rem] font-black text-lg transition-all duration-500 shadow-2xl overflow-hidden active:scale-95 ${
                plan.popular 
                ? "bg-white text-black shadow-[0_30px_60px_-15px_rgba(255,255,255,0.3)]" 
                : "bg-white/[0.02] text-white border border-white/10 hover:bg-white/[0.05]"
              }`}>
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {plan.popular ? "Scale Instantly" : "Select " + plan.name}
                  <MoveRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${plan.popular ? "text-primary-600" : "text-gray-500"}`} />
                </span>
                {plan.popular && <div className="absolute inset-0 bg-primary-50/10 opacity-0 group-hover:opacity-100 transition-opacity" />}
              </button>
              
              {/* Refined Glowing Effect */}
              <div className={`absolute -bottom-32 -right-32 w-64 h-64 rounded-full blur-[100px] pointer-events-none transition-all duration-1000 ${plan.popular ? "bg-primary-500/20 opacity-40 group-hover:opacity-100 group-hover:scale-125" : "bg-primary-500/5 opacity-0 group-hover:opacity-20"}`} />
            </div>
          ))}
        </div>
        
        {/* Comparison Link */}
        <div className="mt-20 text-center">
          <a href="#" className="text-sm font-bold text-gray-500 hover:text-white transition-all link-underline inline-flex items-center gap-2">
            Need a custom solution for your enterprise? <span className="text-primary-400">Talk to Sales</span>
          </a>
        </div>
      </div>
    </section>
  );
}
