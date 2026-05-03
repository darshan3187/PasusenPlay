import React from 'react';
import { Clock, MapPin } from 'lucide-react';

const LocationHours = () => {
  return (
    <section id="location" className="py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="bg-zinc-900 rounded-[2.5rem] sm:rounded-[3.5rem] overflow-hidden border border-white/5 shadow-[0_50px_100px_rgba(0,0,0,0.4)]">
          <div className="grid md:grid-cols-2">
            <div className="p-8 sm:p-12 md:p-20 flex flex-col justify-center">
              <div className="text-orange-500 font-black tracking-[0.4em] text-sm mb-4 uppercase">The HQ</div>
              <h2 className="text-5xl md:text-6xl font-black mb-16 italic tracking-tighter uppercase">FIND THE HUB</h2>
              
              <div className="space-y-16">
                <div className="flex items-start space-x-8 group">
                  <div className="bg-orange-600 p-5 rounded-3xl group-hover:rotate-12 transition-transform shadow-xl shadow-orange-600/20">
                    <MapPin className="text-white w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-black text-2xl mb-4 uppercase italic tracking-tighter">The Address</h4>
                    <p className="text-zinc-400 font-bold text-xl leading-relaxed">
                      Near, 02, Kamal complex, Nr SP Stadium, <br />
                      Below QnQ shop, Swastik Society, <br />
                      CG Road, Ahmedabad 380009
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-8 group">
                  <div className="bg-orange-600 p-5 rounded-3xl group-hover:rotate-12 transition-transform shadow-xl shadow-orange-600/20">
                    <Clock className="text-white w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-black text-2xl mb-4 uppercase italic tracking-tighter">The Shift</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-zinc-400 font-black">
                      <div>
                        <p className="text-orange-500 text-xs uppercase tracking-[0.2em] mb-2 font-black">Weekdays</p>
                        <p className="text-2xl text-white tracking-tighter uppercase">11 AM - 12 AM</p>
                      </div>
                      <div>
                        <p className="text-orange-500 text-xs uppercase tracking-[0.2em] mb-2 font-black">Weekends</p>
                        <p className="text-2xl text-white tracking-tighter uppercase">11 AM - 02 AM</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row space-y-5 sm:space-y-0 sm:space-x-6 pt-10">
                  <a 
                    href="https://www.google.com/maps/dir//PausenPlay,+Near,+02,+Kamal+complex,+Nr+sp+stadium+,+Below+QnQ+shop+,Swastik+Society,+CG+road,+Sardar+Patel+Stadium+Rd,+Ahmedabad,+Gujarat+380009" 
                    target="_blank"
                    className="bg-white text-black px-12 py-6 rounded-2xl font-black text-center hover:bg-orange-600 hover:text-white transition-all text-xl tracking-tighter italic uppercase"
                  >
                    Get Directions
                  </a>
                  <a 
                    href="tel:8160385576" 
                    className="bg-zinc-800 border border-white/10 px-12 py-6 rounded-2xl font-black text-center hover:bg-zinc-700 transition-all text-xl tracking-tighter italic uppercase"
                  >
                    Call Now
                  </a>
                </div>
              </div>
            </div>
            
            <div className="bg-zinc-800 min-h-[400px] md:min-h-full relative overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.6053820290453!2d72.56027407586111!3d23.039015615614917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e85fa672c7895%3A0x5967a4710144ce6f!2sPausenPlay%20%3A%20Run%20on%20Game%20Mode%20%7C%20Best%20PC%20%26%20PS5%20Gaming+Lounge+Ahmedabad!5e0!3m2!1sen!2sin!4v1714736691456!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(1) contrast(1.2) invert(0.9)' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
                title="PausenPlay Location Map"
              ></iframe>
              
              {/* Subtle Overlay to match stealth aesthetic */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 sm:bottom-12 sm:left-12 sm:right-12 bg-black/80 backdrop-blur-2xl p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] border border-white/10 shadow-2xl">
                 <p className="font-black text-orange-500 mb-2 uppercase tracking-widest text-[10px]">Prime Location</p>
                 <p className="text-xl sm:text-2xl text-white font-black italic tracking-tighter uppercase mb-2">CG ROAD, AHMEDABAD</p>
                 <p className="text-zinc-400 font-bold text-sm sm:text-base">Right below QnQ shop, Kamal Complex. Look for the orange glow.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationHours;
