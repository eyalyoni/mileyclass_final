import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const categories = [
  { name: 'SUV', label: 'רכבי שטח', image: 'https://media.base44.com/images/public/69c05cfba863ef1b1af24783/388f4ce65_generated_b0dd1066.png', count: '24+' },
  { name: 'Sedan', label: 'סדאן', image: 'https://media.base44.com/images/public/69c05cfba863ef1b1af24783/70ec4d448_generated_e1e8dac2.png', count: '38+' },
  { name: 'Electric', label: 'חשמלי', image: 'https://media.base44.com/images/public/69c05cfba863ef1b1af24783/7e0551bb5_generated_54771761.png', count: '16+' },
  { name: 'Sport', label: 'ספורט', image: 'https://media.base44.com/images/public/69c05cfba863ef1b1af24783/0e9a5ebee_generated_15151e49.png', count: '12+' },
];

export default function CategoriesSection() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" dir="rtl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-px bg-primary" />
        <span className="font-mono text-xs tracking-widest text-primary uppercase">CATEGORIES</span>
      </div>
      <h2 className="text-3xl md:text-4xl font-inter font-bold mb-12">
        בחר את <span className="text-primary">הקטגוריה</span> שלך
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Link
              to={`/cars?category=${cat.name}`}
              className="group relative block aspect-[3/4] rounded-xl overflow-hidden"
            >
              <img
                src={cat.image}
                alt={cat.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              
              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <span className="font-mono text-[10px] text-primary tracking-widest">{cat.count} רכבים</span>
                <h3 className="text-lg md:text-xl font-bold mt-1">{cat.label}</h3>
                <div className="w-0 group-hover:w-full h-px bg-primary transition-all duration-500 mt-2" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}