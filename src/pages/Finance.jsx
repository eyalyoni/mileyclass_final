import React from 'react';
import FinanceCalculator from '@/components/finance/FinanceCalculator';

export default function Finance() {
  return (
    <>
      <title>מחשבון מימון לרכב | MileyClass</title>
      <meta name="description" content="חשב החזר חודשי לרכב לפי ריבית פריים ותנאי מימון משתנים" />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-24 pb-16 px-4" dir="rtl">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-mono tracking-widest uppercase px-4 py-1.5 rounded-full mb-3">
              כלי חינמי
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
              מחשבון מימון לרכב
            </h1>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              גלה כמה יעלה לך הרכב בפועל – לפי ריבית פריים ותנאים אישיים
            </p>
          </div>

          <FinanceCalculator />
        </div>
      </div>
    </>
  );
}