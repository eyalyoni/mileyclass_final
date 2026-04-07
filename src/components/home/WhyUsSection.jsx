import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { siteConfig } from '@/lib/siteConfig';

export default function WhyUsSection() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-onyx" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&q=80"
              alt="luxury car"
              className="w-full aspect-[4/3] object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-onyx/60 to-transparent" />
            {/* Gold corner accent */}
            <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-gold/40" />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-gold/40" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-gold" />
              <span className="font-cinzel text-xs tracking-widest text-gold uppercase">הסיפור שלנו</span>
            </div>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              אנחנו לא<br />
              <span className="text-gold">עוד מגרש רכבים</span>
            </h2>
            <p className="text-white/50 leading-relaxed mb-6">
              {siteConfig.businessName} הוקמה מתוך אמונה שרכישת רכב יד 2 לא חייבת להיות חוויה מלחיצה.
              אנחנו בוחרים כל רכב בקפידה, בודקים אותו לעומק, ומוכרים אותו בשקיפות מלאה.
            </p>
            <p className="text-white/50 leading-relaxed mb-8">
              שירות אישי מהרגע הראשון ועד שהמפתחות בידיים שלך —
              כי אתה ראוי לרכב שמתאים לך, במחיר שמתאים לך.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: 'לקוחות מרוצים', val: '200+' },
                { label: 'שנות ניסיון', val: '10+' },
                { label: 'נקודות בדיקה', val: '150' },
                { label: 'אחריות', val: '100%' },
              ].map((s, i) => (
                <div key={i} className="border border-white/5 p-4">
                  <p className="font-cinzel text-2xl font-bold text-gold">{s.val}</p>
                  <p className="text-white/30 text-xs mt-1 font-mono">{s.label}</p>
                </div>
              ))}
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-3 border border-gold/40 hover:border-gold hover:bg-gold/5 text-gold font-cinzel text-xs tracking-widest uppercase px-8 py-3 transition-all duration-300"
            >
              קרא עוד אודותינו →
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}