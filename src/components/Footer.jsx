import React from 'react';
import { Gamepad2, Instagram, Phone } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#050505] py-32 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-20 mb-24">
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center space-x-3 mb-10 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <div className="bg-orange-600 p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-orange-600/20">
                <Gamepad2 className="w-8 h-8 text-white" />
              </div>
              <span className="text-4xl font-black tracking-tighter italic uppercase">PAUSEN<span className="text-orange-500">PLAY</span></span>
            </div>
            <p className="text-zinc-500 max-w-md font-bold text-lg leading-relaxed mb-10 uppercase tracking-tight">
              Ahmedabad's premier gaming sanctuary. Pro hardware. Epic vibes. A community built by gamers, for gamers.
            </p>
            <div className="flex space-x-6">
               <a href="https://www.instagram.com/_pausenplay_/" target="_blank" rel="noopener noreferrer" className="bg-zinc-900 p-4 rounded-2xl hover:bg-orange-600 transition-all group shadow-lg">
                 <Instagram className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
               </a>
               <div className="bg-zinc-900 p-4 rounded-2xl hover:bg-orange-600 transition-all group shadow-lg cursor-not-allowed opacity-50">
                 <Phone className="w-8 h-8 text-white" />
               </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-black text-white mb-10 uppercase tracking-[0.3em] text-sm italic">Navigation</h4>
            <div className="flex flex-col space-y-6 font-black uppercase text-zinc-500 tracking-tighter text-xl italic">
              <button onClick={() => scrollToSection('services')} className="hover:text-orange-500 transition-all text-left">Games</button>
              <button onClick={() => scrollToSection('about')} className="hover:text-orange-500 transition-all text-left">The Vibe</button>
              <button onClick={() => scrollToSection('location')} className="hover:text-orange-500 transition-all text-left">HQ</button>
            </div>
          </div>

          <div>
            <h4 className="font-black text-white mb-10 uppercase tracking-[0.3em] text-sm italic">Connect</h4>
            <div className="space-y-4">
               <p className="text-zinc-500 font-black text-xs uppercase tracking-widest">Phone</p>
               <a href="tel:8160385576" className="text-2xl text-white font-black hover:text-orange-500 transition-colors tracking-tighter italic">+91 81603 85576</a>
               <div className="pt-6">
                 <p className="text-zinc-500 font-black text-xs uppercase tracking-widest mb-2 font-black">Location</p>
                 <p className="text-white font-bold uppercase tracking-tight">CG ROAD, AHMEDABAD</p>
               </div>
            </div>
          </div>
        </div>
        
        <div className="pt-16 border-t border-white/5 flex flex-col md:row justify-between items-center text-zinc-600 font-black text-xs uppercase tracking-[0.3em]">
          <p>© 2026 PAUSENPLAY GAMING LOUNGE. DOMINATE THE GAME.</p>
          <div className="flex space-x-12 mt-8 md:mt-0">
            <a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Terms of War</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
