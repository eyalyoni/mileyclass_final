import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'דוד לוי',
    location: 'אשקלון',
    text: 'קניתי רכב משפחתי ממיילי קלאס ואני מרוצה מאוד. יוני ליווה אותי בכל התהליך, המחיר היה הוגן והרכב במצב מעולה.',
    stars: 5,
    initials: 'ד',
  },
  {
    name: 'שירה כהן',
    location: 'אשדוד',
    text: 'חיפשתי רכב חסכוני לעיר ומצאתי בדיוק מה שרציתי. השירות היה מקצועי, ידעו לענות על כל שאלה.',
    stars: 5,
    initials: 'ש',
  },
  {
    name: 'יוסי אברהם',
    location: 'באר שבע',
    text: 'עשיתי טרייד אין עם הרכב הישן שלי. התהליך היה פשוט ומהיר, ויוני דאג שאהיה מרוצה בסוף. שירות אמין לאמת.',
    stars: 5,
    initials: 'י',
  },
];

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array(count).fill(0).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="py-20 md:py-28 px-4 bg-white" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <div className="flex items-center gap-4 justify-center mb-6">
            <div className="h-px w-16 bg-gold/30" />
            <span className="font-cinzel text-xs tracking-widest text-gold uppercase">לקוחות מרוצים</span>
            <div className="h-px w-16 bg-gold/30" />
          </div>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-gray-900">
            מה <span className="text-gold">הלקוחות</span> אומרים
          </h2>
          <p className="text-gray-400 mt-3 font-mono text-sm">למעלה מ-200 לקוחות מרוצים</p>
        </div>

        {/* Auto Slider */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white border border-gray-200 shadow-sm p-10 md:p-14 text-center rounded-lg"
            >
              <div className="flex justify-center mb-6">
                <Stars count={testimonials[active].stars} />
              </div>
              <p className="font-playfair text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 italic">
                "{testimonials[active].text}"
              </p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center text-gold font-bold text-sm">
                  {testimonials[active].initials}
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900 text-sm">{testimonials[active].name}</p>
                  <p className="text-gray-400 text-xs">{testimonials[active].location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-px transition-all duration-300 ${i === active ? 'w-10 bg-gold' : 'w-4 bg-gray-300'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}