import React from 'react';

const STATS = [
  { num: '200+', label: 'Menu Items'    },
  { num: '50K+', label: 'Happy Diners' },
  { num: '4.9★', label: 'Avg Rating'   },
  { num: '30m',  label: 'Delivery'     },
];

export default function Hero() {
  const scrollToMenu = () =>
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
  className="relative min-h-[540px] overflow-hidden flex items-center"
  style={{
    backgroundImage: 'url(https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1400&q=80)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }}
>
      {/* Background glows */}
     <div
  className="absolute inset-0 pointer-events-none"
  style={{
    background:
      'linear-gradient(135deg, rgba(26,10,10,0.94) 0%, rgba(45,27,27,0.88) 50%, rgba(61,26,26,0.75) 100%)',
  }}
/>

      {/* Dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 w-full
                      grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left: Text */}
        <div>
          <span
            className="inline-block bg-red-brand/20 border border-red-brand/40 
                       text-red-brand text-xs font-bold tracking-widest 
                       px-4 py-1.5 rounded-full mb-5 font-dm"
          >
            🍕 PAKISTAN'S #1 FOOD BRAND
          </span>

          <h1 className="font-playfair text-5xl lg:text-6xl font-black text-white leading-[1.08] mb-5">
            Order Fresh,<br />
            <span className="text-gold">Eat Happy</span>
          </h1>

          <p className="text-[#C8A0A0] text-base leading-7 mb-8 max-w-md font-dm">
            Handcrafted pizzas, smash burgers & more — made fresh every order.
            Delivered piping hot to your door in 30 minutes or it's on us.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <button onClick={scrollToMenu} className="btn-primary">
              Order Now →
            </button>
            <button
              onClick={scrollToMenu}
              className="btn-outline"
            >
              View Menu
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 max-w-sm">
            {STATS.map(({ num, label }) => (
              <div key={label} className="text-center">
                <div className="font-playfair text-2xl font-bold text-gold">{num}</div>
                <div className="text-[11px] text-[#9A7070] font-medium mt-0.5 font-dm">{label}</div>
              </div>
            ))}
          </div>
        </div>

       {/* Right: Burger Image with animation */}
<div className="hidden lg:flex justify-center items-center">
  <div className="relative">
    {/* Glow ring */}
    <div
      className="absolute inset-0 rounded-full"
      style={{
        boxShadow: '0 0 80px rgba(200,16,46,0.45), 0 0 160px rgba(200,16,46,0.15)',
      }}
    />

    {/* Burger Image — same circle shape, same float animation */}
    <div
      className="w-[450px] h-[450px] rounded-full overflow-hidden animate-float select-none
                 border-4 border-red-brand/30"
      style={{
        boxShadow: '0 0 0 8px rgba(200,16,46,0.08)',
      }}
    >
      <img
        src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80"
        alt="Smash Burger Deluxe"
        className="w-full h-full object-cover"
      />
    </div>

    {/* Floating badges — unchanged */}
    <div
      className="absolute top-8 -right-6 bg-gold text-chezdark px-4 py-1.5 
                 rounded-2xl font-bold text-xs whitespace-nowrap shadow-lg"
      style={{ transform: 'rotate(6deg)' }}
    >
      🔥 Fresh Daily
    </div>
    <div
      className="absolute bottom-12 -left-8 bg-red-brand text-white px-4 py-1.5 
                 rounded-2xl font-bold text-xs whitespace-nowrap shadow-lg"
      style={{ transform: 'rotate(-5deg)' }}
    >
      ⚡ 30 Min Delivery
    </div>
    <div
      className="absolute top-1/2 -right-12 bg-charcoal text-white px-3 py-1.5 
                 rounded-xl text-xs font-bold border border-white/10"
      style={{ transform: 'translateY(-50%) rotate(3deg)' }}
    >
      ⭐ 4.9 Rated
    </div>
  </div>
  </div>
  </div>



    </section>
  );
}
