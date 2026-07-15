import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'About', href: '#about' },
    { name: 'Process', href: '#process' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const directWhatsappUrl = "https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%20found%20your%20website%20and%20would%20like%20to%20chat%20about%20a%20new%20project!";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 py-4 shadow-lg'
            : 'bg-transparent py-6'
        }`}
        id="main-header"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, '#root')}
            className="flex items-center space-x-2 group cursor-pointer"
            id="logo-link"
          >
            <span className="font-display font-bold text-xl tracking-tight text-white flex items-center">
              N<span className="text-blue-500">technology</span>
              <span className="inline-block w-1.5 h-1.5 bg-blue-500 rounded-full ml-1 animate-pulse" />
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* WhatsApp CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 py-2 px-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800/50 text-slate-200 text-sm font-medium transition-all duration-300 group cursor-pointer"
              id="header-whatsapp-btn"
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight size={14} className="text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900/60 transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-20 z-35 md:hidden bg-slate-950/95 backdrop-blur-lg border-b border-slate-800 py-6 px-4 shadow-2xl"
            id="mobile-drawer"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-base font-semibold text-slate-300 hover:text-white py-2 border-b border-slate-900 transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba56] text-white text-base font-bold transition-colors shadow-lg cursor-pointer"
                  id="mobile-whatsapp-cta"
                >
                  {/* Inline custom WhatsApp SVG */}
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                    <path d="M12.004 2C6.48 2 2 6.48 2 12c0 1.76.46 3.42 1.34 4.89L2 22l5.24-1.37c1.42.77 3.03 1.18 4.76 1.18 5.52 0 10-4.48 10-10S17.52 2 12.004 2zm6.6 14.12c-.27.76-1.35 1.39-1.9 1.45-.51.05-1.18.23-3.41-.7-2.23-.93-3.64-3.2-3.75-3.35-.11-.15-.9-1.2-1.02-2.54-.12-1.34.68-2 .92-2.24.2-.2.53-.32.84-.32.1 0 .2 0 .28.01.24.01.36.03.52.4.2.47.68 1.66.74 1.78.06.12.1.26.01.43-.09.18-.2.38-.34.55-.14.17-.3.35-.13.65.34.59.76 1.08 1.28 1.54.67.6 1.24.97 1.89 1.29.31.15.59.1.81-.13.23-.23.99-1.16 1.25-1.56.1-.15.2-.12.34-.07.14.05.88.42 1.03.49.15.07.25.1.29.17.04.07.04.41-.09 1.17z"/>
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
