import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '@/lib/siteConfig';

const navLinks = [
  { label: 'אודות', path: '/about' },
  { label: 'מימון', path: '/finance' },
  { label: 'רכבים', path: '/cars' },
  { label: 'ראשי', path: '/' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  return (
    <nav
      role="navigation"
      aria-label="ניווט ראשי"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm'
          : 'bg-transparent'
      }`}
      dir="rtl"
    >


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            {siteConfig.logo ? (
              <img src={siteConfig.logo} alt={siteConfig.businessName} className="h-8 w-auto object-contain brightness-90" />
            ) : (
              <span className="font-cinzel font-bold text-xl text-gold tracking-widest">{siteConfig.businessName}</span>
            )}
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-mono text-xs tracking-widest uppercase transition-colors duration-200 ${
                  location.pathname === link.path ? 'text-gold' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/favorites" aria-label="מועדפים" className="p-2 text-gray-400 hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded">
              <Heart className="w-4 h-4" />
            </Link>
            <Link
              to="/cars"
              className="px-6 py-2.5 bg-gold hover:bg-gold-light text-onyx font-bold text-xs tracking-widest uppercase rounded-sm transition-all duration-300"
            >
              צפה ברכבים
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'סגור תפריט' : 'פתח תפריט'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="md:hidden p-2 text-gray-600 hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-200 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4" dir="rtl">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block font-mono text-sm tracking-widest uppercase ${
                    location.pathname === link.path ? 'text-gold' : 'text-gray-700'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={`https://wa.me/${siteConfig.phoneRaw}?text=שלום, אני מעוניין ברכב`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3 border border-gold/40 text-gold font-cinzel text-sm tracking-widest uppercase mt-4"
              >
                💬 WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}