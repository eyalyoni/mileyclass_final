import { Link } from 'react-router-dom';
import { Car } from 'lucide-react';

export default function PageNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="text-center">
        <h1 className="text-7xl font-mono font-bold text-primary mb-4">404</h1>
        <div className="w-16 h-px bg-primary mx-auto mb-6" />
        <h2 className="text-xl font-semibold mb-2">הדף לא נמצא</h2>
        <p className="text-muted-foreground mb-8">הדף שחיפשת אינו קיים</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Car className="w-4 h-4" />
          חזרה לדף הבית
        </Link>
      </div>
    </div>
  );
}