import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

const links = [
{ label: 'ראשי', href: '#hero' },
{ label: 'אודות', href: '#about' },
{ label: 'רכבים מומלצים', href: '#cars' },
{ label: 'צור קשר', href: '#contact' }];


export default function LandingFooter() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0B0B] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div dir="rtl">
            <div className="flex items-center gap-1 text-xl font-bold mb-4">
              <span className="text-white">מיילי</span>
              <span className="text-[#D4AF37]">קלאס</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">סוכנות הרכב שלך לרכבי יד 2. אמינות, שקיפות ומחירים הוגנים.

            </p>
          </div>

          {/* Quick links */}
          <div dir="rtl">
            <h4 className="text-white font-bold mb-5">קישורים מהירים</h4>
            <ul className="space-y-3">
              {links.map((l) =>
              <li key={l.label}>
                  <button onClick={() => scrollTo(l.href)}
                className="text-white/50 hover:text-[#D4AF37] text-sm transition-colors">
                    {l.label}
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Contact info */}
          <div dir="rtl">
            <h4 className="text-white font-bold mb-5">פרטי יצירת קשר</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-white/50 text-sm">
                <MapPin className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                {siteConfig.address}
              </li>
              <li className="flex items-center gap-2 text-white/50 text-sm">
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                {siteConfig.phone}
              </li>
              <li className="flex items-center gap-2 text-white/50 text-sm">
                <Mail className="w-4 h-4 text-[#D4AF37]" />
                {siteConfig.email || 'yonibuiss@gmail.com'}
              </li>
            </ul>
          </div>

          {/* Social */}
          










          
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">© 2026 MileyClass. כל הזכויות שמורות.</p>
          <div className="flex gap-5">
            <a href="#" className="text-white/30 hover:text-white text-xs transition-colors">מדיניות פרטיות</a>
            <a href="#" className="text-white/30 hover:text-white text-xs transition-colors">תנאי שירות</a>
            <Link to="/accessibility" className="text-white/30 hover:text-[#D4AF37] text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-[#D4AF37] rounded">הצהרת נגישות</Link>
          </div>
        </div>
      </div>
    </footer>);

}