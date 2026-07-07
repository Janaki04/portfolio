import React, { useState } from 'react';

export default function ProjectsSection() {
  const initialProjects = [
    {
      id: '01',
      title: 'Portflio',
      tags: ['UI-UX Designer', 'Product Design'],
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=600', 
    },
    {
      id: '02',
      title: 'fashion App',
      tags: ['UI-UX Designer', 'Product Design'],
      image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=600', 
    },
    {
      id: '03',
      title: 'Real State web',
      tags: ['UI-UX Designer', 'Product Design'],
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=600', 
    },
    {
      id: '03-b', 
      realIndex: '03',
      title: 'Mangement Web',
      tags: ['Ui Design', 'Prototyping'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
    },
    {
      id: '04',
      title: 'fashion App',
      tags: ['UI-UX Designer', 'Product Design'],
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=600', 
    },
    {
      id: '06',
      title: 'Pet App',
      tags: ['UI-UX Designer', 'Product Design'],
      image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600', 
    }
  ];

  const [projects, setProjects] = useState(initialProjects);
 

  return (
    <section className="bg-[#FBF7F4] text-[#1A1A1A] font-sans px-6 lg:px-16 py-20 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-sm tracking-wider font-semibold text-[#1A1A1A]">
              <span className="w-6 h-[1px] bg-[#1A1A1A]"></span>
              <span>Latest Projects</span>
            </div>
            <h2 className="text-start text-4xl md:text-6xl font-serif tracking-tight text-[#1A1A1A] leading-tight">
              Projects and <br className="hidden md:block" /> practice
            </h2>
          </div>
          
          <div>
            <button className="bg-[#121212] text-white text-sm font-medium px-8 py-3.5 rounded-full shadow-md hover:bg-black transition-all transform hover:-translate-y-0.5">
              See More
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id}
              className="bg-white rounded-[24px] p-6 flex flex-col justify-between border border-[#EADED7]/40 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div>
                <span className="text-2xl font-serif text-neutral-300 block mb-2 tracking-tight">
                  {project.realIndex || project.id}
                </span>
                
                <h3 className="text-2xl font-serif text-neutral-500 tracking-tight mb-4 group-hover:text-black transition-colors">
                  {project.title}
                </h3>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="text-[11px] font-medium tracking-wide text-neutral-500 px-3 py-1 rounded-full border border-neutral-200 bg-neutral-50/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="w-full h-64 md:h-72 rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-100 relative">
                  <img 
                    src={project.image} 
                    alt={`${project.title} Interface UI View Layout`}
                    className="w-full h-full object-cover object-top transform group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </div>

                <div className="mt-5">
                  <button className="bg-[#121212] text-white text-xs font-medium px-5 py-2.5 rounded-full hover:bg-black transition-colors tracking-wide">
                    View project
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {projects.length === 0 && (
          <div className="text-center py-20 border border-dashed border-neutral-300 rounded-3xl">
            <p className="text-neutral-500 text-sm">No items found under this filter criteria.</p>
          </div>
        )}

      </div>
    </section>
  );
}