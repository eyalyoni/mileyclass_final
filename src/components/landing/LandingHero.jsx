import React from 'react';
import { ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export default function LandingHero() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800&q=80"
          alt="cars"
          className="w-full h-full object-cover" />
        
        <div className="absolute inset-0 bg-[#0B0B0B]/75" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 max-w-3xl mx-auto">
        <p className="text-[#D4AF37] mb-4 text-lg font-semibold uppercase tracking-widest">מיילי קלאס - רכבים יד 2</p>
        <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight mb-4" dir="rtl">
          מצא את הרכב הבא שלך<br />
          <span className="text-[#D4AF37]">בביטחון מלא</span>
        </h1>
        <p className="text-white/60 text-lg md:text-xl mb-10" dir="rtl">
          רכבים יד 2 עם בדיקה, אחריות ושקיפות מלאה
        </p>

        {/* Primary buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <button onClick={() => window.location.href='/cars'}>
          className="flex items-center gap-2 bg-[#D4AF37] hover:bg-[#c4a030] text-black font-bold px-8 py-3.5 rounded transition-all text-base">
            צפה ברכבים
            <ArrowRight className="w-4 h-4" />
          </button>
          <button onClick={() => scrollTo('#contact')}
          className="flex items-center gap-2 border border-white/30 hover:border-white text-white font-medium px-8 py-3.5 rounded transition-all text-base">
            מכור את הרכב שלך
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Secondary contact */}
        <div className="flex items-center justify-center gap-4">
          <a href={`tel:${siteConfig.phone}`}
          className="flex items-center gap-2 border border-white/20 hover:border-white/50 text-white/70 hover:text-white text-sm px-5 py-2.5 rounded-full transition-all">
            <Phone className="w-4 h-4" />
            התקשר עכשיו
          </a>
          <a href={`https://wa.me/${siteConfig.phoneRaw}`} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 border border-[#25D366]/40 hover:border-[#25D366] text-[#25D366] text-sm px-5 py-2.5 rounded-full transition-all">
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>);

}
