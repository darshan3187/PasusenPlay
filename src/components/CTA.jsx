import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-40 container mx-auto px-6">
      <div className="relative group overflow-hidden rounded-[4rem] border border-white/5 bg-[#0a0a0a]">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/5 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
        
        <div className="relative z-10 p-8 sm:p-20 md:p-32 text-center">
          <h2 className="text-5xl sm:text-7xl md:text-[8rem] font-medium text-white mb-8 sm:mb-12 tracking-tight italic leading-[1] font-premium">
            Stop Scrolling. <br /><span className="text-zinc-500 group-hover:text-orange-600 transition-colors duration-700">Start Playing.</span>
          </h2>
          <p className="text-zinc-400 text-lg sm:text-xl font-light mb-12 sm:mb-16 max-w-2xl mx-auto leading-relaxed">
            Ahmedabad's most exclusive gaming sanctuary is waiting for you.
          </p>
          
          <div className="flex flex-col items-center space-y-10">
             <a 
              href="https://www.instagram.com/_pausenplay_/" 
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-white text-black px-12 py-6 rounded-full font-bold text-xl sm:text-2xl shadow-2xl hover:bg-orange-600 hover:text-white transition-all hover:scale-105 active:scale-95 overflow-hidden uppercase tracking-widest"
             >
               <span className="relative z-10">Claim Your Seat</span>
             </a>
             <div className="flex flex-wrap justify-center gap-6 sm:gap-12 text-zinc-600 font-black tracking-[0.2em] sm:tracking-[0.4em] text-[9px] sm:text-[10px] uppercase italic">
               <span className="flex items-center space-x-2"><CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-zinc-500" /> <span>NO REGISTRATION</span></span>
               <span className="flex items-center space-x-2"><CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-zinc-500" /> <span>FREE PARKING</span></span>
               <span className="flex items-center space-x-2"><CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-zinc-500" /> <span>AC COMFORT</span></span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
