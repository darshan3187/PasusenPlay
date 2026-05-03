import React from 'react';

const Highlights = () => {
  const stats = [
    { label: "Premium Consoles", value: "PS5 & PC" },
    { label: "High Speed Fiber", value: "500 Mbps" },
    { label: "Open Until Late", value: "2 AM" },
    { label: "Comfort Level", value: "GOD TIER" }
  ];

  return (
    <section className="relative z-20 border-y border-white/5 bg-zinc-950">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {stats.map((h, i) => (
            <div key={i} className="flex flex-col group cursor-default">
              <span className="text-4xl md:text-5xl font-black text-white mb-2 group-hover:text-white transition-colors tracking-tighter italic uppercase border-b-2 border-transparent group-hover:border-orange-600 inline-block mx-auto pb-1">{h.value}</span>
              <span className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.4em]">{h.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
