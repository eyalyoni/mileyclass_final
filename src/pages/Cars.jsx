import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Vehicle } from '@/api/supabaseClient';
import { motion, AnimatePresence } from 'framer-motion';
import CarCard from '@/components/cars/CarCard';
import CarFilters from '@/components/cars/CarFilters';
import { Skeleton } from '@/components/ui/skeleton';
import { Car } from 'lucide-react';

export default function Cars() {
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get('category') || '';

  const [filtersExpanded, setFiltersExpanded] = useState(!!initialCategory);
  const [filters, setFilters] = useState({
    search: '',
    category: initialCategory,
    fuel_type: '',
    transmission: '',
    priceRange: [0, 1000000],
    yearRange: [2010, 2026],
    kmRange: [0, 300000],
  });

  const { data: vehicles = [], isLoading } = useQuery({
    queryKey: ['vehicles'],
    queryFn: () => Vehicle.filter({ status: 'available' }, '-created_date', 200),
  });

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((v) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const match = [v.title, v.brand, v.model].some(
          (f) => f && f.toLowerCase().includes(q)
        );
        if (!match) return false;
      }
      if (filters.category && v.category !== filters.category) return false;
      if (filters.fuel_type && v.fuel_type !== filters.fuel_type) return false;
      if (filters.transmission && v.transmission !== filters.transmission) return false;
      if (v.price < filters.priceRange[0] || v.price > filters.priceRange[1]) return false;
      if (v.year < filters.yearRange[0] || v.year > filters.yearRange[1]) return false;
      if ((v.km || 0) < filters.kmRange[0] || (v.km || 0) > filters.kmRange[1]) return false;
      return true;
    });
  }, [vehicles, filters]);

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-16" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-px bg-primary" />
            <span className="font-mono text-xs tracking-widest text-primary uppercase">OUR FLEET</span>
          </div>
          <div className="flex items-end justify-between">
            <h1 className="text-3xl md:text-4xl font-bold">הצי שלנו</h1>
            <span className="font-mono text-sm text-muted-foreground">
              {filteredVehicles.length} רכבים
            </span>
          </div>
        </div>

        <div className="mb-8">
          <CarFilters
            filters={filters}
            setFilters={setFilters}
            expanded={filtersExpanded}
            setExpanded={setFiltersExpanded}
          />
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="bg-card rounded-xl overflow-hidden border border-border">
                <Skeleton className="aspect-[4/3] w-full" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-6 w-1/3" />
                  <Skeleton className="h-4 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredVehicles.length === 0 ? (
          <div className="text-center py-24">
            <Car className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">לא נמצאו רכבים</h3>
            <p className="text-sm text-muted-foreground">נסה לשנות את הפילטרים</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredVehicles.map((vehicle, i) => (
                <motion.div
                  key={vehicle.id}
                  layout
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3) }}
                >
                  <CarCard vehicle={vehicle} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
