import React, { useState } from 'react';
import { X, Send, Loader2, CheckCircle2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import emailjs from '@emailjs/browser';
import { Lead } from '@/api/supabaseClient';
import { siteConfig } from '@/lib/siteConfig';

export default function LeadModal({ onClose, monthlyPayment }) {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    const fullMessage = `בקשת הצעת מימון. החזר משוער: ₪${monthlyPayment}/חודש. ${form.message}`;
    try {
      await Lead.create({
        name: form.name,
        phone: form.phone,
        message: fullMessage,
        status: 'new',
      });

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          phone: form.phone,
          email: 'לא סופק',
          message: fullMessage,
          vehicle_title: 'בקשת מימון',
          to_name: siteConfig.contactPerson,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setSent(true);
    } catch (err) {
      console.error('LeadModal error:', err);
      setSent(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-4 h-4 text-slate-500" />
        </button>

        {sent ? (
          <div className="text-center py-8">
            <CheckCircle2 className="w-14 h-14 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-black text-slate-900 mb-2">הפנייה נשלחה!</h3>
            <p className="text-slate-500">נציג יחזור אליך בהקדם עם הצעה מותאמת אישית</p>
            <Button className="mt-6 w-full" onClick={onClose}>סגור</Button>
          </div>
        ) : (
          <>
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-mono px-3 py-1.5 rounded-full mb-3">
                ✅ בדיקה ללא התחייבות
              </div>
              <h3 className="text-2xl font-black text-slate-900">קבל הצעת מימון</h3>
              <p className="text-slate-500 text-sm mt-1">
                תוך 5 דקות נציג יחזור אליך עם הצעה מותאמת
              </p>
              {monthlyPayment && (
                <div className="mt-3 bg-blue-50 rounded-xl p-3">
                  <span className="text-sm text-slate-600">ההחזר המשוער שלך:</span>
                  <div className="text-2xl font-black text-blue-600">₪{monthlyPayment.toLocaleString()}/חודש</div>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <Input
                placeholder="שם מלא"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                required
              />
              <Input
                placeholder="טלפון *"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                required
              />
              <Input
                placeholder="הרכב שמעניין אותך (אופציונלי)"
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              />

              <Button
                type="submit"
                disabled={sending}
                className="w-full h-12 text-base font-bold bg-blue-600 hover:bg-blue-700"
              >
                {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                חזרו אליי עם הצעה
              </Button>

              <a
                href={`https://wa.me/${siteConfig.phoneRaw}?text=שלום, אני מעוניין בהצעת מימון לרכב`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-lg border border-slate-200 text-sm font-medium hover:bg-slate-50 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-green-500" />
                דבר איתנו בוואטסאפ
              </a>
            </form>

            <p className="text-center text-xs text-slate-400 mt-4">
              * החישוב להמחשה בלבד, בכפוף לאישור מימון
            </p>
          </>
        )}
      </div>
    </div>
  );
}
