import { useState } from 'react'
import './App.css'
import Hero from './pages/Hero'
import ProjectsSection from './pages/ProjectsSection'
import SkillsSection from './pages/SkillsSection'
import ServicesSection from './pages/ServicesSection'
import TestimonialsSection from './pages/TestimonialsSection'
import ContactFooter from './pages/ContactFooter'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavigation = (e, targetId) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    // FIX 1: Changed 'overflow-hidden' to 'overflow-x-hidden' so sticky functions natively
    <div className="min-h-screen bg-[#FBF7F4] text-[#2D2D2D] font-serif relative overflow-x-hidden selection:bg-[#7C3AED] selection:text-white scroll-smooth">
      
      {/* FIX 2: Upgraded from 'sticky' to 'fixed w-full left-0' to guarantee it remains locked over all elements */}
      <header className="fixed top-0 left-0 w-full border-b border-[#EADED7] px-6 lg:px-16 py-5 flex items-center justify-between bg-[#FBF7F4]/90 backdrop-blur-md z-50">
        <div className="text-xl font-bold tracking-tight text-[#1A1A1A] font-sans">logo</div>
        
        <nav className="hidden md:flex items-center space-x-8 text-sm font-sans tracking-wide text-[#555555]">
          <a href="#home" onClick={(e) => handleNavigation(e, 'home')} className="hover:text-black font-semibold text-black transition-colors">Home</a>
          <a href="#portfolio" onClick={(e) => handleNavigation(e, 'portfolio')} className="hover:text-black transition-colors">Portfolio</a>
          <a href="#about" onClick={(e) => handleNavigation(e, 'about')} className="hover:text-black transition-colors">About</a>
          <a href="#services" onClick={(e) => handleNavigation(e, 'services')} className="hover:text-black transition-colors">Services</a>
          <a href="#blog" onClick={(e) => handleNavigation(e, 'blog')} className="hover:text-black transition-colors">Blog</a>
          <a href="#contact" onClick={(e) => handleNavigation(e, 'contact')} className="hover:text-black transition-colors">Contact</a>
        </nav>

        <div className="hidden md:block">
          <button onClick={(e) => handleNavigation(e, 'contact')} className="bg-[#1A1A1A] text-white text-xs font-sans px-5 py-2.5 rounded-full hover:bg-black transition-all transform hover:scale-105 shadow-md">
            let's Connect
          </button>
        </div>

        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-[#1A1A1A] focus:outline-none"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
            )}
          </svg>
        </button>
      </header>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-[#FBF7F4] border-b border-[#EADED7] z-50 p-6 flex flex-col space-y-4 font-sans animate-fadeIn">
          <a href="#home" onClick={(e) => handleNavigation(e, 'home')} className="text-lg text-black font-medium">Home</a>
          <a href="#portfolio" onClick={(e) => handleNavigation(e, 'portfolio')} className="text-lg text-[#555555]">Portfolio</a>
          <a href="#about" onClick={(e) => handleNavigation(e, 'about')} className="text-lg text-[#555555]">About</a>
          <a href="#services" onClick={(e) => handleNavigation(e, 'services')} className="text-lg text-[#555555]">Services</a>
          <a href="#blog" onClick={(e) => handleNavigation(e, 'blog')} className="text-lg text-[#555555]">Blog</a>
          <a href="#contact" onClick={(e) => handleNavigation(e, 'contact')} className="text-lg text-[#555555]">Contact</a>
          <button onClick={(e) => handleNavigation(e, 'contact')} className="bg-[#1A1A1A] text-white text-sm py-3 rounded-full w-full">
            let's Connect
          </button>
        </div>
      )}

      {/* --- PAGE CONTENT SECTIONS --- */}
      {/* Added pt-20 padding-top to the content container so the fixed header doesn't cover up your top hero text */}
      <div className="pt-20">
        <Hero />
        
        <section id="portfolio">
          <ProjectsSection />
        </section>

        <section id="about">
          <SkillsSection />
        </section>

        <section id="services">
          <ServicesSection />
        </section>

        <section id="blog">
          <TestimonialsSection />
        </section>

        <section id="contact">
          <ContactFooter />
        </section>
      </div>
    </div>
  )
}

export default App