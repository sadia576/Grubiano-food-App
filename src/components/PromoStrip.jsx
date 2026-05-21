import React from 'react';
import { PROMOS } from '../data/data';

export default function PromoStrip() {
  return (
    <div className="bg-charcoal py-4 px-4 overflow-x-auto">
      <div className="flex gap-4 min-w-max mx-auto max-w-7xl">
        {PROMOS.map((promo) => (
          <div
            key={promo.title}
            className={`relative flex-shrink-0 rounded-xl px-6 py-4 min-w-[220px] 
                        overflow-hidden cursor-pointer group transition-transform 
                        hover:-translate-y-0.5 duration-200
                        ${promo.style === 'gold'
                          ? 'bg-gradient-to-br from-[#B8860B] to-[#F5A623]'
                          : 'bg-gradient-to-br from-red-dark to-red-brand'}`}
          >
            {/* Decorative circle */}
            <div
              className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full 
                         bg-white/10 pointer-events-none"
            />
            <div
              className="absolute -right-8 top-1/2 -translate-y-1/2 w-16 h-16 
                         rounded-full bg-white/05 pointer-events-none"
            />

            <h4 className="font-playfair text-lg font-bold text-white mb-1 relative z-10">
              {promo.title}
            </h4>
            <p className="text-xs text-white/75 relative z-10 font-dm">{promo.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
