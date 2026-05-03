import React, { useState, useEffect } from 'react';
import { Gamepad2, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-xl py-4 border-b border-white/5 shadow-2xl' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <div className="bg-orange-600 p-2 rounded-xl rotate-3 group-hover:rotate-0 group-hover:scale-110 transition-all shadow-lg shadow-orange-600/30">
            <Gamepad2 className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tighter italic uppercase">PAUSEN<span className="text-orange-500">PLAY</span></span>
        </div>

        <div className="hidden md:flex items-center space-x-10 font-bold tracking-tight">
          <button onClick={() => scrollToSection('services')} className="hover:text-orange-500 transition-colors uppercase text-sm tracking-widest">Games</button>
          <button onClick={() => scrollToSection('about')} className="hover:text-orange-500 transition-colors uppercase text-sm tracking-widest">The Vibe</button>
          <button onClick={() => scrollToSection('location')} className="hover:text-orange-500 transition-colors uppercase text-sm tracking-widest">Location</button>
          <a href="tel:8160385576" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-2xl font-black transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-orange-600/40 uppercase text-sm tracking-widest">
            Call Now
          </a>
        </div>

        <button className="md:hidden text-white bg-white/5 p-2 rounded-lg" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
        {/* Mobile Menu Dropdown */}
        <div className={`md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-2xl border-t border-white/5 overflow-hidden transition-all duration-500 ease-in-out ${isMenuOpen ? 'max-h-[500px] opacity-100 py-8 px-8 shadow-2xl' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col space-y-8">
            <button onClick={() => scrollToSection('services')} className="text-2xl font-black text-left uppercase tracking-tighter">Games</button>
            <button onClick={() => scrollToSection('about')} className="text-2xl font-black text-left uppercase tracking-tighter">The Vibe</button>
            <button onClick={() => scrollToSection('location')} className="text-2xl font-black text-left uppercase tracking-tighter">Location</button>
            <a href="tel:8160385576" className="bg-orange-600 text-white py-5 rounded-2xl font-black text-center text-lg shadow-xl shadow-orange-600/30 uppercase tracking-widest">
              Call Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
