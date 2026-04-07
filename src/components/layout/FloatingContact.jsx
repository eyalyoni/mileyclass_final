import React, { useState } from 'react';
import { Phone, MessageCircle, X } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export default function FloatingContact() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 left-4 z-50 flex flex-col items-start gap-3" dir="rtl">
      {open && (
        <div className="flex flex-col gap-2 animate-in slide-in-from-bottom-4">
          <a
            href={`tel:${siteConfig.phone}`}
            className="flex items-center gap-3 bg-[#111] border border-white/10 text-white/70 px-4 py-3 shadow-xl font-mono text-sm hover:border-gold/40 hover:text-gold transition-all"
          >
            <Phone className="w-4 h-4 text-gold" />
            {siteConfig.phone}
          </a>
          <a
            href={`https://wa.me/${siteConfig.phoneRaw}?text=שלום, מחפש רכב – אפשר לדבר?`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#111] border border-[#25D366]/30 text-[#25D366] px-4 py-3 shadow-xl font-mono text-sm hover:bg-[#25D366]/10 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            מחפש רכב? דבר איתנו עכשיו
          </a>
        </div>
      )}

      <div className="flex items-center gap-2">
        <a
          href={`https://wa.me/${siteConfig.phoneRaw}?text=שלום, מחפש רכב – אפשר לדבר?`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] hover:bg-[#20BC5A] text-white flex items-center justify-center shadow-xl shadow-[#25D366]/20 transition-all hover:scale-110"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
        <button
          onClick={() => setOpen(!open)}
          className="w-14 h-14 bg-gold hover:bg-gold-light text-onyx flex items-center justify-center shadow-xl shadow-gold/20 transition-all hover:scale-110"
          aria-label="התקשר"
        >
          {open ? <X className="w-5 h-5" /> : <Phone className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
}