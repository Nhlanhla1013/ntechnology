import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasPrompted, setHasPrompted] = useState(false);

  useEffect(() => {
    // Show a small teaser prompt after 4 seconds
    const timer = setTimeout(() => {
      if (!hasPrompted) {
        setIsOpen(true);
        setHasPrompted(true);
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, [hasPrompted]);

  const whatsappUrl = "https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%27m%20interested%20in%20building%20a%20website%20and%20would%20like%20to%20get%20started!";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="mb-4 w-72 rounded-2xl bg-slate-900 border border-slate-800 p-4 shadow-2xl text-slate-100 relative glow-whatsapp"
            id="whatsapp-chat-bubble"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              aria-label="Close notification"
            >
              <X size={16} />
            </button>
            
            <div className="flex items-center space-x-3 mb-3">
              <div className="relative">
                {/* Custom highly accurate WhatsApp SVG logo */}
                <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center shadow-md">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                    <path d="M12.004 2C6.48 2 2 6.48 2 12c0 1.76.46 3.42 1.34 4.89L2 22l5.24-1.37c1.42.77 3.03 1.18 4.76 1.18 5.52 0 10-4.48 10-10S17.52 2 12.004 2zm6.6 14.12c-.27.76-1.35 1.39-1.9 1.45-.51.05-1.18.23-3.41-.7-2.23-.93-3.64-3.2-3.75-3.35-.11-.15-.9-1.2-1.02-2.54-.12-1.34.68-2 .92-2.24.2-.2.53-.32.84-.32.1 0 .2 0 .28.01.24.01.36.03.52.4.2.47.68 1.66.74 1.78.06.12.1.26.01.43-.09.18-.2.38-.34.55-.14.17-.3.35-.13.65.34.59.76 1.08 1.28 1.54.67.6 1.24.97 1.89 1.29.31.15.59.1.81-.13.23-.23.99-1.16 1.25-1.56.1-.15.2-.12.34-.07.14.05.88.42 1.03.49.15.07.25.1.29.17.04.07.04.41-.09 1.17z"/>
                  </svg>
                </div>
                <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-slate-900 animate-pulse" />
              </div>
              <div>
                <h4 className="text-sm font-semibold font-display text-white">Mr N. Ndlovu</h4>
                <p className="text-xs text-emerald-400 font-medium">Online • Ntechnology</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              "Siyalamukela! Let's talk about your project. Reach out for a fast, custom website built to grow your business."
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 w-full py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba56] text-white text-xs font-semibold shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              id="whatsapp-popover-cta"
            >
              <MessageSquare size={14} className="fill-white/10" />
              <span>Start WhatsApp Chat</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group cursor-pointer glow-whatsapp"
        aria-label="Contact Mr Ndlovu on WhatsApp"
        id="whatsapp-floating-button"
      >
        <span className="absolute -top-1 -right-1 h-3.5 w-3.5 bg-red-500 rounded-full flex items-center justify-center border border-white">
          <span className="h-1.5 w-1.5 bg-white rounded-full animate-ping" />
        </span>
        
        {/* Animated Custom WhatsApp SVG */}
        <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white transform group-hover:rotate-12 transition-transform duration-300">
          <path d="M12.004 2C6.48 2 2 6.48 2 12c0 1.76.46 3.42 1.34 4.89L2 22l5.24-1.37c1.42.77 3.03 1.18 4.76 1.18 5.52 0 10-4.48 10-10S17.52 2 12.004 2zm6.6 14.12c-.27.76-1.35 1.39-1.9 1.45-.51.05-1.18.23-3.41-.7-2.23-.93-3.64-3.2-3.75-3.35-.11-.15-.9-1.2-1.02-2.54-.12-1.34.68-2 .92-2.24.2-.2.53-.32.84-.32.1 0 .2 0 .28.01.24.01.36.03.52.4.2.47.68 1.66.74 1.78.06.12.1.26.01.43-.09.18-.2.38-.34.55-.14.17-.3.35-.13.65.34.59.76 1.08 1.28 1.54.67.6 1.24.97 1.89 1.29.31.15.59.1.81-.13.23-.23.99-1.16 1.25-1.56.1-.15.2-.12.34-.07.14.05.88.42 1.03.49.15.07.25.1.29.17.04.07.04.41-.09 1.17z"/>
        </svg>
      </button>
    </div>
  );
}
