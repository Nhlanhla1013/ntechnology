import React from 'react';
import { motion } from 'motion/react';
import { Check, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';
import { PricingPackage } from '../types';

export default function Pricing() {
  const packages: PricingPackage[] = [
    {
      name: 'Starter Landing',
      price: '$250',
      description: 'The perfect high-performance landing page for startups and independent service providers.',
      features: [
        'Single-Page High-Conversion Layout',
        '100% Fully Responsive Design',
        'Direct WhatsApp Integration & Tap-to-Call',
        'Google Maps & Local Search SEO setup',
        'Ultra-fast asset loading structure',
        '3-Days Delivery & 30-Day Support'
      ],
      popular: false,
      whatsappUrl: 'https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%27m%20interested%20in%20your%20Starter%20Landing%20Package%20($250%20USD).%20Let%27s%20get%20started!'
    },
    {
      name: 'Business Growth',
      price: '$550',
      description: 'Our most popular option for established businesses looking to gain maximum traction and generate leads.',
      features: [
        'Up to 5 Fully Tailored Pages',
        'Bespoke visual identity & premium styling',
        'Advanced local and international SEO audits',
        'Content Management System (CMS) access',
        'Offline fallback support for slow connections',
        'Daily updates & WhatsApp development thread',
        '10-Days Delivery & 60-Day Dedicated Support'
      ],
      popular: true,
      whatsappUrl: 'https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%27m%20interested%20in%20your%20Business%20Growth%20Package%20($550%20USD).%20Let%27s%20get%20started!'
    },
    {
      name: 'Custom Web App',
      price: 'Custom',
      description: 'Advanced full-stack systems, tailored e-commerce, custom booking systems, and bespoke SaaS platforms.',
      features: [
        'Relational Databases & Dynamic user roles',
        'Custom local Zim + international payments',
        'Progressive Web App (PWA) with 100% offline usage',
        'Complex UI charts, dashboards, & analytics integrations',
        'Unlimited revisions during scoping',
        'Dedicated server/deployment configuration',
        'Direct priority line to Mr Ndlovu'
      ],
      popular: false,
      whatsappUrl: 'https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%27d%20like%20to%20get%20a%20Custom%20Quote%20for%20a%20complex%20web%20app%20or%20e-commerce%20portal!'
    }
  ];

  return (
    <section className="py-24 bg-slate-950 border-t border-slate-900 relative font-sans" id="pricing">
      {/* Background radial spots */}
      <div className="absolute top-[30%] right-[-10%] w-80 h-80 rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs text-blue-400 font-semibold tracking-wider uppercase">PRICING PLANS</span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mt-3 mb-4 tracking-tight">
            Simple, Transparent, Value-Driven Pricing
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Choose a curated package below or get in touch for a completely bespoke estimate. No hidden fees, clear milestones, and payments calculated in stable USD.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-5xl lg:max-w-none mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`relative rounded-3xl p-8 flex flex-col justify-between border transition-all duration-300 ${
                pkg.popular
                  ? 'bg-slate-900 border-blue-500 shadow-2xl scale-102 lg:scale-105 z-10 glow-accent'
                  : 'bg-slate-900/40 border-slate-900 hover:border-slate-800'
              }`}
              id={`pricing-card-${pkg.name.toLowerCase().replace(' ', '-')}`}
            >
              {/* Popular ribbon */}
              {pkg.popular && (
                <span className="absolute -top-3.5 right-6 inline-flex items-center space-x-1 py-1 px-3.5 rounded-full bg-blue-500 text-white text-[10px] font-bold font-mono tracking-wider uppercase shadow">
                  <Sparkles size={10} className="fill-white" />
                  <span>MOST POPULAR</span>
                </span>
              )}

              {/* Package Header */}
              <div>
                <h3 className="font-display font-bold text-xl text-white mb-2">{pkg.name}</h3>
                <p className="text-slate-400 text-xs sm:text-sm mb-6 leading-relaxed min-h-12">
                  {pkg.description}
                </p>

                {/* Price */}
                <div className="flex items-baseline mb-8">
                  <span className="text-4xl sm:text-5xl font-display font-extrabold text-white">
                    {pkg.price}
                  </span>
                  {pkg.price !== 'Custom' && (
                    <span className="text-slate-400 text-sm font-mono ml-2">USD</span>
                  )}
                </div>

                <div className="w-full h-px bg-slate-800/80 mb-8" />

                {/* Feature List */}
                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-300">
                      <Check size={16} className="text-blue-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-6 border-t border-slate-800/60 mt-auto">
                <a
                  href={pkg.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center space-x-2.5 w-full py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold shadow-lg hover:scale-102 transition-all duration-300 active:scale-98 cursor-pointer ${
                    pkg.popular
                      ? 'bg-blue-600 hover:bg-blue-500 text-white'
                      : 'bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-200'
                  }`}
                  id={`pricing-btn-${pkg.name.toLowerCase().replace(' ', '-')}`}
                >
                  <MessageSquare size={16} />
                  <span>Get Started on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Currency disclaimer */}
        <div className="text-center mt-12">
          <p className="text-xs text-slate-500 font-mono inline-flex items-center gap-1.5 justify-center">
            <ShieldCheck size={12} className="text-emerald-400" />
            Zimbabwe local transaction parameters applied. Standard payments structured securely through structured milestones.
          </p>
        </div>

      </div>
    </section>
  );
}
