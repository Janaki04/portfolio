import React, { useState } from 'react';

export default function ServicesSection() {
  const [activeService, setActiveService] = useState('01');

  const services = [
    {
      id: '01',
      title: 'User Experience (UX)',
      description: 'A dedicated UI/UX designer passionate about creating captivating digital experiences. With a keen eye for detail and a love for problem-solving.',
      features: ['Persona', 'Persona', 'Persona', 'Persona']
    },
    {
      id: '02',
      title: 'Front-End Development',
      description: 'Bringing designs to life with clean, responsive, and semantic code optimized for performance and accessibility.',
      features: ['HTML5 & CSS3', 'React & Next.js', 'Tailwind CSS', 'Responsive Layouts']
    },
    {
      id: '03',
      title: 'User Experience (UX)', // Kept the repetitive title matching the image wireframe
      description: 'Deep dive user workflow testing, wireframing, interactive prototyping, and data-driven user research metrics.',
      features: ['Wireframes', 'Prototypes', 'User Testing', 'Heuristic Evaluation']
    },
    {
      id: '04',
      title: 'Website Optimization',
      description: 'Enhancing page speeds, Core Web Vitals score, modern clean assets delivery pipelines, and search engine findability rankings.',
      features: ['SEO Audit', 'Speed Optimization', 'Image Compression', 'Caching Setup']
    },
    {
      id: '05',
      title: 'User Interface (UI) Design',
      description: 'Crafting beautiful, pixel-perfect layouts, digital component design systems, style guides, and brand typography rules.',
      features: ['Design Systems', 'Style Guides', 'Typography Rules', 'Asset Kits']
    }
  ];

  return (
    <section className="bg-[#FBF7F4] text-[#1A1A1A] font-sans px-6 lg:px-16 py-20 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-sm tracking-wider font-semibold text-[#1A1A1A]">
              <span className="w-6 h-[1px] bg-[#1A1A1A]"></span>
              <span>My Services</span>
            </div>
            <h2 className="text-start text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-[#1A1A1A] leading-[1.1] max-w-xl">
              Unmatched Services for Your Needs
            </h2>
          </div>
          
          <div>
            <button className="bg-[#242424] text-white text-sm font-medium px-8 py-3.5 rounded-full shadow-md hover:bg-black transition-all transform hover:-translate-y-0.5 whitespace-nowrap">
              Start a Project
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-6 w-full lg:sticky lg:top-24">
            <div className="rounded-[32px] overflow-hidden bg-neutral-100 border border-[#EADED7]/50 shadow-sm aspect-square md:max-h-[500px] w-full">
              <img 
                src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800" 
                alt="UX wireframing process and asset sketches mapping layout"
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
          </div>

          {/* Right Accordion List Column */}
          <div className="lg:col-span-6 flex flex-col w-full">
            {services.map((service) => {
              const isOpen = activeService === service.id;
              
              return (
                <div 
                  key={service.id}
                  className="border-b border-[#EADED7] last:border-0 transition-colors duration-300"
                >
                  <button
                    onClick={() => setActiveService(isOpen ? '' : service.id)}
                    className="w-full py-6 flex items-center justify-between text-left group focus:outline-none"
                  >
                    <div className="flex items-center space-x-4">
                      <span className="text-xl text-neutral-800 transition-transform group-hover:translate-x-1 duration-200">
                        —
                      </span>
                      <h3 className="text-xl md:text-2xl lg:text-3xl font-serif text-[#1A1A1A] tracking-tight transition-colors group-hover:text-neutral-600">
                        {service.title}
                      </h3>
                    </div>
                    
                    <span className="text-xl font-serif text-neutral-300 tracking-tight pl-4">
                      {service.id}
                    </span>
                  </button>

                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-[300px] pb-8' : 'max-h-0'
                    }`}
                  >
                    <div className="pl-8 max-w-xl space-y-4">
                      <p className="text-[13px] md:text-sm text-neutral-500 font-sans leading-relaxed">
                        {service.description}
                      </p>

                      <div className="grid grid-cols-2 gap-x-8 gap-y-2 pt-2">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-2 text-[12px] md:text-[13px] text-neutral-500 font-sans">
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 block"></span>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}