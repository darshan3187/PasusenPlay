import React from 'react';
import { CheckCircle2, ChevronRight, Zap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-32 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-orange-600/20 rounded-[3rem] blur-2xl group-hover:bg-orange-600/30 transition-all opacity-0 group-hover:opacity-100"></div>
            <div className="relative aspect-[4/5] bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-white/10 transform -rotate-2 group-hover:rotate-0 transition-transform duration-700">
              <img 
                src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=1957&auto=format&fit=crop" 
                alt="PausenPlay Vibe" 
                className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000 opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 sm:-bottom-10 sm:-right-10 bg-white text-black p-6 sm:p-10 rounded-2xl sm:rounded-3xl shadow-[0_30px_60px_rgba(0,0,0,0.5)] rotate-6 max-w-[200px] sm:max-w-[280px] border-4 border-orange-600">
              <div className="font-black text-lg sm:text-2xl uppercase tracking-tighter leading-none mb-4 italic">
                "WE DON'T JUST PLAY, <br /><span className="text-orange-600">WE VIBE.</span>"
              </div>
              <div className="flex items-center space-x-3 pt-4 border-t border-black/10">
                 <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-600 rounded-full flex items-center justify-center">
                   <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-white fill-current" />
                 </div>
                 <span className="font-black text-[10px] sm:text-sm uppercase tracking-widest text-zinc-500">- SWAG CAT Mascot</span>
              </div>
            </div>
          </div>

          <div>
            <div className="text-orange-500 font-black tracking-[0.4em] text-sm mb-4 uppercase">The Culture</div>
            <h2 className="text-5xl md:text-7xl font-black mb-10 leading-[0.95] tracking-tighter italic uppercase">MORE THAN JUST A CAFE. IT'S A <span className="text-orange-500 underline decoration-8 underline-offset-[12px]">TRIBE</span>.</h2>
            <p className="text-zinc-400 text-xl mb-12 leading-relaxed font-bold">
              PausenPlay was built for the players. We've created an urban sanctuary on CG Road where the community comes first. Street-style graffiti, pro-grade setups, and the chillest crew in town.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8 mb-16">
               {[
                 "Most Aesthetic Interior in Ahmedabad",
                 "God-Tier Comfort Seating",
                 "Fresh Snacks & Energy Drinks",
                 "High-Speed Low-Latency Fiber"
               ].map((item, i) => (
                 <div key={i} className="flex items-center space-x-4 group">
                    <div className="flex-shrink-0 w-8 h-8 bg-orange-600/10 rounded-full flex items-center justify-center group-hover:bg-orange-600 transition-colors">
                      <CheckCircle2 className="w-5 h-5 text-orange-500 group-hover:text-white transition-colors" />
                    </div>
                    <span className="font-black text-zinc-300 uppercase tracking-tight text-sm">{item}</span>
                 </div>
               ))}
            </div>
            
            <button className="group flex items-center space-x-4 bg-white/5 hover:bg-white/10 px-10 py-5 rounded-2xl transition-all">
              <span className="text-white font-black text-xl uppercase italic tracking-tighter">Join the Family</span>
              <ChevronRight className="w-6 h-6 text-orange-500 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
