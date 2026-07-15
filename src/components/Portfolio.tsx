import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, MessageSquare, ArrowUpRight, Search, Trees, Compass, ShoppingBasket, ChartBar, Landmark, GraduationCap } from 'lucide-react';
import { Project } from '../types';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'E-commerce', 'Web Apps', 'Business'];

  const projects: Project[] = [
    {
      id: 'matopo-lodge',
      name: 'Matopo Eco-Lodge',
      category: 'Business',
      description: 'A luxurious booking and marketing website for a premium safari lodge located in the iconic Matobo Hills, Zimbabwe.',
      techStack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      result: 'Boosted direct mobile bookings by 140% and maintained a 99/100 Lighthouse performance score.',
      liveUrl: 'https://matopo-lodge.example.com',
      whatsappUrl: 'https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%27m%20inquiring%20about%20a%20project%20similar%20to%20Matopo%20Eco-Lodge!',
      mockupType: 'booking',
      primaryColor: '#059669' // Emerald
    },
    {
      id: 'byo-fresh',
      name: 'Bulawayo Fresh Express',
      category: 'E-commerce',
      description: 'A data-optimized, offline-friendly grocery delivery app serving Bulawayo residents with real-time stock updates.',
      techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
      result: 'Enabled fast order flow with cached product listings for low-bandwidth users on mobile data packages.',
      liveUrl: 'https://byo-fresh.example.com',
      whatsappUrl: 'https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%27m%20inquiring%20about%20a%20project%20similar%20to%20Bulawayo%20Fresh%20Express!',
      mockupType: 'ecommerce',
      primaryColor: '#F59E0B' // Amber
    },
    {
      id: 'zimgold-analytics',
      name: 'ZimGold Agri-Analytics',
      category: 'Web Apps',
      description: 'An interactive real-time export tracking and crop metrics dashboard for an agricultural exporter.',
      techStack: ['React', 'Tailwind CSS', 'D3.js', 'Recharts'],
      result: 'Replaced manual spreadsheets, cutting export reporting times down from 4 days to immediate visual generation.',
      liveUrl: 'https://zimgold-dash.example.com',
      whatsappUrl: 'https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%27m%20inquiring%20about%20a%20project%20similar%20to%20ZimGold%20Agri-Analytics!',
      mockupType: 'analytics',
      primaryColor: '#3B82F6' // Blue
    },
    {
      id: 'ndlovu-legal',
      name: 'Ndlovu & Partners Legal',
      category: 'Business',
      description: 'An elite, high-end professional portfolio and appointment scheduling platform for a top-tier law firm.',
      techStack: ['React', 'Vite', 'Tailwind CSS', 'Headless CMS'],
      result: 'Established an immaculate, high-trust digital presence with automated calendar booking integration.',
      liveUrl: 'https://ndlovu-legal.example.com',
      whatsappUrl: 'https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%27m%20inquiring%20about%20a%20project%20similar%20to%20Ndlovu%20%26%20Partners%20Legal!',
      mockupType: 'portfolio',
      primaryColor: '#8B5CF6' // Purple
    },
    {
      id: 'eduzim-hub',
      name: 'EduZim Learning Hub',
      category: 'Web Apps',
      description: 'An educational progressive web app (PWA) facilitating learning modules with complete offline functionality.',
      techStack: ['Vite', 'React', 'Service Workers', 'SQLite'],
      result: 'Loads 100% offline, allowing students to learn without consuming mobile data continuously.',
      liveUrl: 'https://eduzim.example.com',
      whatsappUrl: 'https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%27m%20inquiring%20about%20a%20project%20similar%20to%20EduZim%20Learning%20Hub!',
      mockupType: 'saas',
      primaryColor: '#EC4899' // Pink
    }
  ];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  // Helper to render customized interactive CSS app views inside the browser frame
  const renderBrowserContent = (project: Project) => {
    switch (project.mockupType) {
      case 'booking':
        return (
          <div className="h-full bg-slate-900 text-slate-100 flex flex-col p-4 font-sans select-none justify-between relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] font-bold tracking-wider text-emerald-400 font-display flex items-center gap-1">
                <Trees size={8} /> MATOBO ECO-LODGE
              </span>
              <span className="text-[7px] bg-emerald-500/20 text-emerald-300 py-0.5 px-1.5 rounded-full font-mono">AVAILABLE</span>
            </div>
            
            <div className="my-auto text-center py-2 relative z-10">
              <h4 className="text-[14px] font-display font-bold leading-tight mb-1">Untamed Luxury Awaits</h4>
              <p className="text-[8px] text-slate-400 max-w-[180px] mx-auto mb-2">Experience the spiritual majesty of Matobo Hills, Zimbabwe.</p>
              
              <div className="bg-slate-800/80 border border-slate-700/50 rounded-lg p-2 max-w-[170px] mx-auto flex items-center justify-between">
                <div className="text-left">
                  <p className="text-[6px] text-slate-400">CHECK-IN</p>
                  <p className="text-[8px] font-bold font-mono">18 JUL 26</p>
                </div>
                <div className="h-4 w-px bg-slate-700" />
                <div className="text-left">
                  <p className="text-[6px] text-slate-400 font-sans">GUESTS</p>
                  <p className="text-[8px] font-bold font-mono">2 ADULTS</p>
                </div>
                <button className="bg-emerald-600 hover:bg-emerald-500 text-white text-[7px] font-bold py-1 px-2.5 rounded-md cursor-pointer">
                  SEARCH
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-[7px] text-slate-500 border-t border-slate-800 pt-2 font-mono">
              <span>99 Performance Score</span>
              <span className="flex items-center gap-0.5"><Compass size={7} /> Matobo Hills, BYO</span>
            </div>
            {/* Background absolute abstract art representing Matobo Hills */}
            <div className="absolute -bottom-4 right-0 left-0 h-10 bg-gradient-to-t from-emerald-950/40 to-transparent flex items-end justify-center pointer-events-none">
              <div className="w-16 h-8 bg-emerald-900/15 rounded-t-full transform translate-y-2 translate-x-2 blur-xs" />
              <div className="w-20 h-12 bg-emerald-900/10 rounded-t-full transform translate-y-3 -translate-x-3 blur-xs" />
            </div>
          </div>
        );

      case 'ecommerce':
        return (
          <div className="h-full bg-slate-900 text-slate-100 flex flex-col p-4 font-sans select-none justify-between relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] font-bold tracking-wider text-amber-500 flex items-center gap-1 font-display">
                <ShoppingBasket size={10} /> BYO FRESH
              </span>
              <span className="text-[7px] bg-amber-500/20 text-amber-300 py-0.5 px-1.5 rounded-full font-mono font-medium">USD PORTAL</span>
            </div>

            <div className="grid grid-cols-2 gap-2 my-auto">
              <div className="bg-slate-800/50 border border-slate-700/30 rounded-lg p-2 flex flex-col items-center">
                <div className="w-6 h-6 rounded bg-amber-500/10 flex items-center justify-center text-[10px] mb-1">🍎</div>
                <p className="text-[7px] font-medium font-sans">Fresh Red Apples</p>
                <p className="text-[8px] font-mono text-amber-400 font-bold mt-0.5">$1.50 / kg</p>
                <button className="w-full bg-amber-500 text-slate-950 text-[6px] font-bold py-0.5 mt-1.5 rounded-md cursor-pointer">ADD</button>
              </div>

              <div className="bg-slate-800/50 border border-slate-700/30 rounded-lg p-2 flex flex-col items-center">
                <div className="w-6 h-6 rounded bg-amber-500/10 flex items-center justify-center text-[10px] mb-1">🥦</div>
                <p className="text-[7px] font-medium">Fresh Broccoli</p>
                <p className="text-[8px] font-mono text-amber-400 font-bold mt-0.5">$1.80 / head</p>
                <button className="w-full bg-amber-500 text-slate-950 text-[6px] font-bold py-0.5 mt-1.5 rounded-md cursor-pointer">ADD</button>
              </div>
            </div>

            <div className="flex items-center justify-between text-[7px] text-slate-500 border-t border-slate-800 pt-2">
              <span className="font-mono">Cache-optimized (Offline OK)</span>
              <span className="text-amber-500 font-semibold font-mono">CART: 2 items</span>
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="h-full bg-slate-900 text-slate-100 flex flex-col p-4 font-sans select-none justify-between relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] font-bold tracking-wider text-blue-400 flex items-center gap-1 font-display">
                <ChartBar size={10} /> ZIMGOLD ANALYTICS
              </span>
              <span className="text-[7px] bg-blue-500/20 text-blue-300 py-0.5 px-1.5 rounded-full font-mono">LIVE FEED</span>
            </div>

            <div className="my-auto flex flex-col space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[6px] text-slate-400">TOTAL EXPORT REVENUE</p>
                  <p className="text-[12px] font-mono font-bold text-blue-400">$248,390.00 <span className="text-emerald-400 text-[6px] font-medium">+14.2%</span></p>
                </div>
                <div className="text-right">
                  <p className="text-[6px] text-slate-400 font-sans">LATEST HARVEST</p>
                  <p className="text-[8px] font-bold font-mono">82,490 TONS</p>
                </div>
              </div>

              {/* Faux Chart SVG */}
              <div className="h-14 w-full flex items-end space-x-1.5 pt-2 border-b border-l border-slate-800 px-1">
                <div className="w-full bg-slate-800 h-6 rounded-t-xs" />
                <div className="w-full bg-slate-800 h-9 rounded-t-xs" />
                <div className="w-full bg-blue-500/50 h-10 rounded-t-xs" />
                <div className="w-full bg-blue-500 h-14 rounded-t-xs" />
                <div className="w-full bg-blue-400 h-12 rounded-t-xs" />
              </div>
            </div>

            <div className="flex items-center justify-between text-[7px] text-slate-500 pt-2 border-t border-slate-800">
              <span className="font-mono">Bulawayo Head Office</span>
              <span className="text-slate-400 font-mono">Updated: 1m ago</span>
            </div>
          </div>
        );

      case 'portfolio':
        return (
          <div className="h-full bg-slate-900 text-slate-100 flex flex-col p-4 font-sans select-none justify-between relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] font-bold tracking-wider text-violet-400 flex items-center gap-1 font-display">
                <Landmark size={10} /> NDLOVU & PARTNERS
              </span>
              <span className="text-[7px] bg-violet-500/20 text-violet-300 py-0.5 px-1.5 rounded-full font-mono">ESTABLISHED</span>
            </div>

            <div className="my-auto text-center py-2 relative z-10 flex flex-col items-center">
              <div className="w-4 h-4 rounded-full bg-violet-500/10 flex items-center justify-center mb-1 text-violet-400">⚖️</div>
              <h4 className="text-[12px] font-display font-medium text-slate-200">Legal Excellence Since 2012</h4>
              <p className="text-[6px] text-slate-400 tracking-wide mt-0.5">HIGH-TRUST LITIGATION & CIVIL LAW</p>
              
              <button className="bg-violet-600 hover:bg-violet-500 text-white text-[7px] font-semibold py-1 px-3 mt-3 rounded-sm tracking-wider cursor-pointer font-sans">
                BOOK CONSULTATION
              </button>
            </div>

            <div className="flex items-center justify-between text-[7px] text-slate-500 pt-2 border-t border-slate-800">
              <span className="font-mono">Subtle Editorial Design</span>
              <span className="text-slate-400 font-mono">Byo & Harare Offices</span>
            </div>
          </div>
        );

      case 'saas':
        return (
          <div className="h-full bg-slate-900 text-slate-100 flex flex-col p-4 font-sans select-none justify-between relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] font-bold tracking-wider text-pink-500 flex items-center gap-1 font-display">
                <GraduationCap size={10} /> EDUZIM HUB
              </span>
              <span className="text-[7px] bg-pink-500/20 text-pink-300 py-0.5 px-1.5 rounded-full font-mono font-bold">100% OFFLINE</span>
            </div>

            <div className="my-auto space-y-2">
              <div className="bg-slate-800/40 border border-slate-700/30 rounded-lg p-2">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[8px] font-bold">Grade 11 Mathematics</span>
                  <span className="text-[6px] text-pink-400 font-semibold font-mono">ACTIVE MODULE</span>
                </div>
                <p className="text-[6px] text-slate-400 font-sans">Topic: Trigonometry & Circle Geometry</p>
                
                {/* Progress bar */}
                <div className="mt-2.5">
                  <div className="flex justify-between text-[6px] text-slate-400 font-mono mb-0.5">
                    <span>Progress</span>
                    <span>85%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-pink-500 h-full rounded-full" style={{ width: '85%' }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[7px] text-slate-500 pt-2 border-t border-slate-800">
              <span className="font-mono">SQLite Local DB Sync</span>
              <span className="text-pink-400 font-mono">14 Lessons Cached</span>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <section className="py-24 bg-slate-950 relative border-t border-slate-900 font-sans" id="portfolio">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mb-4 tracking-tight">
              Featured Projects
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Explore custom websites and full-stack web applications designed by Mr N. Ndlovu. Engineered to resolve client struggles with speed, conversion, and data restrictions.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 md:self-end">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`py-2 px-4 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10'
                    : 'bg-slate-900 text-slate-400 border border-slate-800/80 hover:text-white hover:border-slate-700'
                }`}
                id={`filter-btn-${category.toLowerCase()}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group flex flex-col bg-slate-900/20 border border-slate-900 hover:border-slate-800 rounded-3xl overflow-hidden transition-all duration-300 hover:bg-slate-900/40 glow-accent"
                id={`project-card-${project.id}`}
              >
                {/* Browser Mockup Wrapper */}
                <div className="p-4 bg-slate-950/40 border-b border-slate-900/60">
                  <div className="rounded-2xl border border-slate-800 overflow-hidden bg-slate-950 shadow-2xl h-56 transition-all duration-500 group-hover:scale-[1.01] flex flex-col">
                    {/* Browser top-bar */}
                    <div className="bg-slate-900 border-b border-slate-800 px-4 py-2 flex items-center justify-between shrink-0">
                      <div className="flex space-x-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                      </div>
                      
                      {/* Address bar */}
                      <div className="bg-slate-950 border border-slate-800/60 rounded-md py-0.5 px-3 w-56 text-[8px] text-slate-500 font-mono text-center truncate select-none">
                        {project.liveUrl?.replace('https://', '')}
                      </div>

                      <div className="w-10 flex justify-end">
                        <ExternalLink size={10} className="text-slate-600" />
                      </div>
                    </div>

                    {/* Browser Window Viewport */}
                    <div className="flex-1 bg-slate-950 overflow-hidden">
                      {renderBrowserContent(project)}
                    </div>
                  </div>
                </div>

                {/* Content details */}
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-display font-bold text-2xl text-white group-hover:text-blue-400 transition-colors">
                        {project.name}
                      </h3>
                      <span className="text-[10px] font-mono tracking-wider font-semibold text-blue-400 bg-blue-500/10 py-1 px-2.5 rounded-full uppercase">
                        {project.category}
                      </span>
                    </div>

                    <p className="text-slate-300 text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Tech tag list */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack.map(tech => (
                        <span key={tech} className="text-[11px] font-mono font-medium text-slate-400 bg-slate-900/80 border border-slate-800 py-0.5 px-2 rounded-md">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Result quote card */}
                    <div className="bg-slate-900/60 border border-slate-800/40 rounded-2xl p-4 mb-8">
                      <p className="text-xs text-emerald-400 font-semibold font-mono mb-1 uppercase tracking-wider">Business Result</p>
                      <p className="text-xs text-slate-300 leading-relaxed italic">
                        "{project.result}"
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-900">
                    <a
                      href={project.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-xs font-bold text-[#25D366] hover:text-[#20ba56] transition-colors group/link cursor-pointer"
                      id={`project-whatsapp-btn-${project.id}`}
                    >
                      <MessageSquare size={14} />
                      <span>Enquire on WhatsApp</span>
                    </a>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
                      id={`project-live-btn-${project.id}`}
                    >
                      <span>Launch Demo</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
