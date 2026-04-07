import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calculator, ArrowLeft } from 'lucide-react';

export default function FinanceTeaser() {
  return (
    <section className="py-12 px-4 bg-gradient-to-l from-blue-600 to-blue-700" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-6 text-white"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <Calculator className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-black">בוא לחשב את ההחזר החודשי שלך</h2>
              <p className="text-blue-100 text-sm mt-1">מחשבון מימון חינמי – תוצאות מיידיות, ללא התחייבות</p>
            </div>
          </div>
          <Link
            to="/finance"
            className="flex items-center gap-2 px-8 py-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-lg shadow-orange-500/30 transition-all hover:scale-105 whitespace-nowrap"
          >
            <Calculator className="w-5 h-5" />
            לחישוב מיידי
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}