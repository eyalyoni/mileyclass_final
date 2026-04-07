import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Keyboard, Monitor, Phone, Mail, CheckCircle } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

const LAST_UPDATED = '31 במרץ 2026';

export default function Accessibility() {
  return (
    <main id="main-content" className="min-h-screen bg-white" dir="rtl" lang="he">
      {/* Header */}
      <header className="bg-[#0B0B0B] py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-[#D4AF37]" aria-hidden="true" />
            <h1 className="text-3xl md:text-4xl font-bold text-white">הצהרת נגישות</h1>
          </div>
          <p className="text-white/60 text-base mt-3">
            MileyClass Auto Center מחויבת לנגישות דיגיטלית עבור כלל המשתמשים
          </p>
          <p className="text-white/30 text-sm mt-2">עודכן לאחרונה: {LAST_UPDATED}</p>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-12 space-y-10">

        {/* Commitment */}
        <section aria-labelledby="commitment-heading">
          <h2 id="commitment-heading" className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-[#D4AF37] rounded-full inline-block" aria-hidden="true" />
            מחויבות לנגישות
          </h2>
          <p className="text-gray-700 leading-relaxed text-base">
            אנו ב-MileyClass Auto Center מאמינים כי לכל אדם מגיעה גישה שווה למידע ולשירותים באינטרנט.
            אנו פועלים לשפר את נגישות האתר באופן מתמיד ושואפים לעמוד בדרישות תקן הנגישות הישראלי
            (ת"י 5568) ובהנחיות WCAG 2.1 ברמה AA.
          </p>
        </section>

        {/* Implemented adjustments */}
        <section aria-labelledby="adjustments-heading">
          <h2 id="adjustments-heading" className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-[#D4AF37] rounded-full inline-block" aria-hidden="true" />
            התאמות נגישות שבוצעו
          </h2>
          <ul className="space-y-3 text-gray-700">
            {[
              'האתר תומך כיוון קריאה מימין לשמאל (RTL) בעברית מלאה',
              'שפת האתר מוגדרת לעברית (lang="he") לתמיכה בקוראי מסך',
              'מבנה כותרות הירארכי תקין עם כותרת ראשית אחת בלבד לכל עמוד',
              'כל הטפסים כוללים תוויות (labels) המקושרות לשדות הרלוונטיים',
              'תמונות משמעותיות כוללות טקסט חלופי (alt text)',
              'כפתורים וקישורים כוללים שמות נגישים ברורים',
              'ניגודיות צבעים משופרת לתמיכה במשתמשים עם לקויות ראייה',
              'האתר תומך בהגדלה עד 200% ללא שבירת פריסה',
              'עיצוב רספונסיבי לכל גדלי המסך',
              'מבנה סמנטי עם ציוני דרך (landmarks): header, nav, main, footer',
              'ניתן להגדיל ולהקטין את גודל הטקסט, להפעיל ניגודיות גבוהה, וקריאה נוחה דרך כפתור הנגישות',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Keyboard navigation */}
        <section aria-labelledby="keyboard-heading">
          <h2 id="keyboard-heading" className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Keyboard className="w-6 h-6 text-[#D4AF37]" aria-hidden="true" />
            ניווט מקלדת
          </h2>
          <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
            <p className="text-gray-700 mb-4">כל האתר נגיש באמצעות מקלדת בלבד:</p>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li><kbd className="bg-white border border-gray-300 rounded px-2 py-0.5 text-xs font-mono">Tab</kbd> — מעבר לאלמנט הבא הניתן לפוקוס</li>
              <li><kbd className="bg-white border border-gray-300 rounded px-2 py-0.5 text-xs font-mono">Shift + Tab</kbd> — מעבר לאלמנט הקודם</li>
              <li><kbd className="bg-white border border-gray-300 rounded px-2 py-0.5 text-xs font-mono">Enter / Space</kbd> — הפעלת כפתורים וקישורים</li>
              <li><kbd className="bg-white border border-gray-300 rounded px-2 py-0.5 text-xs font-mono">Escape</kbd> — סגירת תפריטים ודיאלוגים</li>
            </ul>
          </div>
        </section>

        {/* Screen readers */}
        <section aria-labelledby="screenreader-heading">
          <h2 id="screenreader-heading" className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Monitor className="w-6 h-6 text-[#D4AF37]" aria-hidden="true" />
            תמיכה בקוראי מסך
          </h2>
          <p className="text-gray-700 leading-relaxed">
            האתר בנוי עם HTML סמנטי ותכונות ARIA בהתאם, כדי לתמוך בקוראי מסך כגון NVDA, JAWS ו-VoiceOver.
            הודעות אישור ושגיאה בטפסים מוצהרות לקוראי מסך.
            כותרות עמוד, ניווט ראשי, תוכן ראשי ופוטר מסומנים כ-landmarks.
          </p>
        </section>

        {/* Compliance */}
        <section aria-labelledby="compliance-heading">
          <h2 id="compliance-heading" className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-[#D4AF37] rounded-full inline-block" aria-hidden="true" />
            תאימות לתקני נגישות
          </h2>
          <p className="text-gray-700 leading-relaxed">
            האתר שואף לעמוד בדרישות <strong>תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות)</strong>
            ובהנחיות WCAG 2.1 ברמה AA. אנו ממשיכים לשפר ולבדוק את רמת הנגישות באתר באופן שוטף.
            יתכן כי חלק מהתכנים עדיין אינם נגישים במלואם — נשמח לקבל פניות בנושא.
          </p>
        </section>

        {/* Contact */}
        <section aria-labelledby="contact-heading" className="bg-[#0B0B0B] rounded-2xl p-8 text-white">
          <h2 id="contact-heading" className="text-2xl font-bold text-white mb-2">יצירת קשר בנושא נגישות</h2>
          <p className="text-white/60 mb-6 leading-relaxed">
            אם נתקלתם בבעיית נגישות באתר, נשמח שתעדכנו אותנו כדי שנוכל לטפל בכך.
          </p>
          <dl className="space-y-4">
            <div className="flex items-start gap-3">
              <dt className="text-[#D4AF37] font-semibold w-36 flex-shrink-0">אחראי נגישות:</dt>
              <dd className="text-white">יוני אייל</dd>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" aria-hidden="true" />
              <div>
                <dt className="sr-only">טלפון</dt>
                <dd>
                  <a href="tel:0535552345" className="text-white hover:text-[#D4AF37] transition-colors focus:outline-none focus:ring-2 focus:ring-[#D4AF37] rounded">
                    053-555-2345
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" aria-hidden="true" />
              <div>
                <dt className="sr-only">אימייל</dt>
                <dd>
                  <a href="mailto:yonibuiss@gmail.com" className="text-white hover:text-[#D4AF37] transition-colors focus:outline-none focus:ring-2 focus:ring-[#D4AF37] rounded">
                    yonibuiss@gmail.com
                  </a>
                </dd>
              </div>
            </div>
          </dl>
          <p className="mt-6 text-white/50 text-sm">
            אנו מתחייבים לטפל בכל פנייה בנושא נגישות בתוך 5 ימי עסקים.
          </p>
        </section>

        <div className="text-center pt-4 pb-8">
          <Link to="/" className="text-[#D4AF37] hover:underline focus:outline-none focus:ring-2 focus:ring-[#D4AF37] rounded px-2 py-1">
            ← חזרה לדף הבית
          </Link>
        </div>
      </div>
    </main>
  );
}