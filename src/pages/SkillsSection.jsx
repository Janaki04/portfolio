import React from 'react';

export default function SkillsSection() {
  const skills = [
    {
      name: 'figma',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
    },
    {
      name: 'Xd',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-plain.svg', 
      isXd: true 
    },
    {
      name: 'Af effects',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aftereffects/aftereffects-original.svg',
    },
    {
      name: 'Photoshop',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg',
    },
    {
      name: 'html5',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    },
    {
      name: 'Css3',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    },
  ];

  return (
    <section className="bg-[#FBF7F4] text-[#1A1A1A] font-sans px-6 lg:px-16 py-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="space-y-4 mb-12">
          <div className="flex items-center space-x-3 text-sm tracking-wider font-semibold text-[#1A1A1A]">
            <span className="w-6 h-[1px] bg-[#1A1A1A]"></span>
            <span>Skills</span>
          </div>
          <h2 className="text-start text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-[#1A1A1A] leading-tight max-w-xl">
            Exploring My Diverse Skill Set
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-[#f2f2f2] border border-white/40 shadow-[0_4px_20px_rgba(0,0,0,0.02)] rounded-[20px] p-8 flex flex-col items-center justify-center text-center gap-4 transition-all duration-300 hover:bg-white hover:shadow-md hover:-translate-y-1 group cursor-pointer"
            >
              <div className="w-12 h-12 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                {skill.isXd ? (
                  <div className="w-10 h-10 bg-[#470137] text-[#FF2BC2] font-bold rounded text-xs flex items-center justify-center select-none font-sans">
                    Xd
                  </div>
                ) : (
                  <img
                    src={skill.icon}
                    alt={`${skill.name} tool logo icon`}
                    className="w-10 h-10 object-contain"
                    style={{ filter: 'contrast(1.05)' }}
                  />
                )}
              </div>

              <span className="font-serif text-lg md:text-xl text-[#1A1A1A] tracking-tight">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}