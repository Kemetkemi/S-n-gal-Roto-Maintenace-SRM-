import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import React, { useState, useEffect } from 'react';

const LogoUrl = "https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/srm-logo-gradient-vert_2a1b21c1.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location]);

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Expertise', path: '/expertise' },
    { name: 'RSE', path: '/rse' },
    { name: 'À propos', path: '/about' },
  ];

  const onDark = !scrolled && !isOpen;

  return (
    <header className={`fixed top-0 w-full z-50 transition-colors duration-200 border-b ${
      onDark ? 'bg-ink border-steel/40 text-paper' : 'bg-paper border-line text-ink'
    }`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-20 flex justify-between items-center">
        <Link href="/" className="flex items-center outline-none">
          <img src={LogoUrl} alt="SRM, accueil" className="h-10 w-auto" />
        </Link>

        <nav aria-label="Principal" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const active = location === link.path;
            return (
              <Link
                key={link.name}
                href={link.path}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
                  active ? 'border-signal' : 'border-transparent hover:border-current'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="bg-primary text-white hover:bg-primary-dark px-5 py-2.5 text-sm font-semibold"
          >
            Consultation gratuite
          </Link>
        </nav>

        <button
          type="button"
          className="md:hidden p-2 outline-none"
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <nav aria-label="Principal mobile" className="md:hidden bg-paper text-ink border-t border-line">
          <ul className="px-5 py-6 space-y-5">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.path} className="block text-lg font-semibold">{link.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="block bg-primary text-white text-center px-4 py-3 font-semibold">
                Consultation gratuite
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const expertises = [
    { name: 'Pétrole & gaz', path: '/expertise/petrole-gaz' },
    { name: 'Mines & extraction', path: '/expertise/mines' },
    { name: 'Cimenteries', path: '/expertise/cimenterie' },
    { name: 'Agroalimentaire', path: '/expertise/agroalimentaire' },
  ];
  const entreprise = [
    { name: 'À propos', path: '/about' },
    { name: 'Engagement RSE', path: '/rse' },
    { name: 'Confidentialité', path: '/legal/privacy' },
  ];

  return (
    <footer className="bg-ink text-paper/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <img src={LogoUrl} alt="SRM" className="h-12 w-auto mb-6 brightness-0 invert" />
          <p className="text-sm leading-relaxed max-w-sm">
            Sénégal Roto-Maintenance (SRM) est la référence sénégalaise en maintenance d'équipements tournants industriels.
          </p>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-paper font-display font-semibold text-sm mb-5">Expertises</h2>
          <ul className="space-y-3 text-sm">
            {expertises.map((e) => (
              <li key={e.path}><Link href={e.path} className="hover:text-paper underline-offset-4 hover:underline">{e.name}</Link></li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-paper font-display font-semibold text-sm mb-5">Entreprise</h2>
          <ul className="space-y-3 text-sm">
            {entreprise.map((e) => (
              <li key={e.path}><Link href={e.path} className="hover:text-paper underline-offset-4 hover:underline">{e.name}</Link></li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h2 className="text-paper font-display font-semibold text-sm mb-5">Contact</h2>
          <ul className="space-y-3 text-sm">
            <li>Dakar, Sénégal</li>
            <li><a href="mailto:contact@srm-senegal.com" className="hover:text-paper underline-offset-4 hover:underline">contact@srm-senegal.com</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-steel/40">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6 flex flex-col md:flex-row justify-between gap-2 text-xs text-paper/60">
          <p>© {new Date().getFullYear()} SRM - Sénégal Roto-Maintenance. Tous droits réservés.</p>
          <p>Fiers de construire l'industrie de demain.</p>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-paper focus:px-4 focus:py-2">
        Aller au contenu
      </a>
      <Navbar />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
