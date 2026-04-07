import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Award, Headphones, Zap, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

const whyUs = [
  { icon: Shield, title: 'רכבים נבדקים בקפידה', desc: 'כל רכב עובר בדיקה קפדנית של 150 נקודות לפני שמוצע למכירה.' },
  { icon: Headphones, title: 'ליווי אישי עד סגירת עסקה', desc: 'אנחנו לא מוכרים ונעלמים – נלווה אותך מהרגע הראשון ועד שהמפתחות בידיים שלך.' },
  { icon: Zap, title: 'פתרונות מימון מותאמים', desc: 'עובדים עם מספר גופי מימון כדי למצוא את ההצעה הטובה ביותר עבורך.' },
  { icon: Award, title: 'שירות מהיר ואמין', desc: 'שקיפות מלאה, מחירים הוגנים, ואין הפתעות בדרך.' },
];

export default function About() {
  return (
    <>
      <title>מי אנחנו | MileyClass רכבים יד 2 באשקלון</title>
      <meta name="description" content="סוכנות רכב אמינה באשקלון עם רכבי יד 2, שירות אישי ואפשרויות מימון" />

      <div className="min-h-screen bg-white" dir="rtl">
        {/* Hero */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 pt-32 pb-20 px-4 text-white text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block bg-blue-600/30 border border-blue-400/30 text-blue-300 text-xs font-mono px-4 py-1.5 rounded-full mb-5">
              הסיפור שלנו
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-5">
              מי אנחנו – {siteConfig.businessName}
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">
              {siteConfig.businessName} היא סוכנות רכב המתמחה במכירת רכבי יד 2 אמינים, חסכוניים ומשפחתיים באשקלון,
              עם דגש על שקיפות, שירות אישי ומחירים הוגנים.
            </p>
          </motion.div>
        </div>

        {/* Our Story */}
        <section className="py-16 px-4 max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block bg-orange-100 text-orange-700 text-xs font-mono px-4 py-1.5 rounded-full mb-3">
              הסיפור שלנו
            </span>
            <h2 className="text-3xl font-black text-slate-900">רכב אמין, מחיר הוגן – בלי הפתעות</h2>
          </div>
          <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-4 text-base">
            <p>
              הקמנו את {siteConfig.businessName} מתוך אמונה פשוטה: רכישת רכב יד 2 לא צריכה להיות חוויה מלחיצה.
              שנים בתחום לימדו אותנו שמה שלקוחות באמת מחפשים זה לא רק מחיר טוב – אלא מישהו שאפשר לסמוך עליו.
            </p>
            <p>
              אנחנו בודקים כל רכב בקפידה לפני שהוא מגיע למלאי שלנו, מסבירים לכל קונה בדיוק מה מצב הרכב,
              ולא מוסיפים עמלות נסתרות בסוף. מה שאתה רואה – זה מה שאתה מקבל.
            </p>
            <p>
              אנחנו ממוקמים באשקלון ומשרתים לקוחות מכל הדרום. הגאווה שלנו היא הלקוחות שחוזרים אלינו – ושולחים
              את החברים והמשפחה שלהם.
            </p>
          </div>
        </section>

        {/* Why Us */}
        <section className="py-16 px-4 bg-slate-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block bg-blue-100 text-blue-700 text-xs font-mono px-4 py-1.5 rounded-full mb-3">
                היתרון שלנו
              </span>
              <h2 className="text-3xl font-black text-slate-900">למה לבחור ב{siteConfig.businessName}?</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {whyUs.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                      <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-gradient-to-l from-blue-600 to-blue-700 text-white text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-black mb-4">מחפשים רכב? אנחנו כאן בשבילכם</h2>
            <p className="text-blue-100 mb-8">בואו לראות את המלאי שלנו או פשוט דברו איתנו – ללא התחייבות</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/cars"
                className="px-8 py-4 rounded-xl bg-white text-blue-700 font-bold hover:bg-blue-50 transition-all hover:scale-105"
              >
                🚗 צפה ברכבים
              </Link>
              <a
                href={`https://wa.me/${siteConfig.phoneRaw}?text=שלום, אני מעוניין בייעוץ`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                דבר איתנו
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}