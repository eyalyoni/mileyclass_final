import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Vehicle } from '@/api/supabaseClient';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import CarCard from '../cars/CarCard';
import { Skeleton } from '@/components/ui/skeleton';

export default function FeaturedCars() {
  const { data: vehicles = [], isLoading } = useQuery({
    queryKey: ['featured-vehicles'],
    queryFn: () => Vehicle.filter({ featured: true, status: 'available' }, '-created_date', 6),
  });

  return (
    <section className="py-20 md:py-28 bg-gray-50" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-gold" />
              <span className="font-cinzel text-xs tracking-widest text-gold uppercase">רכבים נבחרים</span>
            </div>
            <h2 className="font-playfair text-3xl md:text-5xl font-bold text-gray-900">
              המלאי <span className="text-gold">המובחר</span> שלנו
            </h2>
          </div>
          <Link
            to="/cars"
            className="hidden sm:flex items-center gap-2 text-sm text-gray-500 hover:text-gold transition-colors font-mono tracking-wide"
          >
            צפה בכולם
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(3).fill(0).map((_, i) => (
              <div key={i} className="bg-card rounded-sm overflow-hidden border border-border">
                <Skeleton className="aspect-[4/3] w-full" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : vehicles.length === 0 ? (
          <p className="text-center text-gray-400 py-16 font-mono">אין רכבים מובחרים כרגע</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map((vehicle, i) => (
              <motion.div
                key={vehicle.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <CarCard vehicle={vehicle} />
              </motion.div>
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <Link
            to="/cars"
            className="inline-flex items-center gap-3 px-10 py-4 bg-gold hover:bg-gold-light text-onyx font-bold text-sm tracking-widest uppercase transition-all duration-300 rounded-sm"
          >
            צפה בכל הרכבים
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
