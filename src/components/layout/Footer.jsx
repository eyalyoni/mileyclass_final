import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, User, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export default function Footer() {
  return (
    <footer className="bg-[#060606] border-t border-white/5 text-white" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            {siteConfig.logo ? (
              <img src={siteConfig.logo} alt={siteConfig.businessName} className="h-10 w-auto object-contain mb-5 brightness-90" />
            ) : (
              <h3 className="font-cinzel font-bold text-2xl text-gold mb-5 tracking-widest">{siteConfig.businessName}</h3>
            )}
            <p className="text-white/30 text-sm leading-relaxed max-w-xs font-light">
              {siteConfig.slogan}<br />
              חווית רכישה אחרת — באשקלון והסביבה.
            </p>
            <div className="mt-6 h-px w-16 bg-gold/30" />
          </div>

          {/* Links */}
          <div>
            <h3 className="font-cinzel text-xs tracking-widest text-gold mb-6 uppercase">ניווט</h3>
            <div className="space-y-3">
              {[
                { to: '/', label: 'דף הבית' },
                { to: '/cars', label: 'רכבים למכירה' },
                { to: '/finance', label: 'מימון' },
                { to: '/about', label: 'אודות' },
                { to: '/favorites', label: 'מועדפים' },
              ].map(l => (
                <Link key={l.to} to={l.to} className="block text-sm text-white/30 hover:text-gold transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-cinzel text-xs tracking-widest text-gold mb-6 uppercase">צור קשר</h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-sm text-white/30">
                <User className="w-3.5 h-3.5 text-gold/60 flex-shrink-0" />
                <span>{siteConfig.contactPerson}</span>
              </div>
              <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 text-sm text-white/30 hover:text-gold transition-colors">
                <Phone className="w-3.5 h-3.5 text-gold/60 flex-shrink-0" />
                <span>{siteConfig.phone}</span>
              </a>
              <div className="flex items-center gap-2 text-sm text-white/30">
                <MapPin className="w-3.5 h-3.5 text-gold/60 flex-shrink-0" />
                <span>{siteConfig.address}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 border border-white/10 hover:border-gold/40 text-white/40 hover:text-gold text-sm transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                התקשר
              </a>
              <a
                href={`https://wa.me/${siteConfig.phoneRaw}?text=שלום, אני מעוניין ברכב`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366]/20 text-[#25D366] text-sm transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/15 font-mono">
            © {new Date().getFullYear()} {siteConfig.businessName}. כל הזכויות שמורות.
          </p>
          <div className="flex items-center gap-6">
            <p className="text-xs text-white/10 font-mono">
              רכב יד 2 · רכב חסכוני · רכב משפחתי · אשקלון
            </p>
            <Link
              to="/accessibility"
              className="text-xs text-white/30 hover:text-[#D4AF37] transition-colors focus:outline-none focus:ring-2 focus:ring-[#D4AF37] rounded px-1"
            >
              הצהרת נגישות
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}