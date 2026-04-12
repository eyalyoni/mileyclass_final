import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

const navLinks = [
{ label: 'ראשי', href: '#hero' },
{ label: 'אודות', href: '#about' },
  { label: 'רכבים', href: '/cars' },
{ label: 'צור קשר', href: '#contact' }];


export default function LandingNavbar() {
  const [open, setOpen] = useState(false);
    const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const scrollTo = (href) => {
    if (href.startsWith('/')) { navigate(href); return; }
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav role="navigation" aria-label="ניווט ראשי" className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0B0B0B]/95 backdrop-blur-md shadow-lg' : 'bg-[#0B0B0B]'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src={siteConfig.logo} alt={siteConfig.businessName} className="h-36 w-auto object-contain" />
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) =>
          <button key={l.label} onClick={() => scrollTo(l.href)}
          className="text-white/70 hover:text-white text-sm font-medium transition-colors">
              {l.label}
            </button>
          )}
          <a href={`tel:${siteConfig.phone}`}
          className="flex items-center gap-2 bg-[#D4AF37] hover:bg-[#c4a030] text-black font-bold text-sm px-4 py-2 rounded transition-all">
            <Phone className="w-3.5 h-3.5" />
            התקשר עכשיו
          </a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} aria-label={open ? 'סגור תפריט' : 'פתח תפריט'} aria-expanded={open} className="md:hidden text-white p-1 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] rounded">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open &&
      <div className="md:hidden bg-[#111] border-t border-white/10 px-6 py-4 space-y-3">
          {navLinks.map((l) =>
        <button key={l.label} onClick={() => scrollTo(l.href)}
        className="block w-full text-right text-white/70 hover:text-white text-sm py-1.5">
              {l.label}
            </button>
        )}
          <a href={`tel:${siteConfig.phone}`}
        className="flex items-center justify-center gap-2 bg-[#D4AF37] text-black font-bold text-sm px-4 py-2.5 rounded mt-2 w-full">
            <Phone className="w-3.5 h-3.5" />
            התקשר עכשיו
          </a>
        </div>
      }
    </nav>);

}
