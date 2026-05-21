import React, { useState, useRef, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { NAV_CATEGORIES } from '../data/data';

export default function Navbar() {
  const { cartCount, openCart } = useCart();
  const [activeDropdown, setActiveDropdown]   = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen]   = useState(false);
  const [mobileExpanded, setMobileExpanded]   = useState(null);
  const navRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const toggleDropdown = (cat) =>
    setActiveDropdown(prev => (prev === cat ? null : cat));

  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-[1000] bg-chezdark border-b-2 border-red-brand shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16" ref={navRef}>

        {/* Logo */}
        <div className="font-playfair text-2xl font-black text-white tracking-tight select-none">
          Grub<span className="text-gold">iano</span>
          <span className="ml-1">🍕</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {Object.entries(NAV_CATEGORIES).map(([cat, items]) => (
            <div className="relative" key={cat}>
              <button
                onClick={() => toggleDropdown(cat)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium 
                            font-dm transition-all duration-200 
                            ${activeDropdown === cat
                              ? 'bg-charcoal text-white'
                              : 'text-gray-300 hover:bg-charcoal hover:text-white'}`}
              >
                {cat}
                <span
                  className={`text-[10px] transition-transform duration-200 
                              ${activeDropdown === cat ? 'rotate-180' : ''}`}
                >
                  ▾
                </span>
              </button>

              {/* Dropdown */}
              {activeDropdown === cat && (
                <div
                  className="absolute top-[calc(100%+8px)] left-0 bg-chezdark border 
                             border-red-brand rounded-xl min-w-[200px] p-1.5 
                             shadow-2xl z-[999] animate-fade-in"
                >
                  {items.map(item => (
                    <a
                      key={item}
                      href="#menu"
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveDropdown(null);
                        scrollToMenu();
                      }}
                      className="block px-3.5 py-2.5 rounded-lg text-sm font-medium 
                                 text-gray-300 hover:bg-red-brand hover:text-white 
                                 transition-all duration-150 font-dm"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Cart Button */}
          <button
            onClick={openCart}
            className="relative flex items-center gap-2 bg-red-brand hover:bg-red-light 
                       text-white px-4 py-2 rounded-lg font-semibold text-sm 
                       font-dm transition-all duration-200 hover:-translate-y-0.5 
                       active:scale-95"
          >
            <span>🛒</span>
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span
                className="absolute -top-2 -right-2 bg-gold text-chezdark text-[11px] 
                           font-bold rounded-full w-5 h-5 flex items-center justify-center 
                           shadow-md"
              >
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(o => !o)}
            className="lg:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-charcoal 
                       transition-colors"
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 bg-white transition-all duration-200 
                              ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-5 h-0.5 bg-white transition-all duration-200 
                              ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-white transition-all duration-200 
                              ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-charcoal border-t border-red-brand/30 px-4 pb-4">
          {Object.entries(NAV_CATEGORIES).map(([cat, items]) => (
            <div key={cat} className="border-b border-white/10 last:border-0">
              <button
                onClick={() => setMobileExpanded(p => (p === cat ? null : cat))}
                className="w-full flex justify-between items-center py-3 text-gray-300 
                           font-medium text-sm font-dm"
              >
                {cat}
                <span className={`text-[10px] transition-transform duration-200 
                                  ${mobileExpanded === cat ? 'rotate-180' : ''}`}>▾</span>
              </button>
              {mobileExpanded === cat && (
                <div className="pb-2 pl-3 grid grid-cols-2 gap-1">
                  {items.map(item => (
                    <a
                      key={item}
                      href="#menu"
                      onClick={(e) => {
                        e.preventDefault();
                        setMobileMenuOpen(false);
                        scrollToMenu();
                      }}
                      className="text-xs text-gray-400 py-1.5 hover:text-gold transition-colors font-dm"
                    >
                      • {item}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}
