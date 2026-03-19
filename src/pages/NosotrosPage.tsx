import { CheckCircle } from 'lucide-react';

export default function NosotrosPage() {
  const steps = [
    { title: "Definición del Problema", desc: "Análisis exhaustivo de requerimientos arquitectónicos y restricciones de sitio para establecer los criterios base.", number: "01" },
    { title: "Diseño Conceptual", desc: "Generación de alternativas estructurales evaluando viabilidad económica, seguridad y procesos constructivos sostenibles.", number: "02" },
    { title: "Modelado y Cálculo", desc: "Uso de software avanzado para someter la estructura elegida a cargas gravitatorias, sismos y vientos.", number: "03" },
    { title: "Ingeniería de Detalle", desc: "Emisión de planos ejecutivos, planillas de acero y memorias de cálculo listas para el inicio de obra.", number: "04" },
  ];

  return (
    <div className="w-full bg-brand-gray font-inter pb-24">
      
      {/* 1. Hero Minimalista */}
      <section className="pt-40 pb-20 bg-brand-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-blue via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 animate-fade-up">
           <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-sora leading-[1.1] mb-8 tracking-tighter">
             FUNDAMENTOS <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-white/50">INQUEBRANTABLES.</span>
           </h1>
           <p className="text-xl text-gray-400 font-light max-w-2xl leading-relaxed">
             Somos una firma de ingeniería civil especializada en dar soporte estructural a las visiones arquitectónicas más audaces de Argentina.
           </p>
        </div>
      </section>

      {/* 2. Offset Typography (Misión / Visión) */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center border-b border-gray-200 pb-24 mb-24">
           <div className="lg:col-span-5 relative">
              <h2 className="text-6xl md:text-8xl font-black font-sora text-brand-navy opacity-10 absolute -top-10 -left-6 z-0 pointer-events-none select-none">
                MISIÓN
              </h2>
              <h3 className="text-4xl font-black font-sora text-brand-navy relative z-10 uppercase tracking-tight">Nuestra<br/>Misión</h3>
           </div>
           <div className="lg:col-span-7">
              <p className="text-2xl md:text-3xl font-light text-brand-muted leading-relaxed text-balance">
                "Proveer <strong className="font-bold text-brand-navy">certidumbre y seguridad</strong> mediante diseños estructurales altamente optimizados, asegurando que cada metro cuadrado construido maximice su valor arquitectónico y económico."
              </p>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
           <div className="lg:col-span-7 order-2 lg:order-1">
              <p className="text-2xl md:text-3xl font-light text-brand-muted leading-relaxed text-balance">
                "Ser la consultora de ingeniería civil de referencia a nivel nacional, reconocida por adoptar tecnología de punta y resolver desafíos de alta complejidad con <strong className="font-bold text-brand-navy">elegancia estructural</strong>."
              </p>
           </div>
           <div className="lg:col-span-5 relative order-1 lg:order-2 lg:text-right flex lg:justify-end">
              <h2 className="text-6xl md:text-8xl font-black font-sora text-brand-navy opacity-10 absolute -top-10 -right-6 lg:right-0 z-0 pointer-events-none select-none">
                VISIÓN
              </h2>
              <h3 className="text-4xl font-black font-sora text-brand-navy relative z-10 uppercase tracking-tight">Nuestra<br/>Visión</h3>
           </div>
        </div>
      </section>

      {/* 3. Sticky Timeline (The Process) */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
           <div className="mb-20">
              <h4 className="text-brand-blue text-sm font-bold tracking-[0.2em] uppercase mb-4">El Proceso</h4>
              <h2 className="text-4xl font-black font-sora text-brand-navy">METODOLOGÍA DE TRABAJO</h2>
           </div>

           <div className="relative border-l border-brand-navy/10 ml-4 md:ml-6 space-y-16">
              {steps.map((step, idx) => (
                 <div key={idx} className="relative pl-10 md:pl-16 flex flex-col md:flex-row gap-6 md:gap-12 items-start group">
                    {/* Timeline dot */}
                    <div className="absolute -left-3 top-1 w-6 h-6 rounded-full border-4 border-white bg-brand-gray group-hover:bg-brand-blue group-hover:border-brand-blue/30 transition-colors shadow-sm duration-300"></div>
                    
                    <div className="w-16 hidden md:block shrink-0">
                      <span className="text-5xl font-black font-sora text-brand-navy/10 group-hover:text-brand-blue transition-colors duration-500">
                        {step.number}
                      </span>
                    </div>
                    
                    <div className="flex-1">
                       <h3 className="text-2xl font-bold font-sora text-brand-navy mb-3">{step.title}</h3>
                       <p className="text-brand-muted text-lg leading-relaxed max-w-2xl">{step.desc}</p>
                    </div>
                 </div>
              ))}
           </div>
        </div>
      </section>

      {/* 4. Valores Core (Grid) */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
           <div className="bg-white p-10 border border-gray-100 rounded-sm shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
              <CheckCircle className="text-brand-blue mb-6" size={40} strokeWidth={1} />
              <h4 className="text-xl font-bold font-sora text-brand-navy mb-3">Rigor Técnico</h4>
              <p className="text-brand-muted text-sm leading-relaxed">No dejamos margen para el error. Cada cálculo es auditado para cumplir y superar normativas vigentes (CIRSOC, INPRES).</p>
           </div>
           <div className="bg-brand-navy text-white p-10 border border-brand-navy rounded-sm shadow-xl hover:-translate-y-2 transition-all duration-300 transform scale-105">
              <CheckCircle className="text-brand-blue mb-6" size={40} strokeWidth={1} />
              <h4 className="text-xl font-bold font-sora mb-3">Confianza Constante</h4>
              <p className="text-white/70 text-sm leading-relaxed">Trabajamos como partners de nuestros clientes. Sus objetivos comerciales y de diseño son la base de nuestras soluciones.</p>
           </div>
           <div className="bg-white p-10 border border-gray-100 rounded-sm shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
              <CheckCircle className="text-brand-blue mb-6" size={40} strokeWidth={1} />
              <h4 className="text-xl font-bold font-sora text-brand-navy mb-3">Innovación Real</h4>
              <p className="text-brand-muted text-sm leading-relaxed">Integramos herramientas BIM en las fases de concepción paramétrica, reduciendo colisiones y optimizando cuantías de materiales.</p>
           </div>
        </div>
      </section>

    </div>
  );
}
