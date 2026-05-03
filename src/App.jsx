import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Services from './components/Services';
import About from './components/About';
import LocationHours from './components/LocationHours';
import CTA from './components/CTA';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <div className="container mx-auto px-6"><div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div></div>
      <Highlights />
      <div className="container mx-auto px-6"><div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div></div>
      <Services />
      <div className="container mx-auto px-6"><div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div></div>
      <About />
      <div className="container mx-auto px-6"><div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div></div>
      <LocationHours />
      <CTA />
      <Footer />
      <Analytics />
    </div>
  );
};

export default App;
