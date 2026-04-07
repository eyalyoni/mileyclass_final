import React from 'react';
import { Search, FileText, CreditCard, Car, Phone, ClipboardCheck, Banknote } from 'lucide-react';

const buySteps = [
{ icon: Search, num: '1', title: 'בחר את הרכב שלך', text: 'עיין במלאי שלנו ובחר את הרכב המתאים לצרכים ולתקציב שלך.' },
{ icon: FileText, num: '2', title: 'בדיקה ואימות', text: 'בדוק את מצב הרכב, מסמכיו והיסטוריה שלו. נסיעת מבחן זמינה.' },
{ icon: CreditCard, num: '3', title: 'ביצוע תשלום', text: 'עיבוד תשלום בטוח עם תמחור שקוף וללא עמלות נסתרות.' },
{ icon: Car, num: '4', title: 'נסיעה לדרך', text: 'השלם את הניירת וצא עם הרכב החדש שלך — עוד היום.' }];


const sellSteps = [
{ icon: Phone, num: '1', title: 'צור קשר איתנו', text: 'התקשר או שלח WhatsApp עם פרטי הרכב שלך. נתאם בדיקה.' },
{ icon: ClipboardCheck, num: '2', title: 'בדיקה חינמית', text: 'המומחים שלנו יבדקו את הרכב שלך ויספקו הערכת שווי הוגנת.' },
{ icon: Banknote, num: '3', title: 'קבל תשלום', text: 'קבל את ההצעה שלנו ותקבל תשלום מיידי. מהיר, בטוח ופשוט.' }];


function Step({ icon: Icon, num, title, text }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#D4AF37] flex items-center justify-center">
        <Icon className="w-5 h-5 text-black" />
      </div>
      <div>
        <h4 className="text-white font-bold text-base mb-1">{num}. {title}</h4>
        <p className="text-white/50 text-sm leading-relaxed">{text}</p>
      </div>
    </div>);

}

export default function LandingHowItWorks() {
  return (
    <section className="py-24 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white">איך זה עובד?

          </h2>
          <p className="text-white/50 mt-4">תהליך פשוט ושקוף לקנייה ומכירה של רכבים</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Buy */}
          <div>
            <h3 className="text-[#D4AF37] font-bold text-xl mb-8" dir="rtl">קניית רכב</h3>
            <div className="space-y-8" dir="rtl">
              {buySteps.map((s) => <Step key={s.num} {...s} />)}
            </div>
          </div>

          {/* Sell */}
          <div>
            <h3 className="text-[#D4AF37] font-bold text-xl mb-8" dir="rtl">מכירת רכב</h3>
            <div className="space-y-8" dir="rtl">
              {sellSteps.map((s) => <Step key={s.num} {...s} />)}
            </div>
          </div>
        </div>
      </div>
    </section>);

}