import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TechItem } from '../types';

export default function TechStack() {
  const [activeTab, setActiveTab] = useState<'all' | 'frontend' | 'backend' | 'cms' | 'tools'>('all');

  const techItems: TechItem[] = [
    // Frontend
    { name: 'React', category: 'frontend' },
    { name: 'TypeScript', category: 'frontend' },
    { name: 'Next.js', category: 'frontend' },
    { name: 'Tailwind CSS', category: 'frontend' },
    { name: 'Framer Motion', category: 'frontend' },
    { name: 'Vite', category: 'frontend' },
    
    // Backend/DB
    { name: 'Node.js', category: 'backend' },
    { name: 'Express.js', category: 'backend' },
    { name: 'PostgreSQL', category: 'backend' },
    { name: 'SQLite / Offline DB', category: 'backend' },
    { name: 'Firebase / Firestore', category: 'backend' },
    { name: 'REST APIs', category: 'backend' },
    
    // CMS
    { name: 'WordPress', category: 'cms' },
    { name: 'Headless CMS', category: 'cms' },
    { name: 'Strapi', category: 'cms' },
    { name: 'Shopify API', category: 'cms' },

    // Tools
    { name: 'Git & GitHub', category: 'tools' },
    { name: 'Figma', category: 'tools' },
    { name: 'Google Search Console', category: 'tools' },
    { name: 'Vercel / Cloud Run', category: 'tools' },
    { name: 'Lighthouse Auditing', category: 'tools' },
    { name: 'Google Analytics', category: 'tools' }
  ];

  const filteredItems = activeTab === 'all'
    ? techItems
    : techItems.filter(item => item.category === activeTab);

  return (
    <section className="py-20 bg-slate-950 border-t border-slate-900 relative font-sans" id="tech-stack">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-mono text-xs text-blue-400 font-semibold tracking-wider uppercase">MY WEAPONS OF CHOICE</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-3 mb-4 tracking-tight">
            Our Solid Technical Foundation
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            I don't rely on heavy builders or bloated themes. These are the modern, standardized web technologies I master to deliver blazing fast, responsive, and secure solutions.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {(['all', 'frontend', 'backend', 'cms', 'tools'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-4 rounded-xl text-xs font-mono font-medium transition-all duration-300 capitalize cursor-pointer ${
                activeTab === tab
                  ? 'bg-slate-800 text-blue-400 border border-blue-500/30 shadow-md'
                  : 'bg-slate-900/40 text-slate-400 border border-transparent hover:text-white'
              }`}
              id={`tech-tab-${tab}`}
            >
              {tab === 'cms' ? 'CMS Systems' : tab === 'backend' ? 'Backend & DB' : tab}
            </button>
          ))}
        </div>

        {/* Tech Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredItems.map((tech) => (
            <div
              key={tech.name}
              className="p-4 rounded-2xl bg-slate-900/30 border border-slate-900 hover:border-slate-800 hover:bg-slate-900/60 transition-all duration-300 text-center select-none group glow-accent flex flex-col justify-center items-center min-h-[80px]"
              id={`tech-badge-${tech.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
            >
              <p className="font-mono text-xs sm:text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">
                {tech.name}
              </p>
              <span className="text-[9px] font-mono font-semibold text-slate-500 group-hover:text-blue-500/60 mt-1 transition-colors uppercase tracking-wider">
                {tech.category}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
