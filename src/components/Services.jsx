import React from 'react';
import { Gamepad2, Monitor, Trophy, Zap, ChevronRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "PlayStation 5",
      description: "Experience next-gen gaming on ultra-high-speed SSD with 4K resolution and haptic feedback.",
      icon: <Gamepad2 className="w-8 h-8 text-orange-500" />,
      price: "₹100/hr"
    },
    {
      title: "PC Master Race",
      description: "High-performance gaming rigs equipped with RTX graphics and 144Hz monitors for competitive play.",
      icon: <Monitor className="w-8 h-8 text-orange-500" />,
      price: "₹80/hr"
    },
    {
      title: "Retro Arcade",
      description: "Relive the classics with our dedicated retro gaming zone featuring the hits of the 90s.",
      icon: <Zap className="w-8 h-8 text-orange-500" />,
      price: "₹60/hr"
    },
    {
      title: "Tournaments",
      description: "Regular FIFA, Mortal Kombat, and Valorant tournaments with exciting cash prizes and glory.",
      icon: <Trophy className="w-8 h-8 text-orange-500" />,
      price: "Join Now"
    }
  ];

  return (
    <section id="services" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24">
          <div className="text-orange-500 font-black tracking-[0.4em] text-sm mb-4 uppercase">The Armory</div>
          <h2 className="text-5xl md:text-7xl font-black mb-6 italic tracking-tighter uppercase">LEVEL UP YOUR SESSION</h2>
          <p className="text-zinc-500 max-w-2xl font-bold text-lg leading-relaxed">Top-tier hardware meets ultimate comfort. Choose your weapon.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <div key={i} className="group relative bg-[#0a0a0a] border border-white/5 p-8 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] hover:bg-[#0f0f0f] transition-all duration-500 hover:-translate-y-4 shadow-2xl overflow-hidden">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-orange-600/0 rounded-full blur-2xl group-hover:bg-orange-600/10 transition-all"></div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="bg-white/5 w-20 h-20 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-zinc-800 transition-all duration-500 border border-white/5 group-hover:border-orange-600/50">
                  <div className="text-zinc-500 group-hover:text-orange-500 transition-colors scale-125">
                    {s.icon}
                  </div>
                </div>
                <h3 className="text-3xl font-black mb-4 italic tracking-tighter uppercase">{s.title}</h3>
                <p className="text-zinc-500 mb-10 leading-relaxed font-bold">{s.description}</p>
                
                <div className="flex items-center justify-between mt-auto pt-8 border-t border-white/10">
                  <div className="flex flex-col">
                     <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-1">Entry</span>
                     <span className="text-white font-black text-2xl tracking-tighter uppercase">{s.price}</span>
                  </div>
                  <button className="bg-white/5 hover:bg-orange-600 p-3 rounded-xl transition-all group-hover:translate-x-2">
                    <ChevronRight className="w-6 h-6 text-white" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
