import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export default function LandingLocation() {
  return (
    <section className="py-24 bg-[#F7F7F7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-3">מיקום</p>
          <h2 className="text-4xl md:text-5xl font-bold text-black">
            בקרו את <span className="text-[#D4AF37]">המגרש שלנו</span>
          </h2>
          <p className="text-gray-500 mt-4">בואו לראות את הרכבים שלנו ולפגוש את הצוות</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Info cards */}
          <div className="space-y-4" dir="rtl">
            <div className="bg-white rounded-xl p-5 flex gap-4 items-start shadow-sm">
              <div className="w-11 h-11 rounded-full bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">כתובת</h4>
                <p className="text-gray-500 text-sm">{siteConfig.address}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 flex gap-4 items-start shadow-sm">
              <div className="w-11 h-11 rounded-full bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">שעות עסקים</h4>
                <p className="text-gray-500 text-sm">ראשון–חמישי: 09:00–19:00</p>
                <p className="text-gray-500 text-sm">שישי: בתיאום מראש</p>
                <p className="text-gray-500 text-sm">שבת: סגור</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 flex gap-4 items-start shadow-sm">
              <div className="w-11 h-11 rounded-full bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">יצירת קשר</h4>
                <p className="text-gray-500 text-sm">טלפון: {siteConfig.phone}</p>
                <p className="text-gray-500 text-sm">WhatsApp: {siteConfig.phone}</p>
              </div>
            </div>
          </div>

          {/* Map embed */}
          <div className="rounded-xl overflow-hidden shadow-sm h-80 lg:h-full min-h-[320px]">
            <iframe
              title="מפה"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.address)}&output=embed`}
              className="w-full h-full border-0"
              loading="lazy" />
            
          </div>
        </div>
      </div>
    </section>);

}