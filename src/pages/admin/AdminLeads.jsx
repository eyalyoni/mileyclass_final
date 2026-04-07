import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Lead } from '@/api/supabaseClient';
import { format } from 'date-fns';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Download, MessageSquare, Phone, Mail } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminLeads() {
  const queryClient = useQueryClient();

  const { data: leads = [], isLoading } = useQuery({
    queryKey: ['admin-leads'],
    queryFn: () => Lead.list('-created_date', 500),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status }) => Lead.update(id, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-leads'] }),
  });

  const exportCSV = () => {
    const headers = ['שם', 'טלפון', 'אימייל', 'רכב', 'הודעה', 'סטטוס', 'תאריך'];
    const rows = leads.map((l) => [
      l.name, l.phone, l.email || '', l.vehicle_title || '', l.message || '',
      l.status, l.created_at ? format(new Date(l.created_at), 'dd/MM/yyyy') : '',
    ]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'leads.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div dir="rtl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl md:text-3xl font-bold">ניהול לידים</h1>
        <Button variant="outline" onClick={exportCSV} className="gap-2">
          <Download className="w-4 h-4" />
          ייצוא CSV
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-20 w-full rounded-lg" />)}
        </div>
      ) : leads.length === 0 ? (
        <div className="text-center py-16">
          <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">אין פניות עדיין</h3>
          <p className="text-sm text-muted-foreground">פניות מלקוחות יופיעו כאן</p>
        </div>
      ) : (
        <div className="space-y-4">
          {leads.map((lead) => (
            <div key={lead.id} className="bg-card border border-border rounded-xl p-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold">{lead.name}</h3>
                    <span className={`text-xs font-mono px-2 py-0.5 rounded ${
                      lead.status === 'new' ? 'bg-primary/10 text-primary' :
                      lead.status === 'contacted' ? 'bg-muted text-muted-foreground' :
                      'bg-secondary text-secondary-foreground'
                    }`}>
                      {lead.status === 'new' ? 'חדש' : lead.status === 'contacted' ? 'טופל' : 'סגור'}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-2">
                    <span className="flex items-center gap-1">
                      <Phone className="w-3 h-3" /> {lead.phone}
                    </span>
                    {lead.email && (
                      <span className="flex items-center gap-1">
                        <Mail className="w-3 h-3" /> {lead.email}
                      </span>
                    )}
                  </div>

                  {lead.vehicle_title && (
                    <p className="text-xs font-mono text-primary mb-1">רכב: {lead.vehicle_title}</p>
                  )}
                  {lead.message && (
                    <p className="text-sm text-muted-foreground mt-2">"{lead.message}"</p>
                  )}
                  <p className="text-xs text-muted-foreground font-mono mt-2">
                    {lead.created_at ? format(new Date(lead.created_at), 'dd/MM/yyyy HH:mm') : ''}
                  </p>
                </div>

                <Select
                  value={lead.status}
                  onValueChange={(v) => updateMutation.mutate({ id: lead.id, status: v })}
                >
                  <SelectTrigger className="w-28 shrink-0">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">חדש</SelectItem>
                    <SelectItem value="contacted">טופל</SelectItem>
                    <SelectItem value="closed">סגור</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
