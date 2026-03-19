import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Tabs } from 'antd';
import { CheckCircle, Clock, Users, MapPin, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('1');

  // Stats data
  const stats = [
    { value: "+500K", label: "M2 CALCULADOS", desc: "Superficie total proyectada" },
    { value: "24", label: "PROVINCIAS", desc: "Cobertura nacional" },
    { value: "+1.6K", label: "PROYECTOS", desc: "Obras finalizadas" },
    { value: "+10", label: "AÑOS", desc: "Experiencia en el sector" },
  ];

  // Projects data for tabs
  const projectsData = [
    {
      key: '1',
      label: 'Industriales',
      title: 'Naves y Plantas de Procesos',
      desc: 'Desarrollamos soluciones integrales para complejos industriales, optimizando espacios operativos y logísticos con estructuras eficientes.',
      image: '/images/industrial.png'
    },
    {
      key: '2',
      label: 'Infra. Vial',
      title: 'Puentes y Estructuras Viales',
      desc: 'Ingeniería aplicada a la conectividad, diseñando estructuras seguras y de alta durabilidad para concesionarias viales.',
      image: '/images/vial.png'
    },
    {
      key: '3',
      label: 'Edificios en Altura',
      title: 'Torres Residenciales y Comerciales',
      desc: 'Asesoramiento y cálculo para estructuras esbeltas, compatibilizando arquitectura y máxima rigidez estructural frente a sismos y vientos.',
      image: '/images/altura.png'
    },
    {
      key: '4',
      label: 'Casas Premium',
      title: 'Arquitectura Residencial',
      desc: 'Acompañamos los sueños de nuestros clientes calculando fundaciones y estructuras que soportan grandes voladizos y amplias luces.',
      image: '/images/residencial.png'
    }
  ];

  return (
    <div className="w-full bg-brand-gray font-inter overflow-hidden">
      
      {/* 1. Hero Full Screen con Fade Diagonal */}
      <section className="relative h-screen flex items-center justify-start overflow-hidden bg-brand-navy">
        {/* Background Image Setup */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero.png" 
            alt="Ingeniería Civil" 
            className="w-full h-full object-cover opacity-60 mix-blend-luminosity scale-105"
          />
        </div>
        {/* Gradient Overlay Diagonal */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-brand-dark/95 via-brand-dark/70 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-20 w-full pt-20">
          <div className="max-w-2xl animate-fade-up">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-12 bg-brand-blue"></div>
              <span className="text-brand-blue font-bold tracking-[0.2em] uppercase text-xs">Fundamenta Ingeniería</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black font-sora text-white leading-[1.1] mb-8 tracking-tight">
              Diseñamos la estructura del <span className="text-brand-blue">futuro</span>.
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 font-light mb-10 leading-relaxed max-w-xl">
              Más allá del servicio. Entregamos soluciones de ingeniería estructural precisas, seguras y económicamente eficientes desde 2012.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
               <Button type="primary" size="large" className="h-14 px-8 text-sm tracking-wide font-bold uppercase rounded-sm border-0 bg-brand-blue text-brand-dark hover:!bg-white hover:!text-brand-navy">
                 Explorar Proyectos
               </Button>
               <Button size="large" className="h-14 px-8 text-sm tracking-wide font-bold uppercase rounded-sm border-[1.5px] border-white/30 text-white bg-transparent hover:!bg-white/10 hover:!border-white hover:!text-white">
                 Conocer el Equipo
               </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats Section - Blueprint Theme */}
      <section className="bg-brand-dark border-t border-b border-brand-muted/20 relative">
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-800">
            {stats.map((stat, idx) => (
              <div key={idx} className="p-8 lg:p-12 text-center flex flex-col items-center justify-center hover:bg-white/5 transition-colors">
                 <div className="text-5xl lg:text-6xl font-black font-sora text-white mb-2 tracking-tighter">{stat.value}</div>
                 <div className="text-brand-blue text-xs font-bold uppercase tracking-[0.2em] mb-3">{stat.label}</div>
                 <div className="text-brand-muted text-xs font-medium max-w-[150px]">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Features Section - Asymmetrical Bento Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 md:flex justify-between items-end">
             <div className="max-w-2xl">
                <h2 className="text-4xl font-black font-sora text-brand-navy mb-4 tracking-tight">INGENIERÍA Y CONSULTORÍA</h2>
                <p className="text-brand-muted text-lg leading-relaxed">Promovemos buenas prácticas y resoluciones eficientes focalizadas en la fiabilidad del proyecto final.</p>
             </div>
             <div className="mt-6 md:mt-0">
                <Link to="/nosotros" className="inline-flex items-center gap-2 text-brand-blue font-bold hover:text-brand-navy transition-colors">
                  Descubrir nuestra metodología <ArrowRight size={18} />
                </Link>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Main Visual Block (takes 7 columns) */}
            <div className="lg:col-span-7 bg-brand-gray rounded-sm overflow-hidden relative group min-h-[400px]">
              <img src="/images/office.png" alt="Oficina" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="text-3xl font-sora font-bold text-white mb-2">Fundamenta ING</h3>
                <p className="text-white/80">San Miguel de Tucumán, Argentina.</p>
              </div>
            </div>

            {/* 4 Feature Cards (takes 5 columns, 2x2 grid) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Card 1 */}
              <div className="bg-brand-gray p-8 rounded-sm hover:-translate-y-1 transition-transform border border-gray-100 flex flex-col justify-between">
                <Clock className="text-brand-blue mb-6" size={32} strokeWidth={1.5} />
                <div>
                  <h4 className="font-bold text-brand-navy mb-2">Plazos Precisos</h4>
                  <p className="text-sm text-brand-muted">Cumplimiento estricto de entregas optimizando los recursos del cronograma.</p>
                </div>
              </div>
              {/* Card 2 */}
              <div className="bg-brand-gray p-8 rounded-sm hover:-translate-y-1 transition-transform border border-gray-100 flex flex-col justify-between">
                <Users className="text-brand-blue mb-6" size={32} strokeWidth={1.5} />
                <div>
                  <h4 className="font-bold text-brand-navy mb-2">Socios Estratégicos</h4>
                  <p className="text-sm text-brand-muted">Acompañamiento cercano durante todo el desarrollo constructivo.</p>
                </div>
              </div>
              {/* Card 3 */}
              <div className="bg-brand-gray p-8 rounded-sm hover:-translate-y-1 transition-transform border border-gray-100 flex flex-col justify-between">
                <CheckCircle className="text-brand-blue mb-6" size={32} strokeWidth={1.5} />
                <div>
                  <h4 className="font-bold text-brand-navy mb-2">Detalle Técnico</h4>
                  <p className="text-sm text-brand-muted">Planos ejecutivos y planillas de cálculo de calidad internacional.</p>
                </div>
              </div>
              {/* Card 4 */}
              <div className="bg-brand-gray p-8 rounded-sm hover:-translate-y-1 transition-transform border border-gray-100 flex flex-col justify-between">
                <MapPin className="text-brand-blue mb-6" size={32} strokeWidth={1.5} />
                <div>
                  <h4 className="font-bold text-brand-navy mb-2">Alcance Global</h4>
                  <p className="text-sm text-brand-muted">Proyectos realizados exitosamente en Argentina y el exterior.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Projects Section - Interactive Tabs */}
      <section className="py-24 bg-brand-dark overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black font-sora text-white mb-4 tracking-tight">PORTFOLIO DE OBRAS</h2>
            <p className="text-brand-muted text-lg max-w-2xl mx-auto">Explora nuestro expertise dividido por grandes sectores de la construcción.</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
             <div className="lg:w-1/3 w-full">
               <Tabs 
                 defaultActiveKey="1" 
                 tabPosition="left"
                 onChange={setActiveTab}
                 className="custom-projects-tabs w-full h-full"
                 items={projectsData.map(proj => ({
                   key: proj.key,
                   label: (
                     <div className="text-left py-4 px-2">
                       <h3 className={`text-xl font-sora font-bold transition-colors ${activeTab === proj.key ? 'text-brand-blue' : 'text-gray-400 hover:text-white'}`}>
                         {proj.label}
                       </h3>
                     </div>
                   )
                 }))}
               />
             </div>
             <div className="lg:w-2/3 w-full min-h-[500px]">
                {projectsData.map(proj => (
                  <div 
                    key={proj.key} 
                    className={`transition-all duration-700 ease-in-out absolute lg:relative w-full h-full ${activeTab === proj.key ? 'opacity-100 translate-y-0 z-10' : 'opacity-0 translate-y-8 z-0 pointer-events-none'}`}
                    style={activeTab !== proj.key ? { display: 'none' } : {}}
                  >
                     <div className="bg-brand-navy rounded-sm overflow-hidden shadow-2xl flex flex-col h-[500px]">
                        <div className="h-2/3 w-full relative overflow-hidden">
                          <img src={proj.image} alt={proj.title} className="w-full h-full object-cover grayscale mix-blend-luminosity opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700" />
                        </div>
                        <div className="h-1/3 bg-white p-8 md:p-10 flex flex-col justify-center">
                           <h4 className="text-2xl font-bold font-sora text-brand-navy mb-2">{proj.title}</h4>
                           <p className="text-brand-muted text-sm leading-relaxed mb-6">{proj.desc}</p>
                           <Link to="/proyectos" className="text-brand-blue font-bold text-sm tracking-widest uppercase flex items-center gap-2 hover:text-brand-navy w-max transition-colors">
                             Ver Detalles <ArrowRight size={16} />
                           </Link>
                        </div>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* 5. CEO Quote Premium */}
      <section className="relative py-32 bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          {/* Subtle geometric pattern */}
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <div className="mb-8">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto text-brand-blue opacity-50">
              <path d="M10 11l-2 2v2h4v-4h-2zm-6 2l2-2h2v4H4v-2zm12-4l-2 2v2h4v-4h-2zm-6 2l2-2h2v4h-2v-2z" fill="currentColor"/>
              <path d="M14 6v12h4v-2h-2V8h-2z" fill="currentColor"/>
              <path d="M4 6v12h4v-2H6V8H4z" fill="currentColor"/>
            </svg>
          </div>
          <p className="text-2xl md:text-4xl font-light font-sora text-white leading-relaxed mb-10 text-balance">
            "Nos comprometemos a preservar nuestra reputación impecable a través de un <span className="font-bold text-brand-blue">negocio honesto y de excelencia técnica</span>."
          </p>
          <div className="flex items-center justify-center gap-4">
             <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-blue/30">
               <img src="https://images.unsplash.com/photo-1555845184-e4612e4f04c6?q=80&w=150&auto=format&fit=crop" alt="Ramiro Manzanares" className="w-full h-full object-cover grayscale" />
             </div>
             <div className="text-left">
               <h4 className="text-white font-bold tracking-wide uppercase text-sm">Ramiro Manzanares</h4>
               <p className="text-brand-muted text-xs uppercase tracking-widest">CEO Fundamenta</p>
             </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonios & Marquee */}
      <section className="py-24 bg-white border-b border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold text-brand-muted uppercase tracking-[0.2em] mb-4">Confían en nuestra base</h2>
          </div>

          {/* Marquee Container */}
          <div className="relative w-full flex overflow-hidden group mask-image-fade">
             {/* Gradient Masks for fade effect */}
             <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
             <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>
             
             {/* The Marquee Track */}
             <div className="flex gap-16 whitespace-nowrap animate-marquee items-center opacity-40 grayscale hover:grayscale-0 transition-all cursor-default">
               {/* 2 Sets to ensure infinite loop seamlessly */}
               {[1, 2].map(set => (
                 <div key={set} className="flex gap-16 items-center">
                   <span className="text-3xl font-black font-sora text-brand-navy">LINK</span>
                   <span className="text-3xl font-black font-sora text-brand-navy">GANECO</span>
                   <span className="text-3xl font-black font-sora text-brand-navy">BEZEN</span>
                   <span className="text-3xl font-black font-sora text-brand-navy">IDEE</span>
                   <span className="text-3xl font-black font-sora text-brand-navy">MODEL</span>
                   <span className="text-3xl font-black font-sora text-brand-navy">GRUPO CENIT</span>
                   <span className="text-3xl font-black font-sora text-brand-navy">TUCUMÁN</span>
                   <span className="text-3xl font-black font-sora text-brand-navy">VALLE INGRE</span>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </section>

      {/* 7. CTA Final */}
      <section className="py-24 bg-brand-gray relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col md:flex-row items-center justify-between gap-8 bg-white p-12 shadow-xl border border-gray-100 rounded-sm relative z-10">
          <div className="text-left">
            <h2 className="text-3xl font-black font-sora text-brand-navy mb-2">¿Listo para dar el primer paso?</h2>
            <p className="text-brand-muted">Dejanos tu consulta y un experto evaluará tu proyecto constructivo.</p>
          </div>
          <div>
            <Link to="/contacto">
              <Button type="primary" size="large" className="h-14 px-10 text-sm tracking-widest font-bold uppercase rounded-sm bg-brand-navy hover:!bg-brand-blue hover:!text-brand-navy border-0 text-brand-blue shadow-md">
                Solicitar Presupuesto
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
