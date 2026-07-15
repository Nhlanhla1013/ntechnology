import React from 'react';
import { motion } from 'motion/react';
import { Award, ShieldCheck, Heart, User, CheckCircle2 } from 'lucide-react';

export default function AboutMe() {
  const profileDetails = {
    name: 'Mr N. Ndlovu',
    role: 'Founder & Web Engineer',
    location: 'Bulawayo, Zimbabwe',
    experience: '5+ Years Professional Development',
    focus: ['Performant React SPAs', 'Fullstack Web Apps', 'SEO & Speed Optimization'],
    values: ['Approachable WhatsApp Support', 'Zero Bloat Code', 'Data-Conscious Bundling']
  };

  const differentiators = [
    {
      title: "Data & Speed Optimization",
      description: "In Zimbabwe, internet cost and coverage can limit business reach. We optimize every image, bundle assets tightly, and support caching so your site loads instantly on mobile data bundles.",
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />
    },
    {
      title: "Approachable, Instant Support",
      description: "We bypass rigid client tickets. Ntechnology operates natively on WhatsApp, providing swift daily progress reports, immediate updates, and instant answering.",
      icon: <Award className="w-5 h-5 text-blue-400" />
    },
    {
      title: "Tailored SEO for Local Searches",
      description: "We don't just build; we make sure you are found. Ntechnology crafts indexable content structures targeting local Bulawayo & Zimbabwean keywords to secure top ranks on Google.",
      icon: <Heart className="w-5 h-5 text-pink-400" />
    }
  ];

  return (
    <section className="py-24 bg-slate-950 border-t border-slate-900 relative font-sans" id="about">
      {/* Background radial spots */}
      <div className="absolute bottom-[10%] left-[-10%] w-72 h-72 rounded-full bg-blue-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Bio Info */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center space-x-2 py-1 px-3 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono mb-6">
              <User size={12} />
              <span>Meet Mr N. Ndlovu</span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mb-6 tracking-tight leading-tight">
              A Passion for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">High-Performance</span> Engineering
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              Hello! I'm **Mr N. Ndlovu**, a Bulawayo-based full-stack web developer and the founder of **Ntechnology**. For over half a decade, I have built tailored digital interfaces that help businesses command attention online, generate leads, and operate with maximum efficiency.
            </p>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
              At Ntechnology, my approach is centered on **reliability, clarity, and performance**. Whether you are a startup in Bulawayo needing your very first landing page, or an international client looking to redesign a bloated platform, I engineer custom code with meticulous attention to detail.
            </p>

            {/* Core highlights list */}
            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-300">Why Work with Ntechnology?</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start space-x-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-300 font-medium">Bespoke UI, No Cookie-Cutter Templates</span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-300 font-medium">100% Mobile-Responsive Flow</span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-300 font-medium">Optimized for Low-Bandwidth Devices</span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-300 font-medium">Direct Developer WhatsApp Communication</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Spec Editor Preview */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-slate-800 bg-slate-900/60 p-1 shadow-2xl relative glow-accent"
              id="about-spec-editor"
            >
              {/* Header circles */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-950/80 rounded-t-2xl border-b border-slate-900/60 select-none">
                <div className="flex space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </div>
                <span className="text-[10px] text-slate-500 font-mono tracking-wide">ndlovu-specs.json</span>
                <div className="w-10" />
              </div>

              {/* Code Area */}
              <div className="p-6 font-mono text-[11px] sm:text-xs leading-relaxed text-slate-300 overflow-x-auto no-scrollbar bg-slate-950/40 rounded-b-2xl">
                <p className="text-slate-500 select-none">// Self-documenting developer specifications</p>
                <p className="text-slate-300">{`{`}</p>
                <p className="pl-4">
                  <span className="text-pink-400">"developer"</span>: <span className="text-emerald-300">"{profileDetails.name}"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-pink-400">"role"</span>: <span className="text-emerald-300">"{profileDetails.role}"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-pink-400">"location"</span>: <span className="text-emerald-300">"{profileDetails.location}"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-pink-400">"experience"</span>: <span className="text-emerald-300">"{profileDetails.experience}"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-pink-400">"coreFocus"</span>: <span className="text-slate-300">[</span>
                </p>
                {profileDetails.focus.map((item, idx) => (
                  <p className="pl-8" key={idx}>
                    <span className="text-blue-300">"{item}"</span>{idx < profileDetails.focus.length - 1 ? ',' : ''}
                  </p>
                ))}
                <p className="pl-4">
                  <span className="text-slate-300">],</span>
                </p>
                <p className="pl-4">
                  <span className="text-pink-400">"designValues"</span>: <span className="text-slate-300">[</span>
                </p>
                {profileDetails.values.map((item, idx) => (
                  <p className="pl-8" key={idx}>
                    <span className="text-emerald-400">"{item}"</span>{idx < profileDetails.values.length - 1 ? ',' : ''}
                  </p>
                ))}
                <p className="pl-4">
                  <span className="text-slate-300">]</span>
                </p>
                <p className="text-slate-300">{`}`}</p>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Differentiators Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-slate-900">
          {differentiators.map((diff, index) => (
            <div key={index} className="flex flex-col space-y-3" id={`diff-card-${index}`}>
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shadow">
                {diff.icon}
              </div>
              <h3 className="font-display font-semibold text-lg text-white">
                {diff.title}
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                {diff.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
