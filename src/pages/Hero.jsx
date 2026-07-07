import React, { useState } from 'react';

export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const clients = [
    { name: 'Verizon', logo: 'https://images.unsplash.com/photo-1614680376593-902f74fa0d41?auto=format&fit=crop&w=100&h=40&q=80' }, // Placeholder for representation
    { name: 'Lenovo', logo: 'https://images.unsplash.com/photo-1614680376739-414d95ff43df?auto=format&fit=crop&w=100&h=40&q=80' },
    { name: 'Slack', logo: 'https://images.unsplash.com/photo-1614028674026-a65e31bfd27c?auto=format&fit=crop&w=100&h=40&q=80' },
    { name: 'YouTube', logo: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=100&h=40&q=80' },
    { name: 'Amazon', logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&w=100&h=40&q=80' },
    { name: 'Google', logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&w=100&h=40&q=80' },
    { name: 'Microsoft', logo: 'https://images.unsplash.com/photo-1625014618427-fbc980b974f5?auto=format&fit=crop&w=100&h=40&q=80' }
  ];

  return (
    <div className="min-h-screen bg-[#FBF7F4] text-[#2D2D2D] font-serif relative overflow-hidden selection:bg-[#7C3AED] selection:text-white">
      
      <header className="border-b border-[#EADED7] px-6 lg:px-16 py-5 flex items-center justify-between bg-[#FBF7F4]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="text-xl font-bold tracking-tight text-[#1A1A1A] font-sans">logo</div>
        <nav className="hidden md:flex items-center space-x-8 text-sm font-sans tracking-wide text-[#555555]">
          <a href="#home" className="hover:text-black font-semibold text-black transition-colors">Home</a>
          <a href="#about" className="hover:text-black transition-colors">About</a>
          <a href="#services" className="hover:text-black transition-colors">Services</a>
          <a href="#portfolio" className="hover:text-black transition-colors">portfolio</a>
          <a href="#blog" className="hover:text-black transition-colors">blog</a>
          <a href="#contact" className="hover:text-black transition-colors">contact</a>
        </nav>

        <div className="hidden md:block">
          <button className="bg-[#1A1A1A] text-white text-xs font-sans px-5 py-2.5 rounded-full hover:bg-black transition-all transform hover:scale-105 shadow-md">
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

      {isMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-[#FBF7F4] border-b border-[#EADED7] z-40 p-6 flex flex-col space-y-4 font-sans animate-fadeIn">
          <a href="#home" className="text-lg text-black font-medium">Home</a>
          <a href="#about" className="text-lg text-[#555555]">About</a>
          <a href="#services" className="text-lg text-[#555555]">Services</a>
          <a href="#portfolio" className="text-lg text-[#555555]">Portfolio</a>
          <a href="#blog" className="text-lg text-[#555555]">Blog</a>
          <a href="#contact" className="text-lg text-[#555555]">Contact</a>
          <button className="bg-[#1A1A1A] text-white text-sm py-3 rounded-full w-full">
            let's Connect
          </button>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-6 lg:px-16 pt-12 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative">
        
        <div className="lg:col-span-7 flex flex-col space-y-6 z-10">
          <div className="flex items-center space-x-3 text-sm tracking-wider font-sans font-semibold text-[#1A1A1A]">
            <span className="w-6 h-[1px] bg-[#1A1A1A]"></span>
            <span>Portf́lio</span>
          </div>

          <h1 className="text-start text-5xl md:text-7xl lg:text-8xl tracking-tight text-[#1A1A1A] leading-[1.05] font-normal">
            Loujain <br />
            Muhammed
          </h1>

          <p className="text-start text-base md:text-lg text-[#555555] font-sans max-w-xl leading-relaxed">
            Welcome to 'Designing where innovation knows no bounds. With a passion for pushing the boundaries of UI/UX design.
          </p>

          <div className="relative inline-block self-start mt-4 group">
            <div className="border border-amber-600 bg-white px-6 py-4 md:px-10 md:py-6 relative">
              <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border border-amber-600"></div>
              <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border border-amber-600"></div>
              <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border border-amber-600"></div>
              <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border border-amber-600"></div>
              
              <span className="text-start text-3xl md:text-5xl font-sans tracking-tight text-[#1A1A1A] block">
                UI-UX Designer
              </span>
            </div>
          </div>

          <div className="pt-4">
            <button className="flex bg-[#121212] text-white font-sans text-sm px-8 py-4 rounded-full shadow-lg hover:bg-black transition-all transform hover:-translate-y-0.5">
              Become a Client
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative flex justify-center lg:justify-end items-center mt-8 lg:mt-0">
          
          <div className="absolute left-0 top-1/3 lg:-left-12 z-20 hidden md:block">
            <div className="relative w-24 h-24 flex items-center justify-center animate-[spin_20s_linear_infinite]">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                <text className="text-[9.5px] uppercase tracking-[0.18em] fill-[#555555] font-sans">
                  <textPath href="#circlePath">
                    consctetur dolor sit amet, lorem ipsum •
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-amber-500 text-sm">❤️</div>
            </div>
          </div>

          <div className="relative w-72 h-96 sm:w-80 sm:h-[430px] md:w-[400px] md:h-[480px] rounded-t-full border border-[#EADED7] bg-gradient-to-b from-[#F2ECE7] to-transparent p-3 shadow-inner">
            <div className="w-full h-full rounded-t-full overflow-hidden border border-[#EADED7]">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600" 
                alt="Loujain Muhammed Profile portrait" 
                className="w-full h-full object-cover object-center scale-105 grayscale-[15%] contrast-[105%]"
              />
            </div>

            <div className="absolute top-10 -right-4 z-20">
              <button className="bg-white text-black text-xs font-sans py-2.5 px-4 rounded-full border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-neutral-50 transition-all">
                Let's Connect
              </button>
            </div>

            <div className="absolute bottom-6 -left-6 md:-left-16 bg-white border border-black p-4 rounded-xl max-w-[240px] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-20 font-sans">
              <p className="text-[11px] leading-relaxed text-[#2D2D2D]">
                "Working with Randa for our UI/UX design needs was an absolute game-changer for our project."
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-[#EADED7] bg-[#FBF7F4] py-10 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-2 text-xs font-sans tracking-wider text-[#555555] mb-6 uppercase font-semibold">
            <span className="w-4 h-[1px] bg-[#555555]"></span>
            <span>+240 satisfied clients</span>
          </div>
          
          <div className="flex flex-wrap items-center justify-between gap-6 md:gap-8 opacity-60 grayscale contrast-200">
            {clients.map((client, i) => (
              <span key={i} className="text-lg md:text-xl font-sans tracking-tighter text-black font-bold hover:opacity-100 transition-opacity cursor-pointer">
                {client.name.toLowerCase()}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}