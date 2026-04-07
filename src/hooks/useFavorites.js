import { useState, useEffect } from 'react';

export default function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('aero_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('aero_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (vehicleId) => {
    setFavorites((prev) =>
      prev.includes(vehicleId)
        ? prev.filter((id) => id !== vehicleId)
        : [...prev, vehicleId]
    );
  };

  const isFavorite = (vehicleId) => favorites.includes(vehicleId);

  return { favorites, toggleFavorite, isFavorite };
}