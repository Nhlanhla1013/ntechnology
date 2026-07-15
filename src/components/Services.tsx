import React from 'react';
import { motion } from 'motion/react';
import { Monitor, Server, ShoppingCart, Zap, Shield, Search, MessageSquare } from 'lucide-react';
import { Service } from '../types';

export default function Services() {
  const services: Service[] = [
    {
      id: 'web-design',
      title: 'Custom Website Design',
      description: 'Stunning, bespoke designs crafted from scratch. Every design is modern, clean, aligned with your brand, and fully responsive so it looks pristine on smartphones, tablets, and desktops.',
      iconName: 'Monitor',
      whatsappUrl: 'https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%27m%20interested%20in%20a%20Custom%20Website%20Design%20for%20my%20business.%20I%27d%20like%20to%20get%20more%20details!'
    },
    {
      id: 'web-app',
      title: 'Web App Development',
      description: 'Fully interactive, stateful web applications built with React, Node, and TypeScript. Replaces manual excel operations with efficient automation, booking systems, or SaaS panels.',
      iconName: 'Server',
      whatsappUrl: 'https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%27m%20interested%20in%20Web%20App%20Development%20services.%20Let%27s%20discuss%20my%20project%20needs!'
    },
    {
      id: 'ecommerce',
      title: 'E-commerce Development',
      description: 'Secure, high-converting online stores. Built with local and international payment integrations (Cash on Delivery, card portals), seamless inventory management, and fast-loading checkout flows.',
      iconName: 'ShoppingCart',
      whatsappUrl: 'https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%27m%20interested%20in%20building%20an%20E-commerce%20Store%20with%20payment%20integrations.%20Tell%20me%20more!'
    },
    {
      id: 'speed-opt',
      title: 'Speed Optimization & Redesigns',
      description: 'Don\'t lose clients to slow-loading pages. We overhaul existing websites to optimize image assets, remove bloat, and boost speeds—critical for clients using mobile data bundles in Zimbabwe.',
      iconName: 'Zap',
      whatsappUrl: 'https://wa.me/263776065264?text=Hi%20Ntechnology,%20my%20current%20website%20is%20slow.%20I%27d%20like%20to%20discuss%20Website%20Redesign%20%26%20Speed%20Optimization!'
    },
    {
      id: 'maintenance',
      title: 'Maintenance & Support',
      description: 'Peace of mind with monthly security updates, automated daily backups, content updates, and swift bug fixes. Keep your digital asset secure and running at peak performance around the clock.',
      iconName: 'Shield',
      whatsappUrl: 'https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%27m%20interested%20in%20your%20Website%20Maintenance%20%26%20Support%20packages.'
    },
    {
      id: 'seo-audit',
      title: 'Local SEO & Audits',
      description: 'Increase your visibility on Google Search. We structure your code and content for local search queries (e.g. "services Bulawayo"), setting up meta schemas and maps indexing for maximum reach.',
      iconName: 'Search',
      whatsappUrl: 'https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%27m%20interested%20in%20an%20SEO%20Audit%20and%20ranking%20my%20business%20higher%20on%20Google!'
    }
  ];

  // Helper to render lucide icon by name
  const renderIcon = (name: string) => {
    const props = { className: "w-6 h-6 text-blue-500", strokeWidth: 1.8 };
    switch (name) {
      case 'Monitor': return <Monitor {...props} />;
      case 'Server': return <Server {...props} />;
      case 'ShoppingCart': return <ShoppingCart {...props} />;
      case 'Zap': return <Zap {...props} />;
      case 'Shield': return <Shield {...props} />;
      case 'Search': return <Search {...props} />;
      default: return <Monitor {...props} />;
    }
  };

  return (
    <section className="py-24 bg-slate-950 border-t border-slate-900 relative font-sans" id="services">
      {/* Subtle decorations */}
      <div className="absolute top-[40%] right-[-10%] w-72 h-72 rounded-full bg-blue-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mb-4 tracking-tight">
            Comprehensive Web Solutions
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Ntechnology specializes in end-to-end web services, ensuring your digital footprint is clean, reliable, and geared for conversions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-slate-900/40 border border-slate-900 hover:border-slate-800 hover:bg-slate-900/80 transition-all duration-300 flex flex-col justify-between glow-accent"
              id={`service-card-${service.id}`}
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center mb-6 group-hover:bg-blue-950/40 group-hover:scale-105 transition-all duration-300">
                  {renderIcon(service.iconName)}
                </div>
                <h3 className="font-display font-semibold text-xl text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-900">
                <a
                  href={service.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors group/link cursor-pointer"
                  id={`service-whatsapp-link-${service.id}`}
                >
                  <MessageSquare size={14} className="group-hover/link:scale-110 transition-transform" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
