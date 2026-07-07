import React, { useState } from 'react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      text: 'Working with Randa was an absolute pleasure! Her exceptional talent in UI/UX design truly shone through in every aspect of our project. Not only did she demonstrate a deep understanding of user needs, but she also s',
      name: 'Carolyn Willms',
      role: 'Global Accountability Officer',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600', // Premium portrait matching palette
    },
    {
      id: 2,
      text: 'Her innovative thinking transformed our digital product completely. Randa balances incredible artistic layouts with highly functional, accessible components flawlessly.',
      name: 'Marcus Vance',
      role: 'Product Director',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600',
    },
    {
      id: 3,
      text: 'Exceptional communication, perfect milestones tracking, and pixel-perfect design system deliveries. Randa delivers world-class user experiences without compromise.',
      name: 'Elena Rostova',
      role: 'Lead UX Researcher',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];
  const formattedIndex = String(currentTestimonial.id).padStart(2, '0');
  const totalCountFormatted = String(testimonials.length).padStart(2, '0'); 

  return (
    <section className="bg-[#FBF7F4] text-[#1A1A1A] font-sans px-6 lg:px-16 py-20 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-sm tracking-wider font-semibold text-[#1A1A1A]">
              <span className="w-6 h-[1px] bg-[#1A1A1A]"></span>
              <span>Testimonials</span>
            </div>
            <h2 className="text-start text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-[#1A1A1A] leading-[1.1]">
              what Our Client <br /> Says
            </h2>
          </div>
          
          <div>
            <button className="bg-[#242424] text-white text-sm font-medium px-8 py-3.5 rounded-full shadow-md hover:bg-black transition-all transform hover:-translate-y-0.5 whitespace-nowrap">
              Become a Client
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col space-y-8 order-2 lg:order-1">
            <div className="bg-white/40 border border-white/60 rounded-[28px] p-8 md:p-10 shadow-[0_10px_30px_rgba(0,0,0,0.01)] backdrop-blur-sm relative flex flex-col min-h-[280px] justify-between">
              
              <div className="flex items-start space-x-6">
                <div className="border-[2px] border-[#E05C3E] px-3 py-1 rounded-sm text-3xl font-serif font-black text-[#E05C3E] select-none leading-none flex items-center justify-center">
                  “
                </div>
                
                <p className="text-sm md:text-base text-neutral-600 font-sans leading-relaxed pt-1">
                  {currentTestimonial.text}
                </p>
              </div>

              <div className="pt-8 border-t border-dashed border-neutral-200/60 mt-6 pl-14">
                <h4 className="text-xl font-bold tracking-tight text-[#1A1A1A]">
                  {currentTestimonial.name}
                </h4>
                <p className="text-xs text-neutral-400 font-sans mt-0.5 font-medium">
                  {currentTestimonial.role}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-6 pl-2 self-center lg:self-start">
              <button 
                onClick={handlePrev}
                className="w-10 h-10 flex items-center justify-center text-neutral-800 hover:text-black hover:scale-110 active:scale-95 transition-all text-xl"
                aria-label="Previous testimonial"
              >
                ‹
              </button>

              <div className="flex flex-col items-center">
                <span className="text-[10px] text-neutral-400 tracking-wider font-medium uppercase font-sans mb-0.5">
                  Swipe
                </span>
                <div className="flex items-baseline text-[#1A1A1A]">
                  <span className="text-3xl font-serif font-medium">{formattedIndex}</span>
                  <span className="text-neutral-300 text-xs mx-1">/</span>
                  <span className="text-neutral-400 text-xs font-sans">20</span> 
                </div>
              </div>

              <button 
                onClick={handleNext}
                className="w-10 h-10 flex items-center justify-center text-neutral-800 hover:text-black hover:scale-110 active:scale-95 transition-all text-xl"
                aria-label="Next testimonial"
              >
                ›
              </button>
            </div>

          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end order-1 lg:order-2 mb-6 lg:mb-0">
            <div className="w-full max-w-[460px] aspect-[4/5] rounded-[32px] overflow-hidden border border-[#EADED7]/60 shadow-inner bg-neutral-100 relative group">
              <img 
                src={currentTestimonial.image} 
                alt={`${currentTestimonial.name} Client Headshot Profile`}
                className="w-full h-full object-cover transition-all duration-500 ease-in-out group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-neutral-900/5 mix-blend-multiply opacity-40 pointer-events-none" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}