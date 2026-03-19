import { useState } from 'react';
import { Button } from 'antd';
import { ArrowUpRight } from 'lucide-react';

const CATEGORIES = ['Todos', 'Industriales', 'Infraestructura Vial', 'Edificios en Altura', 'Residenciales'];

const PROJECTS = [
  { id: 1, title: 'Planta Industrial Logística', category: 'Industriales', location: 'Tucumán, Arg', img: '/images/industrial.png', size: 'large' },
  { id: 2, title: 'Torre Residencial Altos', category: 'Edificios en Altura', location: 'CABA, Arg', img: '/images/altura.png', size: 'medium' },
  { id: 3, title: 'Puente Autovía Norte', category: 'Infraestructura Vial', location: 'Salta, Arg', img: '/images/vial.png', size: 'large' },
  { id: 4, title: 'Complejo Casuarinas', category: 'Residenciales', location: 'Yerba Buena', img: '/images/residencial.png', size: 'medium' },
  { id: 5, title: 'Nave Acero Plegado', category: 'Industriales', location: 'Córdoba, Arg', img: '/images/office.png', size: 'medium' },
  { id: 6, title: 'Edificio Corporativo Z', category: 'Edificios en Altura', location: 'Tucumán, Arg', img: '/images/hero.png', size: 'large' },
];

export default function ProyectosPage() {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredProjects = activeCategory === 'Todos' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <div className="w-full bg-brand-dark min-h-screen pt-32 pb-24 font-inter text-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="mb-16 md:mb-24 animate-fade-up">
           <h1 className="text-5xl md:text-7xl font-black font-sora leading-[1.1] mb-6 tracking-tight">
             NUESTRO <br/><span className="text-brand-blue">PORTFOLIO.</span>
           </h1>
           <p className="text-gray-400 text-lg md:text-xl font-light max-w-2xl leading-relaxed">
             Cada estructura es un testimonio de nuestra precisión. Explorá la ingeniería detrás de nuestras obras más destacadas.
           </p>
        </div>

        {/* Minimalist Filters */}
        <div className="flex flex-wrap gap-4 mb-16 border-b border-gray-800 pb-6 animate-fade-up" style={{ animationDelay: '100ms' }}>
          {CATEGORIES.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-sm tracking-widest uppercase font-bold transition-all duration-300 pb-2 border-b-2 ${activeCategory === cat ? 'text-brand-blue border-brand-blue' : 'text-gray-500 border-transparent hover:text-white'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry / Asymmetric Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredProjects.map((project, idx) => (
            <div 
              key={project.id} 
              className="group relative overflow-hidden bg-brand-navy rounded-sm cursor-pointer animate-fade-up break-inside-avoid"
              style={{ animationDelay: `${(idx % 6) * 100 + 200}ms` }}
            >
              {/* Image with tilt/zoom effect */}
              <div className={`w-full relative overflow-hidden ${project.size === 'large' ? 'aspect-[4/5]' : 'aspect-square'}`}>
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              
              {/* Content overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                 <div className="flex items-center justify-between">
                    <div>
                      <p className="text-brand-blue text-xs font-bold tracking-widest uppercase mb-2">{project.category}</p>
                      <h3 className="text-xl font-sora font-bold text-white leading-tight mb-1">{project.title}</h3>
                      <p className="text-gray-400 text-sm">{project.location}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <ArrowUpRight size={20} className="text-white" />
                    </div>
                 </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-32 text-center border-t border-gray-800 pt-16">
           <h3 className="text-2xl font-sora font-bold mb-6">¿Tenés un proyecto estructural en mente?</h3>
           <Button type="primary" size="large" href="/contacto" className="h-14 px-10 border-0 bg-brand-blue text-brand-dark rounded-sm font-bold tracking-widest uppercase hover:!bg-white hover:!text-brand-navy">
             Contactar al Equipo
           </Button>
        </div>

      </div>
    </div>
  );
}
