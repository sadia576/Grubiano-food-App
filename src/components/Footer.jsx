import React from 'react';
import { FOOTER_LINKS } from '../data/data';

const SOCIAL_ICONS = [
  { icon: '📘', label: 'Facebook'  },
  { icon: '📸', label: 'Instagram' },
  { icon: '🐦', label: 'Twitter'   },
  { icon: '▶️',  label: 'YouTube'   },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-chezdark text-gray-400">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand column */}
          <div>
            <div className="font-playfair text-2xl font-black text-white mb-3">
              Grub<span className="text-gold">iano</span>
            </div>
            <p className="text-sm leading-7 max-w-[260px] font-dm">
              Pakistan's most loved food brand. Serving happiness one slice at a time since 2010.
            </p>

            {/* Social icons */}
            <div className="flex gap-2 mt-5">
              {SOCIAL_ICONS.map(({ icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="w-9 h-9 bg-charcoal hover:bg-red-brand rounded-lg 
                             flex items-center justify-center text-base 
                             transition-all duration-200 hover:-translate-y-0.5"
                >
                  {icon}
                </button>
              ))}
            </div>

            {/* App badges */}
            <div className="mt-5 flex flex-col gap-2">
              {['📱 Download on App Store', '🤖 Get on Google Play'].map(t => (
                <button
                  key={t}
                  className="text-xs text-left border border-white/15 hover:border-gold 
                             text-gray-400 hover:text-gold px-3 py-2 rounded-lg 
                             font-dm transition-all duration-200"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h5 className="text-white font-semibold text-sm mb-4 font-dm tracking-wide">
                {title}
              </h5>
              <ul className="space-y-2">
                {links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      onClick={e => e.preventDefault()}
                      className="text-sm text-gray-500 hover:text-gold transition-colors 
                                 duration-150 font-dm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="bg-charcoal rounded-2xl p-6 mb-10 flex flex-col sm:flex-row 
                        gap-4 items-center justify-between border border-white/5">
          <div>
            <h4 className="font-playfair text-lg text-white font-bold mb-1">
              Get exclusive deals in your inbox
            </h4>
            <p className="text-xs text-gray-500 font-dm">
              No spam. Just hot deals on hot food. Unsubscribe anytime.
            </p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 sm:w-56 bg-chezdark border border-white/15 rounded-lg 
                         px-4 py-2.5 text-sm text-white placeholder:text-gray-600 
                         outline-none focus:border-red-brand transition-colors font-dm"
            />
            <button className="bg-red-brand hover:bg-red-light text-white px-5 py-2.5 
                               rounded-lg text-sm font-bold font-dm transition-colors 
                               whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-charcoal pt-6 flex flex-col sm:flex-row 
                        justify-between items-center gap-3 text-xs font-dm">
          <span>© {year} <span className="text-red-brand font-semibold">Grubiano</span>. All rights reserved.</span>
          <div className="flex gap-4 text-gray-600">
            <a href="#" onClick={e => e.preventDefault()} className="hover:text-gray-400 transition-colors">Privacy</a>
            <a href="#" onClick={e => e.preventDefault()} className="hover:text-gray-400 transition-colors">Terms</a>
            <a href="#" onClick={e => e.preventDefault()} className="hover:text-gray-400 transition-colors">Cookies</a>
          </div>
          <span className="text-gray-600">Made with ❤️ in Pakistan 🇵🇰</span>
        </div>
      </div>
    </footer>
  );
}
