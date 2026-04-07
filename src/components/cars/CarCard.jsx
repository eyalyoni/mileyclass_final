import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Fuel, Gauge, Calendar } from 'lucide-react';
import useFavorites from '@/hooks/useFavorites';

export default function CarCard({ vehicle }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const fav = isFavorite(vehicle.id);
  const mainImage = vehicle.images?.[0] || '/__generating__/img_c933828fdf61.png';
  const discount = vehicle.original_price > 0
    ? Math.round((1 - vehicle.price / vehicle.original_price) * 100)
    : null;

  return (
    <div
      className="group relative bg-white overflow-hidden border border-gray-200 hover:shadow-lg transition-all duration-500 rounded-lg"
      aria-label={`${vehicle.brand} ${vehicle.model} ${vehicle.year}`}
    >
      {/* Image */}
      <Link to={`/cars/${vehicle.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <img
          src={mainImage}
          alt={vehicle.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {discount && (
          <div className="absolute top-3 right-3 bg-gold text-onyx text-xs font-bold font-mono px-2 py-1">
            -{discount}%
          </div>
        )}
        {vehicle.status === 'sold' && (
          <div className="absolute top-3 right-3 bg-destructive/90 text-destructive-foreground text-xs font-mono px-2 py-1">
            נמכר
          </div>
        )}
        {vehicle.status === 'reserved' && (
          <div className="absolute top-3 right-3 bg-white/10 text-white text-xs font-mono px-2 py-1">
            שמור
          </div>
        )}
      </Link>

      {/* Favorite */}
      <button
        onClick={(e) => { e.preventDefault(); toggleFavorite(vehicle.id); }}
        className="absolute top-3 left-3 z-10 p-2 bg-black/40 backdrop-blur-sm hover:bg-black/70 transition-all"
      >
        <Heart className={`w-4 h-4 transition-colors ${fav ? 'fill-gold text-gold' : 'text-white/40'}`} />
      </button>

      {/* Details */}
      <div className="p-5" dir="rtl">
        <Link to={`/cars/${vehicle.id}`}>
          <h3 className="font-semibold text-base mb-2 group-hover:text-gold transition-colors truncate text-gray-900">
            {vehicle.title || `${vehicle.brand} ${vehicle.model}`}
          </h3>
        </Link>

        <div className="flex items-baseline gap-2 mb-4">
          <span className="font-bold text-xl text-gold font-mono">₪{vehicle.price?.toLocaleString()}</span>
          {vehicle.original_price > 0 && (
            <span className="text-sm text-gray-400 line-through font-mono">₪{vehicle.original_price?.toLocaleString()}</span>
          )}
        </div>

        {/* Specs */}
        <div className="flex items-center gap-4 text-xs text-gray-500 mb-5 font-mono">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{vehicle.year}</span>
          </div>
          <div className="flex items-center gap-1">
            <Gauge className="w-3 h-3" />
            <span>{vehicle.km?.toLocaleString() || '0'} ק״מ</span>
          </div>
          <div className="flex items-center gap-1">
            <Fuel className="w-3 h-3" />
            <span>{vehicle.fuel_type || 'בנזין'}</span>
          </div>
        </div>

        <Link
          to={`/cars/${vehicle.id}`}
          className="block w-full text-center py-3 bg-onyx hover:bg-gray-800 text-white font-bold text-xs tracking-widest uppercase transition-all duration-300 rounded-sm"
        >
          לפרטים →
        </Link>
      </div>
    </div>
  );
}