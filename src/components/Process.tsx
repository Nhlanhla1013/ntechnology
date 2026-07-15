import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Layout, Code2, CheckSquare, Rocket, HeartHandshake } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      number: '01',
      title: 'Discovery Chat & Scope',
      description: 'We hop on a WhatsApp chat or brief call. We map out your goals, pinpoint your audience, analyze speed factors, and set a fixed scope and timeline.',
      icon: <MessageSquare className="w-5 h-5 text-emerald-400" />
    },
    {
      number: '02',
      title: 'Design & Wireframing',
      description: 'I design custom high-fidelity layouts based on your brand. We review them together, making revisions until you are completely thrilled with the aesthetic direction.',
      icon: <Layout className="w-5 h-5 text-blue-400" />
    },
    {
      number: '03',
      title: 'Agile Development',
      description: 'The designs come to life. I write clean, hand-coded TypeScript and React, adhering to strict SEO guidelines and keeping file footprints extremely lightweight.',
      icon: <Code2 className="w-5 h-5 text-violet-400" />
    },
    {
      number: '04',
      title: 'Testing & Optimization',
      description: 'We audit everything. Checking responsiveness across multiple devices, verifying Google Lighthouse speed metrics (targeting 95+), and testing on low-bandwidth networks.',
      icon: <CheckSquare className="w-5 h-5 text-amber-400" />
    },
    {
      number: '05',
      title: 'Launch & CDN Deploy',
      description: 'Your site goes live! I deploy your codebase to superfast global content delivery networks (CDNs) or custom Cloud environments for instantaneous loading speeds.',
      icon: <Rocket className="w-5 h-5 text-pink-400" />
    },
    {
      number: '06',
      title: 'Dedicated Support',
      description: 'I don\'t just deploy and disappear. I provide monthly audits, instant security updates, and active WhatsApp support to keep your site growing alongside your business.',
      icon: <HeartHandshake className="w-5 h-5 text-emerald-400" />
    }
  ];

  return (
    <section className="py-24 bg-slate-950 border-t border-slate-900 relative font-sans" id="process">
      {/* Background radial highlight */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-80 h-80 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs text-blue-400 font-semibold tracking-wider uppercase">HOW WE WORK</span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mt-3 mb-4 tracking-tight">
            Our Transparent Development Process
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            A collaborative, step-by-step roadmap from our very first WhatsApp greeting to a successful, high-performance website launch.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          
          {/* Connector lines behind grid (for desktop) */}
          <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none opacity-20">
            <svg className="w-full h-full" fill="none" stroke="currentColor">
              <path strokeDasharray="6 8" strokeWidth="1.5" className="text-slate-700" d="M 100 150 L 1100 150 M 100 450 L 1100 450" />
            </svg>
          </div>

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group p-8 rounded-2xl bg-slate-900/30 border border-slate-900 hover:border-slate-800 hover:bg-slate-900/60 transition-all duration-300 z-10 glow-accent flex flex-col justify-between"
              id={`process-card-${step.number}`}
            >
              <div>
                {/* Number & Icon Header */}
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-3xl sm:text-4xl font-bold text-slate-800 group-hover:text-blue-500/30 transition-colors">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center group-hover:bg-slate-900 group-hover:scale-105 transition-all duration-300">
                    {step.icon}
                  </div>
                </div>

                <h3 className="font-display font-semibold text-lg sm:text-xl text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {step.title}
                </h3>
                
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Decorative bottom line */}
              <div className="w-full h-0.5 bg-slate-900 group-hover:bg-blue-500/30 mt-6 transition-all duration-300 rounded" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
