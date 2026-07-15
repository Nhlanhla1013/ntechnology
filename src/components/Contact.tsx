import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle, MessageSquare, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'business',
    budget: '$300 - $600',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const whatsappUrl = "https://wa.me/263776065264?text=Hi%20Ntechnology,%20I%27d%20like%20to%20request%20a%20web%20development%20quote%20for%20a%20project!";

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please provide a valid email';
    }
    if (!formData.message.trim()) tempErrors.message = 'Please tell us a bit about your project';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate database write
    setTimeout(() => {
      // Save locally to localStorage as requested for client backup
      try {
        const existing = JSON.parse(localStorage.getItem('ntechnology_inquiries') || '[]');
        existing.push({
          ...formData,
          id: Date.now().toString(),
          date: new Date().toISOString()
        });
        localStorage.setItem('ntechnology_inquiries', JSON.stringify(existing));
      } catch (err) {
        console.error('Failed to save backup inquiry locally', err);
      }

      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        projectType: 'business',
        budget: '$300 - $600',
        message: ''
      });
    }, 1500);
  };

  return (
    <section className="py-24 bg-slate-950 border-t border-slate-900 relative font-sans" id="contact">
      <div className="absolute top-[40%] right-[-10%] w-72 h-72 rounded-full bg-blue-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs text-blue-400 font-semibold tracking-wider uppercase">GET IN TOUCH</span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mt-3 mb-4 tracking-tight">
            Let's Start Your Project
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Ready to scale your business with a professional, lightning-fast website? Contact Mr N. Ndlovu instantly via WhatsApp or leave a backup message using the form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="font-display font-bold text-2xl text-white mb-3">Instant Contact</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Skip the back-and-forth emails. Click the button below to text Mr Ndlovu directly on WhatsApp. We usually reply within minutes!
              </p>

              {/* Direct WhatsApp Callout Card */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 w-full p-5 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 hover:border-[#25D366] text-[#25D366] hover:bg-[#25D366]/20 transition-all duration-300 group cursor-pointer shadow-lg shadow-[#25D366]/5"
                id="contact-whatsapp-banner-cta"
              >
                {/* Inline custom WhatsApp SVG */}
                <svg viewBox="0 0 24 24" className="w-8 h-8 fill-[#25D366]">
                  <path d="M12.004 2C6.48 2 2 6.48 2 12c0 1.76.46 3.42 1.34 4.89L2 22l5.24-1.37c1.42.77 3.03 1.18 4.76 1.18 5.52 0 10-4.48 10-10S17.52 2 12.004 2zm6.6 14.12c-.27.76-1.35 1.39-1.9 1.45-.51.05-1.18.23-3.41-.7-2.23-.93-3.64-3.2-3.75-3.35-.11-.15-.9-1.2-1.02-2.54-.12-1.34.68-2 .92-2.24.2-.2.53-.32.84-.32.1 0 .2 0 .28.01.24.01.36.03.52.4.2.47.68 1.66.74 1.78.06.12.1.26.01.43-.09.18-.2.38-.34.55-.14.17-.3.35-.13.65.34.59.76 1.08 1.28 1.54.67.6 1.24.97 1.89 1.29.31.15.59.1.81-.13.23-.23.99-1.16 1.25-1.56.1-.15.2-.12.34-.07.14.05.88.42 1.03.49.15.07.25.1.29.17.04.07.04.41-.09 1.17z"/>
                </svg>
                <div className="text-left flex-1">
                  <p className="font-display font-bold text-base leading-tight text-white group-hover:text-[#25D366] transition-colors">Start WhatsApp Chat</p>
                  <p className="text-[11px] text-slate-400 font-mono mt-0.5">+263 77 606 5264 • Fast Replies</p>
                </div>
                <ArrowUpRight size={18} className="text-[#25D366] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>

            {/* Direct details card */}
            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-900 space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700/50 flex items-center justify-center text-blue-400 shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs font-mono font-bold uppercase text-slate-500 tracking-wider">CALL OR MESSAGE</p>
                  <a href="tel:+263776065264" className="text-sm sm:text-base font-semibold text-white hover:text-blue-400 transition-colors">
                    +263 77 606 5264
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700/50 flex items-center justify-center text-blue-400 shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs font-mono font-bold uppercase text-slate-500 tracking-wider">LOCATION</p>
                  <p className="text-sm sm:text-base font-semibold text-white">
                    Bulawayo, Zimbabwe
                  </p>
                  <p className="text-xs text-slate-400">Serving clients locally & worldwide remotely</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700/50 flex items-center justify-center text-blue-400 shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs font-mono font-bold uppercase text-slate-500 tracking-wider">EMAIL SUPPORT</p>
                  <p className="text-sm sm:text-base font-semibold text-white font-mono">
                    info@ntechnology.co.zw
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl relative glow-accent" id="contact-form-wrapper">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    id="backup-contact-form"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div>
                        <label htmlFor="name" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                          Your Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl py-3 px-4 text-sm text-slate-200 outline-none transition-all"
                          placeholder="e.g. Tinashe Moyo"
                        />
                        {errors.name && <p className="text-red-400 text-xs mt-1 font-mono">{errors.name}</p>}
                      </div>

                      {/* Email input */}
                      <div>
                        <label htmlFor="email" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                          Your Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl py-3 px-4 text-sm text-slate-200 outline-none transition-all"
                          placeholder="e.g. tinashe@example.com"
                        />
                        {errors.email && <p className="text-red-400 text-xs mt-1 font-mono">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Project selector */}
                      <div>
                        <label htmlFor="projectType" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                          Project Tier
                        </label>
                        <select
                          id="projectType"
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl py-3 px-4 text-sm text-slate-300 outline-none transition-all"
                        >
                          <option value="starter">Starter Landing ($250 USD)</option>
                          <option value="business">Business Growth ($550 USD)</option>
                          <option value="custom">Custom Web App (Quote)</option>
                        </select>
                      </div>

                      {/* Budget Selector */}
                      <div>
                        <label htmlFor="budget" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                          Estimated Budget (USD)
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl py-3 px-4 text-sm text-slate-300 outline-none transition-all"
                        >
                          <option value="Under $300">Under $300</option>
                          <option value="$300 - $600">$300 - $600</option>
                          <option value="$600 - $1,200">$600 - $1,200</option>
                          <option value="$1,200+">$1,200+</option>
                        </select>
                      </div>
                    </div>

                    {/* Message input */}
                    <div>
                      <label htmlFor="message" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                        Project Details / Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl py-3 px-4 text-sm text-slate-200 outline-none transition-all"
                        placeholder="Tell me about your business goals, target pages, payment gateway needs, and timeline..."
                      />
                      {errors.message && <p className="text-red-400 text-xs mt-1 font-mono">{errors.message}</p>}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-bold transition-all duration-300 shadow-lg shadow-blue-500/10 cursor-pointer"
                      id="submit-contact-form-btn"
                    >
                      <span>{isSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                      <Send size={16} />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12 flex flex-col items-center space-y-6"
                    id="contact-success-card"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                      <CheckCircle size={40} />
                    </div>
                    
                    <div>
                      <h4 className="text-2xl font-display font-bold text-white mb-2">Inquiry Saved Locally!</h4>
                      <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
                        Thank you for reaching out. Your message is securely cached. For an immediate reply, please click below to send it instantly via WhatsApp!
                      </p>
                    </div>

                    <a
                      href={`https://wa.me/263776065264?text=Hi%20Mr%20Ndlovu,%20I%20just%20filled%20out%20the%20contact%20form%20for%27${formData.projectType}%27%20and%20wanted%20to%20follow%20up!`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 py-3 px-6 rounded-xl bg-[#25D366] hover:bg-[#20ba56] text-white font-bold transition-colors cursor-pointer"
                      id="success-whatsapp-followup"
                    >
                      <MessageSquare size={16} />
                      <span>Ping instantly on WhatsApp</span>
                    </a>

                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-xs font-mono text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
                    >
                      ← Back to Form
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
