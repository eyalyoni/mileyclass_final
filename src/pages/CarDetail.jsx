import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Vehicle } from '@/api/supabaseClient';
import { ArrowRight, Calendar, Gauge, Fuel, Settings, User, Palette } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import ImageGallery from '@/components/cars/ImageGallery';
import LeadForm from '@/components/cars/LeadForm';

const specItems = (vehicle) => [
  { icon: Calendar, label: 'שנה', value: vehicle.year },
  { icon: Gauge, label: 'ק״מ', value: vehicle.km?.toLocaleString() || '0' },
  { icon: Fuel, label: 'דלק', value: vehicle.fuel_type || '—' },
  { icon: Settings, label: 'תיבת הילוכים', value: vehicle.transmission || '—' },
  { icon: User, label: 'בעלות', value: vehicle.ownership || '—' },
  { icon: Palette, label: 'צבע', value: vehicle.color || '—' },
];

export default function CarDetail() {
  const { id } = useParams();

  const { data: vehicle, isLoading } = useQuery({
    queryKey: ['vehicle', id],
    queryFn: async () => {
      const list = await Vehicle.filter({ id }, '-created_date', 1);
      return list[0] || null;
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 md:pt-24 pb-16" dir="rtl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Skeleton className="h-8 w-48 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Skeleton className="aspect-[16/10] rounded-xl" />
            </div>
            <div className="space-y-4">
              <Skeleton className="h-64 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">הרכב לא נמצא</h2>
          <Link to="/cars" className="text-primary hover:underline">חזרה לרשימת הרכבים</Link>
        </div>
      </div>
    );
  }

  const specs = specItems(vehicle);

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-16" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/cars" className="hover:text-foreground transition-colors flex items-center gap-1">
            <ArrowRight className="w-4 h-4" />
            הצי שלנו
          </Link>
          <span>/</span>
          <span className="text-foreground">{vehicle.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <ImageGallery images={vehicle.images || []} />

            <div>
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold">{vehicle.title}</h1>
                  <p className="text-muted-foreground text-sm mt-1 font-mono">
                    {vehicle.brand} · {vehicle.model} · {vehicle.year}
                  </p>
                </div>
                <div className="font-mono text-2xl md:text-3xl text-primary font-bold">
                  ₪{vehicle.price?.toLocaleString()}
                </div>
              </div>

              {vehicle.status === 'sold' && (
                <div className="mt-3 inline-block bg-destructive/10 text-destructive font-mono text-xs px-3 py-1.5 rounded">
                  רכב זה נמכר
                </div>
              )}
            </div>

            <div>
              <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                <div className="w-5 h-px bg-primary" />
                מפרט טכני
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {specs.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <div key={i} className="bg-card border border-border rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="w-4 h-4 text-primary" />
                        <span className="text-xs text-muted-foreground">{s.label}</span>
                      </div>
                      <div className="font-semibold font-mono text-sm">{s.value}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {vehicle.engine && (
              <div>
                <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <div className="w-5 h-px bg-primary" />
                  מנוע
                </h2>
                <div className="bg-card border border-border rounded-lg p-4">
                  <span className="font-mono text-sm">{vehicle.engine}</span>
                </div>
              </div>
            )}

            {vehicle.description && (
              <div>
                <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <div className="w-5 h-px bg-primary" />
                  תיאור
                </h2>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{vehicle.description}</p>
              </div>
            )}
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <LeadForm vehicleId={vehicle.id} vehicleTitle={vehicle.title} />
          </div>
        </div>
      </div>
    </div>
  );
}
