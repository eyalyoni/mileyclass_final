import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export default function HeroSection() {
  const [popup, setPopup] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setPopup(true), 6000);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-onyx" dir="rtl">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1800&q=80"
          alt="luxury car"
          className="w-full h-full object-cover opacity-25"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/80 to-onyx/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-onyx/60 via-transparent to-onyx/60" />
      </div>

      {/* Gold line top */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 border border-gold/30 bg-gold/5 backdrop-blur-sm text-gold px-5 py-2 rounded-full text-xs font-cinzel tracking-widest mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            {siteConfig.businessName} — {siteConfig.address}
          </motion.div>

          {/* Headline */}
          <h1 className="font-playfair text-4xl sm:text-6xl md:text-7xl font-bold leading-tight tracking-tight mb-6 text-white">
            יותר ממגרש רכבים —<br />
            <span className="text-gold">חווית רכישה אחרת</span>
          </h1>

          {/* Sub */}
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            רכבים יד 2 באשקלון עם אמינות, אחריות ושירות ללא פשרות.<br />
            <span className="text-white/80">כי אתה ראוי לרכב שמתאים לך.</span>
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              to="/cars"
              className="w-full sm:w-auto px-10 py-4 rounded-sm bg-gold hover:bg-gold-light text-onyx font-bold text-base tracking-wide transition-all duration-300 hover:scale-105 shadow-lg shadow-gold/20"
            >
              צפה ברכבים
            </Link>
            <a
              href={`https://wa.me/${siteConfig.phoneRaw}?text=שלום, אני מעוניין בייעוץ חינם`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-4 rounded-sm border border-white/20 hover:border-gold/60 text-white hover:text-gold font-medium text-base tracking-wide transition-all duration-300 backdrop-blur-sm"
            >
              קבל ייעוץ חינם
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-white/40 text-xs font-mono tracking-widest">
            <span className="flex items-center gap-2"><span className="text-gold">✦</span> אחריות מלאה</span>
            <span className="flex items-center gap-2"><span className="text-gold">✦</span> בדיקה לפני קנייה</span>
            <span className="flex items-center gap-2"><span className="text-gold">✦</span> מימון גמיש</span>
            <span className="flex items-center gap-2"><span className="text-gold">✦</span> ליווי אישי</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-white/20 text-xs font-mono tracking-widest">SCROLL</span>
        <ChevronDown className="w-4 h-4 text-gold/40" />
      </motion.div>

      {/* Popup */}
      {popup && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-24 right-4 z-50 bg-[#111] border border-gold/30 rounded-sm shadow-2xl shadow-black/60 p-5 max-w-xs w-full"
          dir="rtl"
        >
          <button
            onClick={() => setPopup(false)}
            className="absolute top-3 left-3 text-white/30 hover:text-white text-xs"
          >✕</button>
          <p className="text-gold text-xs font-cinzel tracking-widest mb-2">הצעה אישית עבורך</p>
          <p className="text-white font-bold text-base mb-3">קבל הצעה לרכב שמתאים לך</p>
          <a
            href={`https://wa.me/${siteConfig.phoneRaw}?text=שלום, אני מעוניין לקבל הצעה מותאמת אישית`}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center py-2.5 bg-gold hover:bg-gold-light text-onyx font-bold text-sm rounded-sm transition-all"
          >
            💬 דבר איתנו עכשיו
          </a>
        </motion.div>
      )}

      {/* Gold bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    </section>
  );
}