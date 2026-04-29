import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import React, { useState, useEffect } from 'react';

const LogoUrl = "https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/srm-logo-gradient-vert_2a1b21c1.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Expertise', path: '/expertise' },
    { name: 'RSE', path: '/rse' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Link href="/">
              <img src={LogoUrl} alt="SRM Logo" className="h-10 w-auto cursor-pointer" />
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.path}>
                <span className={`text-sm font-semibold tracking-wide uppercase cursor-pointer transition-colors duration-200 
                  ${location === link.path ? 'text-primary' : scrolled ? 'text-slate-600 hover:text-primary' : 'text-white/90 hover:text-white'}`}>
                  {link.name}
                </span>
              </Link>
            ))}
            <Link href="/contact">
              <button className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-sm font-medium transition-all text-sm uppercase tracking-wide">
                Consultation Gratuite
              </button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className={scrolled ? 'text-slate-800' : 'text-white'}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-lg border-t border-border">
          <div className="px-4 py-4 flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.path} onClick={() => setIsOpen(false)}>
                <span className={`text-base font-semibold uppercase ${location === link.path ? 'text-primary' : 'text-slate-600'}`}>
                  {link.name}
                </span>
              </Link>
            ))}
            <Link href="/contact" onClick={() => setIsOpen(false)}>
              <button className="bg-primary text-white px-4 py-3 rounded-sm font-medium w-full uppercase tracking-wide">
                Consultation Gratuite
              </button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0f172a] text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <img src={LogoUrl} alt="SRM Logo" className="h-12 w-auto mb-6 brightness-0 invert opacity-90" />
            <p className="text-sm leading-relaxed">
              Sénégal Roto-Maintenance (SRM) est la référence sénégalaise en maintenance d'équipements tournants industriels. Excellence et expertise au service de votre productivité.
            </p>
          </div>
          <div>
            <h4 className="text-white font-display font-semibold mb-6">Expertises</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/expertise/petrole-gaz"><span className="hover:text-white cursor-pointer transition-colors">Pétrole & Gaz</span></Link></li>
              <li><Link href="/expertise/mines"><span className="hover:text-white cursor-pointer transition-colors">Mines & Extraction</span></Link></li>
              <li><Link href="/expertise/cimenterie"><span className="hover:text-white cursor-pointer transition-colors">Cimenteries</span></Link></li>
              <li><Link href="/expertise/agroalimentaire"><span className="hover:text-white cursor-pointer transition-colors">Agroalimentaire</span></Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-display font-semibold mb-6">Entreprise</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about"><span className="hover:text-white cursor-pointer transition-colors">À Propos</span></Link></li>
              <li><Link href="/rse"><span className="hover:text-white cursor-pointer transition-colors">Notre Engagement RSE</span></Link></li>
              <li><Link href="/legal/privacy"><span className="hover:text-white cursor-pointer transition-colors">Confidentialité</span></Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-display font-semibold mb-6">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <span className="w-5">📍</span>
                <span>Dakar, Sénégal</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-5">✉️</span>
                <span>contact@srm-senegal.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© {new Date().getFullYear()} SRM - Sénégal Roto-Maintenance. Tous droits réservés.</p>
          <p className="mt-4 md:mt-0 italic tracking-wide text-primary-light">
            "Fière de construire l'industrie de demain"
          </p>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-primary/20">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
