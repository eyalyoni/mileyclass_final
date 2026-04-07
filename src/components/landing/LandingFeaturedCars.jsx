import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Vehicle } from '@/api/supabaseClient';
import { Link } from 'react-router-dom';
import { MessageCircle, Eye } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

const fallbackCars = [
  { id: '1', title: 'Toyota Camry', year: 2020, price: 89000, category: 'Sedan', images: ['https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&q=80'] },
  { id: '2', title: 'Hyundai Tucson', year: 2021, price: 112000, category: 'SUV', images: ['https://images.unsplash.com/photo-1609752032118-ff9e0c4e3dbc?w=600&q=80'] },
  { id: '3', title: 'Kia Sportage', year: 2019, price: 95000, category: 'SUV', images: ['https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&q=80'] },
];

export default function LandingFeaturedCars() {
  const { data: vehicles = [] } = useQuery({
    queryKey: ['featured-landing'],
    queryFn: () => Vehicle.filter({ featured: true, status: 'available' }, '-created_date', 3),
  });

  const cars = vehicles.length > 0 ? vehicles.slice(0, 3) : fallbackCars;

  return (
    <section id="cars" className="py-24 bg-[#F7F7F7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-3">המלאי שלנו</p>
          <h2 className="text-4xl md:text-5xl font-bold text-black">
            רכבים <span className="text-[#D4AF37]">מומלצים</span>
          </h2>
          <p className="text-gray-500 mt-4 text-base max-w-xl mx-auto" dir="rtl">
            כל הרכבים במלאי שלנו עברו בדיקה קפדנית ומגיעים עם מסמכים מלאים
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cars.map((car) => (
            <div key={car.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={car.images?.[0] || 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=80'}
                  alt={car.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {car.category && (
                  <span className="absolute top-3 right-3 bg-[#D4AF37] text-black text-xs font-bold px-2.5 py-1 rounded-full">
                    {car.category}
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="p-5" dir="rtl">
                <h3 className="font-bold text-gray-900 text-lg mb-1">{car.title}</h3>
                <p className="text-gray-400 text-sm mb-3">{car.year} Model</p>
                <p className="text-black text-2xl font-bold mb-4">₪{car.price?.toLocaleString()}</p>

                <div className="flex gap-3">
                  <Link to={`/cars/${car.id}`}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#0B0B0B] hover:bg-[#222] text-white text-sm font-semibold py-2.5 rounded transition-all">
                    <Eye className="w-4 h-4" />
                    לפרטים
                  </Link>
                  <a href={`https://wa.me/${siteConfig.phoneRaw}?text=שלום, אני מעוניין ברכב: ${car.title}`}
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 bg-[#25D366] hover:bg-[#1ebe5a] text-white rounded transition-all">
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/cars"
            className="inline-flex items-center gap-2 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-bold px-8 py-3 rounded transition-all">
            צפה בכל הרכבים
          </Link>
        </div>
      </div>
    </section>
  );
}