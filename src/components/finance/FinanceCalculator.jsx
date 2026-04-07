import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Zap, MessageCircle, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LeadModal from './LeadModal';

const TERM_OPTIONS = [12, 24, 36, 48, 60];

function SliderField({ label, value, min, max, step, onChange, format }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <label className="text-sm font-medium text-slate-700">{label}</label>
        <span className="text-sm font-bold text-blue-600">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-slate-200 accent-blue-600"
      />
      <div className="flex justify-between text-xs text-slate-400 mt-1">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}

export default function FinanceCalculator({ compact = false }) {
  const [price, setPrice] = useState(120000);
  const [downPayment, setDownPayment] = useState(30000);
  const [term, setTerm] = useState(36);
  const [primeRate, setPrimeRate] = useState(6);
  const [spread, setSpread] = useState(2);
  const [showModal, setShowModal] = useState(false);

  const results = useMemo(() => {
    const principal = price - downPayment;
    if (principal <= 0) return { monthly: 0, totalRate: primeRate + spread, total: downPayment, totalInterest: 0 };

    const annualRate = (primeRate + spread) / 100;
    const monthlyRate = annualRate / 12;
    const n = term;

    let monthly;
    if (monthlyRate === 0) {
      monthly = principal / n;
    } else {
      monthly = (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
    }

    const total = monthly * n + downPayment;
    const totalInterest = total - price;

    return {
      monthly: Math.round(monthly),
      totalRate: primeRate + spread,
      total: Math.round(total),
      totalInterest: Math.round(totalInterest),
    };
  }, [price, downPayment, term, primeRate, spread]);

  const loanAmount = price - downPayment;

  return (
    <div className={`bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden ${compact ? '' : ''}`} dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-l from-blue-600 to-blue-700 px-6 py-5 text-white">
        <div className="flex items-center gap-2 mb-1">
          <Zap className="w-5 h-5 text-yellow-300" />
          <span className="font-black text-lg">מחשבון מימון חינמי</span>
        </div>
        <p className="text-blue-100 text-sm">גלה את ההחזר החודשי שלך תוך שניות</p>
      </div>

      <div className={`p-6 ${compact ? '' : 'grid md:grid-cols-2 gap-8'}`}>
        {/* Inputs */}
        <div className="space-y-5">
          <SliderField
            label="מחיר הרכב"
            value={price}
            min={30000}
            max={500000}
            step={5000}
            onChange={setPrice}
            format={(v) => `₪${v.toLocaleString()}`}
          />
          <SliderField
            label="מקדמה"
            value={downPayment}
            min={0}
            max={price - 10000}
            step={5000}
            onChange={(v) => setDownPayment(Math.min(v, price - 10000))}
            format={(v) => `₪${v.toLocaleString()}`}
          />

          {/* Term selector */}
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">תקופת מימון</label>
            <div className="flex gap-2">
              {TERM_OPTIONS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTerm(t)}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold border transition-all ${
                    term === t
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="text-center text-xs text-slate-400 mt-1">חודשים</div>
          </div>

          {!compact && (
            <>
              <SliderField
                label="ריבית פריים (%)"
                value={primeRate}
                min={3}
                max={10}
                step={0.25}
                onChange={setPrimeRate}
                format={(v) => `${v}%`}
              />
              <SliderField
                label="תוספת ריבית (%)"
                value={spread}
                min={0}
                max={5}
                step={0.25}
                onChange={setSpread}
                format={(v) => `${v}%`}
              />
            </>
          )}
        </div>

        {/* Results */}
        <div className="flex flex-col gap-4">
          {/* Psychological hook */}
          <div className="bg-blue-50 rounded-xl p-3 text-center border border-blue-100">
            <p className="text-blue-700 font-bold text-sm">
              💡 ההחזר שלך יכול להתחיל מ־₪{results.monthly > 0 ? results.monthly.toLocaleString() : '0'} לחודש
            </p>
          </div>

          {/* Main monthly result */}
          <motion.div
            key={results.monthly}
            initial={{ scale: 0.95, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-center text-white"
          >
            <div className="text-slate-400 text-sm mb-1">ההחזר החודשי</div>
            <div className="text-5xl font-black text-white mb-1">
              ₪{results.monthly.toLocaleString()}
            </div>
            <div className="text-slate-400 text-sm">לחודש</div>
            <div className="mt-3 text-xs text-blue-300 font-mono">
              הריבית הכוללת שלך: {results.totalRate}%
            </div>
          </motion.div>

          {/* Summary stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'סה״כ לתשלום', value: `₪${results.total.toLocaleString()}` },
              { label: 'סה״כ ריבית', value: `₪${results.totalInterest.toLocaleString()}` },
              { label: 'הלוואה', value: `₪${loanAmount.toLocaleString()}` },
            ].map((item) => (
              <div key={item.label} className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
                <div className="text-xs text-slate-500 mb-1">{item.label}</div>
                <div className="font-bold text-sm text-slate-900">{item.value}</div>
              </div>
            ))}
          </div>

          {/* Urgency */}
          <div className="flex items-center gap-2 text-orange-600 bg-orange-50 rounded-xl px-4 py-2.5 border border-orange-100">
            <span className="text-base">🔥</span>
            <p className="text-sm font-medium">הרכבים עם תנאי מימון כאלה נחטפים מהר</p>
          </div>

          {/* Trust + CTA */}
          <div className="flex items-center justify-center gap-2 text-green-700 text-sm">
            <Shield className="w-4 h-4" />
            <span>בדיקה ללא התחייבות</span>
          </div>

          <Button
            onClick={() => setShowModal(true)}
            className="w-full h-12 text-base font-black bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-500/25"
          >
            קבל הצעת מימון תוך 5 דקות ←
          </Button>

          <p className="text-center text-xs text-slate-400">
            * החישוב להמחשה בלבד, בכפוף לאישור מימון
          </p>
        </div>
      </div>

      {showModal && (
        <LeadModal onClose={() => setShowModal(false)} monthlyPayment={results.monthly} />
      )}
    </div>
  );
}