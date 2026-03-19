import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#4a505e] text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-sm">
        {/* Brand Icon Left */}
        <div className="md:col-span-1 flex items-start">
          <Link to="/" className="flex flex-col">
            <svg width="64" height="64" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Simple geometric representation of the logo icon seen in footer */}
              <rect x="25" y="25" width="20" height="20" fill="white" opacity="0.8"/>
              <rect x="55" y="55" width="20" height="20" fill="white" opacity="0.8"/>
              <path d="M25 55L45 75L25 95" stroke="white" strokeWidth="6" strokeLinecap="square" opacity="0.5"/>
              <path d="M75 45L55 25L75 5" stroke="white" strokeWidth="6" strokeLinecap="square" opacity="0.5"/>
            </svg>
          </Link>
        </div>

        {/* Empresa Col */}
        <div>
          <h4 className="font-sora font-semibold mb-4 text-white">Empresa</h4>
          <ul className="flex flex-col gap-2">
            <li><Link to="/nosotros" className="text-gray-300 hover:text-white transition-colors">Quiénes somos</Link></li>
            <li><Link to="/nosotros" className="text-gray-300 hover:text-white transition-colors">Historia</Link></li>
            <li><Link to="/nosotros" className="text-gray-300 hover:text-white transition-colors">Sostenibilidad</Link></li>
            <li><Link to="/proyectos" className="text-gray-300 hover:text-white transition-colors">Proyectos terminados</Link></li>
            <li><Link to="/contacto" className="text-gray-300 hover:text-white transition-colors">Empleo</Link></li>
          </ul>
        </div>

        {/* Servicios Col */}
        <div>
          <h4 className="font-sora font-semibold mb-4 text-white">Servicios</h4>
          <ul className="flex flex-col gap-2">
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors">Ingeniería</li>
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors">Consultoría</li>
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors">Diseño de proyectos</li>
          </ul>
        </div>

        {/* Contactanos Col */}
        <div>
          <h4 className="font-sora font-semibold mb-4 text-white">Contáctanos</h4>
          <ul className="flex flex-row gap-4">
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors border border-gray-400 p-2 rounded-full">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </li>
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors border border-gray-400 p-2 rounded-full">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </li>
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors border border-gray-400 p-2 rounded-full">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
