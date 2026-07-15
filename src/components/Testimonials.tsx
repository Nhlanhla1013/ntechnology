import React from 'react';
import { motion } from 'motion/react';
import { Star, MessageSquare } from 'lucide-react';
import { Testimonial } from '../types';

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      id: 'tinashe',
      name: 'Tinashe Moyo',
      role: 'Founder & CEO',
      company: 'Bulawayo Fresh Express',
      quote: 'Mr Ndlovu rebuilt our entire delivery catalog. The offline caching is incredible—our clients are placing fresh orders without continuous internet usage, preserving expensive mobile bundles! Simply outstanding.',
      rating: 5
    },
    {
      id: 'sarah',
      name: 'Sarah Jenkins',
      role: 'Operations Director',
      company: 'Matobo Eco-Tours',
      quote: 'Exceptional remote communication. Daily updates via our dedicated WhatsApp thread made us feel entirely secure. Our direct bookings increased by 140% within weeks of launching our new site.',
      rating: 5
    },
    {
      id: 'sibanda',
      name: 'Advocate M. Sibanda',
      role: 'Senior Partner',
      company: 'Sibanda & Associates',
      quote: 'An absolute master of modern web typography and clean layouts. He structured our corporate portal perfectly. He is highly professional, approachable, and delivered everything right on schedule.',
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-slate-950 border-t border-slate-900 relative font-sans" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs text-blue-400 font-semibold tracking-wider uppercase">CLIENT SUCCESS</span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mt-3 mb-4 tracking-tight">
            What Our Clients Say
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            I build long-term trust through reliable results. Read feedback from local businesses and remote startups who hired Mr N. Ndlovu.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="p-8 rounded-2xl bg-slate-900/20 border border-slate-900 hover:border-slate-800/80 hover:bg-slate-900/50 transition-all duration-300 flex flex-col justify-between glow-accent relative"
              id={`testimonial-card-${test.id}`}
            >
              {/* Star Rating */}
              <div>
                <div className="flex items-center space-x-1 mb-6 text-amber-400">
                  {Array.from({ length: test.rating }).map((_, rIdx) => (
                    <Star key={rIdx} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-8 italic">
                  "{test.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-slate-900 flex items-center space-x-3">
                <div className="w-9 h-9 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-300 font-display font-bold text-xs">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">{test.name}</h4>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {test.role}, <span className="text-slate-400">{test.company}</span>
                  </p>
                </div>
              </div>

              {/* Decorative quotation mark */}
              <span className="absolute bottom-6 right-8 font-serif text-6xl text-slate-800/20 select-none pointer-events-none">”</span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
