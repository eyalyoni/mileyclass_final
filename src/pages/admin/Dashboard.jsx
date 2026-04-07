import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Vehicle, Lead } from '@/api/supabaseClient';
import { Car, MessageSquare, TrendingUp, Clock } from 'lucide-react';
import { format } from 'date-fns';

function StatCard({ icon: Icon, label, value, accent }) {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{label}</p>
          <p className="text-3xl font-bold font-mono">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${accent ? 'bg-primary/10' : 'bg-muted'}`}>
          <Icon className={`w-5 h-5 ${accent ? 'text-primary' : 'text-muted-foreground'}`} />
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { data: vehicles = [] } = useQuery({
    queryKey: ['admin-vehicles'],
    queryFn: () => Vehicle.list('-created_date', 500),
  });

  const { data: leads = [] } = useQuery({
    queryKey: ['admin-leads'],
    queryFn: () => Lead.list('-created_date', 500),
  });

  const availableCount = vehicles.filter((v) => v.status === 'available').length;
  const soldCount = vehicles.filter((v) => v.status === 'sold').length;
  const newLeads = leads.filter((l) => l.status === 'new').length;
  const recentLeads = leads.slice(0, 5);

  return (
    <div dir="rtl">
      <h1 className="text-2xl md:text-3xl font-bold mb-8">דשבורד</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Car} label="סך הכל רכבים" value={vehicles.length} accent />
        <StatCard icon={TrendingUp} label="זמינים" value={availableCount} />
        <StatCard icon={Car} label="נמכרו" value={soldCount} />
        <StatCard icon={MessageSquare} label="לידים חדשים" value={newLeads} accent />
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <h2 className="font-bold">פניות אחרונות</h2>
          <Clock className="w-4 h-4 text-muted-foreground" />
        </div>
        {recentLeads.length === 0 ? (
          <p className="p-5 text-sm text-muted-foreground">אין פניות עדיין</p>
        ) : (
          <div className="divide-y divide-border">
            {recentLeads.map((lead) => (
              <div key={lead.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm">{lead.name}</p>
                  <p className="text-xs text-muted-foreground">{lead.vehicle_title || 'כללי'}</p>
                </div>
                <div className="text-left">
                  <p className="text-xs font-mono text-muted-foreground">
                    {lead.created_at ? format(new Date(lead.created_at), 'dd/MM/yy HH:mm') : ''}
                  </p>
                  <span className={`inline-block mt-1 text-xs font-mono px-2 py-0.5 rounded ${
                    lead.status === 'new' ? 'bg-primary/10 text-primary' :
                    lead.status === 'contacted' ? 'bg-muted text-muted-foreground' :
                    'bg-secondary text-secondary-foreground'
                  }`}>
                    {lead.status === 'new' ? 'חדש' : lead.status === 'contacted' ? 'טופל' : 'סגור'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
