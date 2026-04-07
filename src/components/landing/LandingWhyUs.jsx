import React from 'react';
import { Shield, CheckCircle, DollarSign, Lock, Award, Zap } from 'lucide-react';

const reasons = [
{ icon: Shield, title: 'אמון ושקיפות', text: 'עסקאות הוגנות עם גילוי מלא של היסטוריית הרכב ומצבו.' },
{ icon: CheckCircle, title: 'בדיקה איכותית', text: 'כל רכב עובר בדיקה יסודית על ידי מכונאים מוסמכים.' },
{ icon: DollarSign, title: 'מחירים הוגנים', text: 'מחירים תחרותיים המותאמים לשוק הישראלי.' },
{ icon: Lock, title: 'תשלום בטוח', text: 'ערוצי תשלום בטוחים ומאומתים לשקט נפשי שלך.' },
{ icon: Award, title: 'רקורד מוכח', text: 'שנות ניסיון של מצוינות בשוק הרכב הישראלי.' },
{ icon: Zap, title: 'עיבוד מהיר', text: 'ניירת מהירה ומסירה באותו יום על עסקאות שהושלמו.' }];


export default function LandingWhyUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-3">היתרונות שלנו</p>
          <h2 className="text-4xl md:text-5xl font-bold text-black">
            למה לבחור <span className="text-[#D4AF37]">מיילי קלאס</span>
          </h2>
          <p className="text-gray-500 mt-4" dir="rtl">חווה את ההבדל עם סוכנות הרכב הישראלית המהימנה</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map(({ icon: Icon, title, text }) =>
          <div key={title} className="bg-[#F7F7F7] rounded-xl p-6 hover:shadow-md transition-all duration-300 group" dir="rtl">
              <div className="w-11 h-11 rounded-full bg-[#D4AF37] flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-black" />
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{text}</p>
            </div>
          )}
        </div>
      </div>
    </section>);

}