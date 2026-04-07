import React from 'react';
import { Shield, Users, Award, Car, CheckCircle } from 'lucide-react';

const stats = [
{ icon: Car, value: '200+', label: 'רכבים שנמכרו' },
{ icon: Users, value: '95%', label: 'לקוחות מרוצים' },
{ icon: Award, value: '8+', label: 'שנות ניסיון' },
{ icon: Shield, value: '50+', label: 'רכבים זמינים' }];


const points = ['אמינות', 'שקיפות', 'מחירים הוגנים'];

export default function LandingAbout() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div dir="rtl">
            <p className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-3">אודות מיילי קלאס</p>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-2">
              אודות <span className="text-[#D4AF37]">מיילי קלאס</span>
            </h2>
            <p className="text-gray-600 mt-6 mb-6 leading-relaxed text-base">
              אנחנו מאמינים שקניית רכב צריכה להיות חוויה פשוטה, שקופה ומהימנה.
              כל רכב במלאי שלנו עובר בדיקה מקיפה ומגיע עם מסמכים מלאים, ללא הפתעות.
            </p>
            <div className="space-y-3">
              {points.map((p) =>
              <div key={p} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                  <span className="text-gray-800 font-medium">{p}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right: stat cards 2x2 */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ icon: Icon, value, label }) =>
            <div key={label} className="bg-[#0B0B0B] rounded-xl p-6 flex flex-col items-center text-center">
                <Icon className="w-8 h-8 text-[#D4AF37] mb-3" />
                <p className="text-white text-3xl font-bold">{value}</p>
                <p className="text-white/50 text-sm mt-1">{label}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}