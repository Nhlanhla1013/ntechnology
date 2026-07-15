/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import AboutMe from './components/AboutMe';
import Process from './components/Process';
import Pricing from './components/Pricing';
import TechStack from './components/TechStack';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased overflow-x-hidden selection:bg-blue-500/30 selection:text-white">
      {/* Sticky header navigation */}
      <Header />
      
      <main>
        {/* Hero visual entry */}
        <Hero />
        
        {/* Core Services panel */}
        <Services />
        
        {/* Portfolio mockup browsers */}
        <Portfolio />
        
        {/* About Mr Ndlovu biography & JSON card */}
        <AboutMe />
        
        {/* Project progress pipeline */}
        <Process />
        
        {/* Tiered packages catalogs */}
        <Pricing />
        
        {/* Developer Tech Matrix */}
        <TechStack />
        
        {/* Satisfied Client reviews */}
        <Testimonials />
        
        {/* Dual action Contact section */}
        <Contact />
      </main>
      
      {/* Footer copyright & credentials */}
      <Footer />
      
      {/* Universal Floating WhatsApp trigger */}
      <FloatingWhatsApp />
    </div>
  );
}
