import React from 'react';
import { ChevronRight, Instagram, Zap } from 'lucide-react';

const Hero = () => {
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
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden grain">
      <div className="absolute inset-0 bg-[#050505]"></div>
      
      {/* Animated Gradient Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-600/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-900/10 rounded-full blur-[100px] animate-pulse delay-700"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-10 duration-1000 ease-out">
          <div className="inline-flex items-center space-x-3 bg-white/5 text-zinc-400 px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-xs sm:text-sm font-bold mb-6 sm:mb-8 border border-white/10 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
            <span className="tracking-[0.2em] uppercase">Now Open In Ahmedabad</span>
          </div>
          
          <h1 className="text-6xl sm:text-8xl lg:text-[10rem] font-medium mb-6 leading-[1] tracking-tight italic text-white font-premium">
            The <span className="text-orange-600 italic">Play</span> <br /> 
            Is Eternal.
          </h1>
          
          <p className="text-lg sm:text-xl lg:text-2xl text-zinc-400 mb-8 sm:mb-12 max-w-2xl leading-relaxed font-light">
            Step into Ahmedabad's most exclusive gaming sanctuary. Pro-grade hardware, curated atmosphere, and the pursuit of digital excellence.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <button 
              onClick={() => scrollToSection('location')}
              className="group relative bg-white text-black px-10 py-5 rounded-full font-bold text-lg sm:text-xl transition-all hover:bg-orange-600 hover:text-white overflow-hidden shadow-2xl hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center justify-center space-x-3 uppercase tracking-widest">
                <span>Join The Hub</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <a 
              href="https://www.instagram.com/_pausenplay_/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group bg-transparent hover:bg-white/5 border border-white/20 text-white px-10 py-5 rounded-full font-bold text-lg sm:text-xl transition-all text-center flex items-center justify-center space-x-3 uppercase tracking-widest hover:border-white"
            >
              <Instagram className="w-6 h-6 text-zinc-500 group-hover:text-white transition-colors" />
              <span>Explore Vibe</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
