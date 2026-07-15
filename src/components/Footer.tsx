import React from 'react';
import { Phone, MapPin, MessageSquare, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleLinkScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const currentYear = new Date().getFullYear(); // Will safely resolve 2026 based on environment local time

  const whatsappUrl = "https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%20found%20your%20website%20and%20wanted%20to%20reach%20out!";

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-16 font-sans text-slate-400 relative" id="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top half */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 pb-12 border-b border-slate-900">
          
          {/* Logo / Bio column */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-display font-bold text-xl tracking-tight text-white flex items-center">
              N<span className="text-blue-500">technology</span>
              <span className="inline-block w-1.5 h-1.5 bg-blue-500 rounded-full ml-1" />
            </span>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Custom web engineering and optimization services founded by Mr N. Ndlovu. Dedicated to loading speed, local Bulawayo SEO, and robust mobile layouts.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              {/* Custom WhatsApp SVG icon */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-emerald-500 hover:text-emerald-400 transition-colors cursor-pointer"
                aria-label="Message Ntechnology on WhatsApp"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M12.004 2C6.48 2 2 6.48 2 12c0 1.76.46 3.42 1.34 4.89L2 22l5.24-1.37c1.42.77 3.03 1.18 4.76 1.18 5.52 0 10-4.48 10-10S17.52 2 12.004 2zm6.6 14.12c-.27.76-1.35 1.39-1.9 1.45-.51.05-1.18.23-3.41-.7-2.23-.93-3.64-3.2-3.75-3.35-.11-.15-.9-1.2-1.02-2.54-.12-1.34.68-2 .92-2.24.2-.2.53-.32.84-.32.1 0 .2 0 .28.01.24.01.36.03.52.4.2.47.68 1.66.74 1.78.06.12.1.26.01.43-.09.18-.2.38-.34.55-.14.17-.3.35-.13.65.34.59.76 1.08 1.28 1.54.67.6 1.24.97 1.89 1.29.31.15.59.1.81-.13.23-.23.99-1.16 1.25-1.56.1-.15.2-.12.34-.07.14.05.88.42 1.03.49.15.07.25.1.29.17.04.07.04.41-.09 1.17z"/>
                </svg>
              </a>
              <a
                href="https://github.com/ntechnology-placeholder"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-blue-500 hover:text-blue-400 transition-colors cursor-pointer text-xs font-semibold font-mono"
                aria-label="View Mr Ndlovu on GitHub"
              >
                GH
              </a>
              <a
                href="https://linkedin.com/ntechnology-placeholder"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-blue-500 hover:text-blue-400 transition-colors cursor-pointer text-xs font-semibold font-mono"
                aria-label="View Mr Ndlovu on LinkedIn"
              >
                LN
              </a>
            </div>
          </div>

          {/* Nav Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">NAVIGATE</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#services" onClick={(e) => handleLinkScroll(e, '#services')} className="hover:text-white transition-colors">Services</a>
              </li>
              <li>
                <a href="#portfolio" onClick={(e) => handleLinkScroll(e, '#portfolio')} className="hover:text-white transition-colors">Featured Portfolio</a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleLinkScroll(e, '#about')} className="hover:text-white transition-colors">About Mr Ndlovu</a>
              </li>
              <li>
                <a href="#process" onClick={(e) => handleLinkScroll(e, '#process')} className="hover:text-white transition-colors">Our Process</a>
              </li>
              <li>
                <a href="#pricing" onClick={(e) => handleLinkScroll(e, '#pricing')} className="hover:text-white transition-colors">Value Packages</a>
              </li>
            </ul>
          </div>

          {/* Quick contact info column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">BULAWAYO COORDINATES</h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex items-start space-x-2.5">
                <MapPin size={16} className="text-blue-500 shrink-0 mt-0.5" />
                <span>Bulawayo, Zimbabwe (Serving locally & worldwide)</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone size={16} className="text-emerald-400 shrink-0" />
                <a href="tel:+263776065264" className="hover:text-white transition-colors">+263 77 606 5264</a>
              </li>
              <li className="flex items-center space-x-2.5">
                <MessageSquare size={16} className="text-[#25D366] shrink-0" />
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp Chat Enabled</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom half */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-500 font-mono">
            © {currentYear} Ntechnology. All rights reserved. Designed & hand-coded in Zimbabwe.
          </p>

          <button
            onClick={handleScrollToTop}
            className="flex items-center space-x-1.5 py-2 px-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:text-white transition-all cursor-pointer font-semibold"
            id="footer-scroll-top-btn"
          >
            <span>Back to Top</span>
            <ArrowUp size={12} />
          </button>
        </div>

      </div>
    </footer>
  );
}
