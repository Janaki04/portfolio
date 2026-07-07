import React, { useState } from 'react';

export default function ContactFooter() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', msg: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', msg: 'Please fill out all required fields.' });
      return;
    }
    
    setStatus({ type: 'success', msg: 'Thank you! Your message has been sent successfully.' });
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <div className="bg-[#FBF7F4] font-sans text-[#1A1A1A] w-full selection:bg-neutral-800 selection:text-white">
      
      <div className="relative w-full bg-[#323334] text-white py-24 px-6 overflow-hidden flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-to-b from-white/[0.04] to-transparent border border-white/[0.03]"></div>
          <div className="absolute w-[450px] h-[450px] sm:w-[600px] sm:h-[600px] rounded-full bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.02]"></div>
          <div className="absolute w-[600px] h-[600px] sm:w-[800px] sm:h-[800px] rounded-full bg-gradient-to-b from-white/[0.02] to-transparent border border-white/[0.01]"></div>
        </div>

        <div className="absolute left-[10%] bottom-[20%] text-neutral-400 opacity-60 text-2xl animate-pulse">✦</div>
        <div className="absolute right-[10%] top-[25%] text-neutral-400 opacity-60 text-2xl animate-pulse delay-700">✦</div>

        <div className="relative z-10 space-y-6">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif tracking-tight font-normal">
            Let's Get In Touch
          </h2>
          <button className="bg-[#FBF7F4] text-[#1A1A1A] text-sm font-medium px-8 py-3.5 rounded-full shadow-lg hover:bg-white transition-all transform hover:scale-105">
            Become a Client
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 lg:px-16 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative">
        
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-sm tracking-wider font-semibold text-[#1A1A1A]">
              <span className="w-6 h-[1px] bg-[#1A1A1A]"></span>
              <span>Testimonials</span> 
            </div>
            <h3 className="text-start text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight leading-[1.1]">
              Let's Get in <br /> Touch
            </h3>
          </div>

          <p className="text-start text-base md:text-lg text-neutral-500 max-w-md font-serif leading-relaxed">
            Have a question, feedback, or interested in collaborating? We'd love to hear from you!
          </p>

          <div className="space-y-3 pt-4">
            <h4 className="text-start text-sm font-bold uppercase tracking-wider text-neutral-800">Follow</h4>
            <div className="flex flex-wrap gap-2">
              <a href="#medium" className="border border-neutral-300 text-xs text-neutral-600 px-4 py-1.5 rounded-full hover:border-black hover:text-black transition-colors">
                📸 Meduim
              </a>
              <a href="#dribbble" className="border border-neutral-300 text-xs text-neutral-600 px-4 py-1.5 rounded-full hover:border-black hover:text-black transition-colors">
                🏀 Dripple
              </a>
              <a href="#behance" className="border border-neutral-300 text-xs text-neutral-600 px-4 py-1.5 rounded-full hover:border-black hover:text-black transition-colors">
                🅂 Behance
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 w-full">
          <form 
            onSubmit={handleSubmit}
            className="bg-[#FAF6F3]/40 border border-[#EADED7]/60 rounded-[28px] p-8 md:p-10 shadow-sm space-y-8"
          >
            {status.msg && (
              <div className={`p-3 rounded-lg text-xs font-medium ${status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                {status.msg}
              </div>
            )}

            <div className="relative border-b border-neutral-200 pb-2 focus-within:border-black transition-colors">
              <label className="flex block text-[11px] font-serif text-neutral-400 mb-1">Name</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-transparent border-none p-0 outline-none focus:ring-0 text-sm placeholder-transparent font-serif" 
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="relative border-b border-neutral-200 pb-2 focus-within:border-black transition-colors">
                <label className="flex block text-[11px] font-serif text-neutral-400 mb-1">Phone</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-transparent border-none p-0 outline-none focus:ring-0 text-sm font-serif" 
                />
              </div>
              <div className="relative border-b border-neutral-200 pb-2 focus-within:border-black transition-colors">
                <label className="flex block text-[11px] font-serif text-neutral-400 mb-1">Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-transparent border-none p-0 outline-none focus:ring-0 text-sm font-serif" 
                  required
                />
              </div>
            </div>

            <div className="relative border-b border-neutral-200 pb-2 focus-within:border-black transition-colors">
              <label className="flex block text-[11px] font-serif text-neutral-400 mb-1">Message</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="2"
                className="w-full bg-transparent border-none p-0 outline-none focus:ring-0 text-sm resize-none font-serif"
                required
              ></textarea>
            </div>

            <div className="pt-2">
              <button 
                type="submit" 
                className="bg-[#242424] text-white text-sm font-medium px-8 py-3.5 rounded-full shadow-md hover:bg-black transition-colors transform hover:-translate-y-0.5"
              >
                Send a Message
              </button>
            </div>
          </form>
        </div>

      </main>

      <footer className="border-t border-[#EADED7] py-8 px-6 lg:px-16 text-xs text-neutral-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div>
            All rights reserved by the user frameup.io.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 font-medium">
            <a href="#page1" className="hover:text-black transition-colors">Pages</a>
            <a href="#page2" className="hover:text-black transition-colors">Pages</a>
            <a href="#page3" className="hover:text-black transition-colors">Pages</a>
            <a href="#page4" className="hover:text-black transition-colors">Pages</a>
            <a href="#page5" className="hover:text-black transition-colors">Pages</a>
          </div>

          <div className="flex items-center space-x-4 text-base">
            <a href="#facebook" className="hover:text-black transition-colors" aria-label="Facebook">
              facebook
            </a>
            <a href="#twitter" className="hover:text-black transition-colors" aria-label="X (Twitter)">
              𝕏
            </a>
            <a href="#instagram" className="hover:text-black transition-colors" aria-label="Instagram">
              instagram
            </a>
          </div>

        </div>
      </footer>
    </div>
  );
}