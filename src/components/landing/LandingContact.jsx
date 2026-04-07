import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, Send, Loader2, CheckCircle2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { Lead } from '@/api/supabaseClient';
import { siteConfig } from '@/lib/siteConfig';

export default function LandingContact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await Lead.create({ ...form, status: 'new' });

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          phone: form.phone,
          email: 'לא סופק',
          message: form.message || 'פנייה מדף הנחיתה',
          vehicle_title: 'כללי',
          to_name: siteConfig.contactPerson,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setSent(true);
    } catch (err) {
      console.error('LandingContact error:', err);
      setSent(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-3">צור קשר</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Get In <span className="text-[#D4AF37]">Touch</span>
          </h2>
          <p className="text-white/50 mt-4">מוכן לקנות או למכור? צור קשר עוד היום ונעשה את זה קורה</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-[#111] rounded-xl p-8" dir="rtl">
            <h3 className="text-white font-bold text-xl mb-6">שלח הודעה</h3>
            {sent ? (
              <div className="flex flex-col items-center py-10 text-center">
                <CheckCircle2 className="w-14 h-14 text-[#D4AF37] mb-4" />
                <h4 className="text-white font-bold text-xl mb-2">הפנייה התקבלה!</h4>
                <p className="text-white/50">ניצור איתך קשר בהקדם האפשרי.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="contact-name" className="text-white/80 text-sm mb-1.5 block">שם מלא <span aria-hidden="true">*</span></label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="השם שלך"
                    required
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full bg-[#1a1a1a] border border-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] text-white placeholder-white/25 rounded-lg px-4 py-3 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="text-white/80 text-sm mb-1.5 block">מספר טלפון <span aria-hidden="true">*</span></label>
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder="05X-XXX-XXXX"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    className="w-full bg-[#1a1a1a] border border-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] text-white placeholder-white/25 rounded-lg px-4 py-3 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="text-white/80 text-sm mb-1.5 block">הודעה</label>
                  <textarea
                    id="contact-message"
                    placeholder="ספר לנו על הרכב שאתה מחפש..."
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    rows={4}
                    className="w-full bg-[#1a1a1a] border border-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] text-white placeholder-white/25 rounded-lg px-4 py-3 outline-none transition-colors text-sm resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#c4a030] text-black font-bold py-3.5 rounded-lg transition-all disabled:opacity-60 text-base"
                >
                  {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  {sending ? 'שולח...' : 'שלח הודעה'}
                </button>
              </form>
            )}
          </div>

          {/* Quick contact */}
          <div dir="rtl">
            <h3 className="text-white font-bold text-xl mb-2">יצירת קשר מהירה</h3>
            <p className="text-white/50 text-sm mb-8">מעדיף ליצור קשר ישיר? בחר את שיטת התקשורת המועדפת עליך.</p>

            <div className="space-y-4">
              <a href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-4 bg-[#111] hover:bg-[#1a1a1a] border border-white/10 rounded-xl p-5 transition-all group">
                <div className="w-12 h-12 rounded-full bg-[#D4AF37] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-black" />
                </div>
                <div>
                  <p className="text-white font-bold">התקשר אלינו</p>
                  <p className="text-white/50 text-sm">{siteConfig.phone}</p>
                </div>
              </a>

              <a href={`https://wa.me/${siteConfig.phoneRaw}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#111] hover:bg-[#1a1a1a] border border-white/10 rounded-xl p-5 transition-all">
                <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-bold">WhatsApp</p>
                  <p className="text-white/50 text-sm">שוחח איתנו מיידית</p>
                </div>
              </a>

              <a href={`mailto:${siteConfig.email || 'info@mileyclass.co.il'}`}
                className="flex items-center gap-4 bg-[#111] hover:bg-[#1a1a1a] border border-white/10 rounded-xl p-5 transition-all">
                <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-bold">אימייל</p>
                  <p className="text-white/50 text-sm">{siteConfig.email || 'info@mileyclass.co.il'}</p>
                </div>
              </a>
            </div>

            <div className="mt-6 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-xl p-5" dir="rtl">
              <h4 className="text-[#D4AF37] font-bold mb-3">למה לפנות אלינו?</h4>
              <ul className="space-y-1.5">
                {['בדיקת רכב חינמית', 'הערכת שווי הוגנת', 'עסקה מהירה וקלה', 'ייעוץ ללא עלות'].map((i) => (
                  <li key={i} className="flex items-center gap-2 text-white/70 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
