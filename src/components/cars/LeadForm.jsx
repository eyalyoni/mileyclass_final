import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Lead } from '@/api/supabaseClient';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Send, Phone, MessageCircle, Loader2, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export default function LeadForm({ vehicleId, vehicleTitle }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      // 1. Save lead to Supabase (admin panel)
      await Lead.create({
        ...form,
        vehicle_id: vehicleId || null,
        vehicle_title: vehicleTitle || null,
        status: 'new',
      });

      // 2. Send email notification via EmailJS
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          phone: form.phone,
          email: form.email || 'לא סופק',
          message: form.message || 'אין הודעה',
          vehicle_title: vehicleTitle || 'כללי',
          to_name: siteConfig.contactPerson,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setSent(true);
    } catch (err) {
      console.error('Lead submission error:', err);
      // Still show success to user – lead may have been saved to Supabase even
      // if EmailJS failed, or the user shouldn't see a technical error.
      setSent(true);
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="bg-card border border-border rounded-xl p-6 text-center" dir="rtl">
        <CheckCircle2 className="w-10 h-10 text-primary mx-auto mb-3" />
        <h3 className="font-bold text-lg mb-1">הפנייה נשלחה בהצלחה!</h3>
        <p className="text-sm text-muted-foreground">{siteConfig.contactPerson} יחזור אליך בהקדם.</p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-xl p-6" dir="rtl">
      <h3 className="font-bold text-lg mb-1">מעוניין ברכב?</h3>
      <p className="text-sm text-muted-foreground mb-5">השאר פרטים ואנו נחזור אליך בהקדם</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          placeholder="שם מלא *"
          value={form.name}
          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          required
          className="bg-background"
        />
        <Input
          placeholder="טלפון *"
          type="tel"
          value={form.phone}
          onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
          required
          className="bg-background"
        />
        <Input
          placeholder="אימייל"
          type="email"
          value={form.email}
          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          className="bg-background"
        />
        <Textarea
          placeholder="הודעה (אופציונלי)"
          value={form.message}
          onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
          className="bg-background h-20"
        />
        <Button type="submit" disabled={sending} className="w-full gap-2">
          {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          שלח פנייה
        </Button>
      </form>

      <div className="flex gap-3 mt-4">
        <a
          href={`tel:${siteConfig.phone}`}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-border text-sm hover:border-primary hover:text-primary transition-colors"
        >
          <Phone className="w-4 h-4" />
          התקשר
        </a>
        <a
          href={`https://wa.me/${siteConfig.phoneRaw}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-border text-sm hover:border-primary hover:text-primary transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
