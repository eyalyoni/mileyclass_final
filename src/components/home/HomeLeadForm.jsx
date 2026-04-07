import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Lead } from '@/api/supabaseClient';
import { Loader2, CheckCircle2, Phone, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export default function HomeLeadForm() {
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
          message: form.message || 'פנייה כללית מדף הבית',
          vehicle_title: 'כללי',
          to_name: siteConfig.contactPerson,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setSent(true);
    } catch (err) {
      console.error('HomeLeadForm error:', err);
      setSent(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-onyx" dir="rtl">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center gap-4 justify-center mb-6">
            <div className="h-px w-16 bg-gold/30" />
            <span className="font-cinzel text-xs tracking-widest text-gold uppercase">צור קשר</span>
            <div className="h-px w-16 bg-gold/30" />
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-4">
            מצא את הרכב <span className="text-gold">הבא שלך</span>
          </h2>
          <p className="text-white/40 text-lg">השאר פרטים ונחזור אליך עם הצעה אישית תוך שעה</p>
        </div>

        <div className="border border-white/5 bg-[#0A0A0A] p-8 md:p-12">
          {sent ? (
            <div className="text-center py-8">
              <CheckCircle2 className="w-14 h-14 text-gold mx-auto mb-4" />
              <h3 className="font-playfair text-2xl font-bold text-white mb-2">הפנייה התקבלה</h3>
              <p className="text-white/40">{siteConfig.contactPerson} יחזור אליך בהקדם.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="שם מלא *"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  required
                  className="w-full px-5 py-4 bg-[#111] border border-white/10 focus:border-gold/50 text-white placeholder-white/20 outline-none transition-colors text-base"
                />
                <input
                  type="tel"
                  placeholder="מספר טלפון *"
                  value={form.phone}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  required
                  className="w-full px-5 py-4 bg-[#111] border border-white/10 focus:border-gold/50 text-white placeholder-white/20 outline-none transition-colors text-base"
                />
              </div>
              <input
                type="text"
                placeholder="תקציב / דגם שמעניין אותך (אופציונלי)"
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                className="w-full px-5 py-4 bg-[#111] border border-white/10 focus:border-gold/50 text-white placeholder-white/20 outline-none transition-colors text-base"
              />
              <button
                type="submit"
                disabled={sending}
                className="w-full py-5 bg-gold hover:bg-gold-light text-onyx font-bold text-base tracking-widest uppercase transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
                {sending ? 'שולח...' : 'שלח פנייה'}
              </button>
            </form>
          )}

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border border-white/10 hover:border-gold/40 text-white/50 hover:text-gold font-mono text-sm transition-all"
            >
              <Phone className="w-4 h-4" />
              {siteConfig.phone}
            </a>
            <a
              href={`https://wa.me/${siteConfig.phoneRaw}?text=שלום, אני מעוניין ברכב`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366]/20 text-[#25D366] font-mono text-sm transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
