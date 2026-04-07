import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Headphones, Eye } from 'lucide-react';

const features = [
  { icon: Shield, title: 'בדיקה לפני קנייה', desc: 'כל רכב עובר בדיקה קפדנית של 150 נקודות', num: '150' },
  { icon: Award, title: 'אחריות מלאה', desc: 'אנחנו עומדים מאחורי כל רכב שאנחנו מוכרים', num: '100%' },
  { icon: Headphones, title: 'מימון בהתאמה אישית', desc: 'פתרונות מימון גמישים המותאמים לצרכיך', num: '24/7' },
  { icon: Eye, title: 'שקיפות מלאה', desc: 'ללא הפתעות, ללא עמלות נסתרות – מה שרואים זה מה שמקבלים', num: '0' },
];

export default function TrustSection() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-white" dir="rtl">
      {/* Gold divider */}
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-16 justify-center">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/30" />
          <span className="text-gold font-cinzel text-xs tracking-widest uppercase px-4">למה לבחור בנו</span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/30" />
        </div>

        <div className="text-center mb-14">
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            לא עוד מגרש רכבים —<br />
            <span className="text-gold">חווית רכישה אחרת לגמרי</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="bg-white border border-gray-200 p-8 group hover:shadow-md transition-all duration-300 rounded-lg"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-6 transition-all duration-300">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <p className="font-cinzel text-3xl font-bold text-gold mb-3">{feat.num}</p>
                <h3 className="font-bold text-gray-900 text-base mb-2">{feat.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feat.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}