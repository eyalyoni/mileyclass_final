import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Vehicle } from '@/api/supabaseClient';
import useFavorites from '@/hooks/useFavorites';
import CarCard from '@/components/cars/CarCard';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Skeleton } from '@/components/ui/skeleton';

export default function Favorites() {
  const { favorites } = useFavorites();

  const { data: vehicles = [], isLoading } = useQuery({
    queryKey: ['vehicles-all'],
    queryFn: () => Vehicle.list('-created_date', 200),
  });

  const favoriteVehicles = vehicles.filter((v) => favorites.includes(v.id));

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-16" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-px bg-primary" />
            <span className="font-mono text-xs tracking-widest text-primary uppercase">FAVORITES</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold">המועדפים שלי</h1>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(3).fill(0).map((_, i) => (
              <div key={i} className="bg-card rounded-xl overflow-hidden border border-border">
                <Skeleton className="aspect-[4/3] w-full" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : favoriteVehicles.length === 0 ? (
          <div className="text-center py-24">
            <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">אין רכבים מועדפים</h3>
            <p className="text-sm text-muted-foreground mb-6">לחץ על לב כדי להוסיף רכבים לרשימה</p>
            <Link to="/cars" className="text-primary hover:underline text-sm">
              עבור לצי שלנו
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteVehicles.map((vehicle) => (
              <CarCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
