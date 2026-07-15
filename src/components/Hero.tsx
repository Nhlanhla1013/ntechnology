import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  const whatsappUrl = "https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%27m%20interested%20in%20building%20a%20website%20and%20would%20like%20to%20get%20started!";

  const handleScrollToWork = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.querySelector('#portfolio');
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-slate-950 font-sans" id="hero">
      {/* Background radial gradient and grids */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(59,130,246,0.18),transparent_50%)]" />
      <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Aesthetic glowing background spots */}
      <div className="absolute top-[20%] left-[10%] w-72 h-72 rounded-full bg-blue-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-80 h-80 rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Bulawayo Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 py-1.5 px-4 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs sm:text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
          <span className="text-slate-400 font-mono">Based in Bulawayo, Zimbabwe</span>
          <span className="text-slate-600">•</span>
          <span className="text-blue-400">Serving Clients Worldwide 🌍</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white mb-6 leading-[1.1] max-w-4xl mx-auto"
        >
          Ntechnology — Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-emerald-400">Websites That Grow</span> Your Business
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-sans"
        >
          Mr N. Ndlovu designs and engineers high-performance, fast-loading, and mobile-first custom websites. Crafted to load instantly on any connection, optimized for local SEO, and built to turn visitors into paying customers.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
        >
          <button
            onClick={handleScrollToWork}
            className="flex items-center justify-center space-x-2 w-full sm:w-auto py-4 px-8 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-lg hover:shadow-blue-500/20 hover:scale-102 transition-all duration-300 active:scale-98 cursor-pointer group"
            id="hero-view-work"
          >
            <span>View My Work</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-3 w-full sm:w-auto py-4 px-8 rounded-2xl bg-[#25D366] hover:bg-[#20ba56] text-white font-semibold shadow-lg hover:shadow-emerald-500/10 hover:scale-102 transition-all duration-300 active:scale-98 cursor-pointer"
            id="hero-chat-whatsapp"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
              <path d="M12.004 2C6.48 2 2 6.48 2 12c0 1.76.46 3.42 1.34 4.89L2 22l5.24-1.37c1.42.77 3.03 1.18 4.76 1.18 5.52 0 10-4.48 10-10S17.52 2 12.004 2zm6.6 14.12c-.27.76-1.35 1.39-1.9 1.45-.51.05-1.18.23-3.41-.7-2.23-.93-3.64-3.2-3.75-3.35-.11-.15-.9-1.2-1.02-2.54-.12-1.34.68-2 .92-2.24.2-.2.53-.32.84-.32.1 0 .2 0 .28.01.24.01.36.03.52.4.2.47.68 1.66.74 1.78.06.12.1.26.01.43-.09.18-.2.38-.34.55-.14.17-.3.35-.13.65.34.59.76 1.08 1.28 1.54.67.6 1.24.97 1.89 1.29.31.15.59.1.81-.13.23-.23.99-1.16 1.25-1.56.1-.15.2-.12.34-.07.14.05.88.42 1.03.49.15.07.25.1.29.17.04.07.04.41-.09 1.17z"/>
            </svg>
            <span>Chat on WhatsApp</span>
          </a>
        </motion.div>

        {/* Feature quick details */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-slate-900/60 max-w-4xl mx-auto text-center"
        >
          <div>
            <p className="text-2xl sm:text-3xl font-display font-bold text-white mb-1">100%</p>
            <p className="text-xs sm:text-sm text-slate-400 font-sans">Mobile-First Layouts</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-display font-bold text-emerald-400 mb-1">98+</p>
            <p className="text-xs sm:text-sm text-slate-400 font-sans">Avg. Lighthouse Speed Score</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-display font-bold text-blue-400 mb-1">SEO</p>
            <p className="text-xs sm:text-sm text-slate-400 font-sans">Optimized for Local Search</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-display font-bold text-white mb-1">5★</p>
            <p className="text-xs sm:text-sm text-slate-400 font-sans">Client Satisfaction Rate</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
