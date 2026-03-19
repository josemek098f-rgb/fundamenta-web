import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button, Drawer } from 'antd';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Nosotros', path: '/nosotros' },
    { name: 'Proyectos', path: '/proyectos' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md border-b border-gray-200 py-3 shadow-sm' : 'bg-white py-5 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold font-sora text-brand-dark tracking-widest leading-none">
              FUNDAMENTA <span className="text-brand-navy">ING</span>
            </span>
          </div>
          <span className="text-[0.6rem] text-brand-muted tracking-widest mt-1">PROYECTOS DE INGENIERÍA - CONSULTORIA</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`text-sm tracking-wide font-medium transition-colors hover:text-brand-navy ${
                    location.pathname === link.path ? 'text-brand-navy font-semibold' : 'text-brand-muted'
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/contacto">
            <Button type="primary" size="large" className="font-semibold px-6 border-0">
              CONTACTO
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-brand-dark"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open Menu"
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Drawer */}
      <Drawer
        placement="right"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        closeIcon={<X color="#1F2937" />}
        styles={{
          body: { backgroundColor: '#FFFFFF', padding: 0 },
          header: { backgroundColor: '#FFFFFF', borderBottom: '1px solid #E5E7EB' }
        }}
      >
        <div className="flex flex-col p-6 gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-lg font-sora transition-colors ${
                location.pathname === link.path ? 'text-brand-navy font-semibold' : 'text-brand-dark'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contacto" onClick={() => setMobileMenuOpen(false)}>
            <Button type="primary" size="large" block className="mt-4 font-semibold">
              CONTACTO
            </Button>
          </Link>
        </div>
      </Drawer>
    </nav>
  );
};

export default Navbar;
