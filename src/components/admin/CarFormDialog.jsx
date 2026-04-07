import React, { useState, useEffect } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Vehicle, uploadFile } from '@/api/supabaseClient';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Loader2, Upload, X } from 'lucide-react';

const CATEGORIES = ['SUV', 'Sedan', 'Electric', 'Luxury', 'Sport', 'Compact', 'Truck'];
const FUEL_TYPES = ['Gasoline', 'Diesel', 'Electric', 'Hybrid', 'Plug-in Hybrid'];
const TRANSMISSIONS = ['Automatic', 'Manual'];
const OWNERSHIPS = ['First', 'Second', 'Third', 'Fourth+'];
const STATUSES = ['available', 'sold', 'reserved'];

const defaultForm = {
  title: '', brand: '', model: '', year: 2024, price: 0, original_price: 0, km: 0,
  category: 'Sedan', fuel_type: 'Gasoline', transmission: 'Automatic',
  engine: '', ownership: 'First', color: '', description: '',
  images: [], featured: false, status: 'available', slug: '',
};

export default function CarFormDialog({ open, onOpenChange, vehicle }) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState(defaultForm);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    if (vehicle) {
      setForm({ ...defaultForm, ...vehicle });
    } else {
      setForm(defaultForm);
    }
  }, [vehicle, open]);

  const mutation = useMutation({
    mutationFn: async (data) => {
      const slug = `${data.brand}-${data.model}-${data.year}`.toLowerCase().replace(/\s+/g, '-');
      const payload = { ...data, slug };
      if (vehicle) {
        return Vehicle.update(vehicle.id, payload);
      }
      return Vehicle.create(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-vehicles'] });
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
      queryClient.invalidateQueries({ queryKey: ['featured-vehicles'] });
      onOpenChange(false);
    },
  });

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    setUploading(true);
    setUploadError('');
    try {
      const urls = [];
      for (const file of files) {
        const { file_url } = await uploadFile(file);
        urls.push(file_url);
      }
      setForm((prev) => ({ ...prev, images: [...(prev.images || []), ...urls] }));
    } catch (err) {
      console.error('Upload error:', err);
      setUploadError('שגיאה בהעלאת התמונה. ודא שה-Storage Bucket מוגדר כ-public.');
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (idx) => {
    setForm((prev) => ({ ...prev, images: prev.images.filter((_, i) => i !== idx) }));
  };

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir="rtl">
        <DialogHeader>
          <DialogTitle>{vehicle ? 'עריכת רכב' : 'הוספת רכב חדש'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs mb-1.5 block">כותרת</Label>
              <Input value={form.title} onChange={(e) => update('title', e.target.value)} placeholder="Tesla Model 3 2024" />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">מותג</Label>
              <Input value={form.brand} onChange={(e) => update('brand', e.target.value)} placeholder="Tesla" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label className="text-xs mb-1.5 block">דגם</Label>
              <Input value={form.model} onChange={(e) => update('model', e.target.value)} placeholder="Model 3" />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">שנה</Label>
              <Input type="number" value={form.year} onChange={(e) => update('year', parseInt(e.target.value) || 0)} />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">מחיר (₪)</Label>
              <Input type="number" value={form.price} onChange={(e) => update('price', parseInt(e.target.value) || 0)} />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">מחיר מקורי (₪) – אופציונלי</Label>
              <Input type="number" value={form.original_price || ''} placeholder="0" onChange={(e) => update('original_price', parseInt(e.target.value) || 0)} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label className="text-xs mb-1.5 block">ק״מ</Label>
              <Input type="number" value={form.km} onChange={(e) => update('km', parseInt(e.target.value) || 0)} />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">קטגוריה</Label>
              <Select value={form.category} onValueChange={(v) => update('category', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">סוג דלק</Label>
              <Select value={form.fuel_type} onValueChange={(v) => update('fuel_type', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{FUEL_TYPES.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label className="text-xs mb-1.5 block">תיבת הילוכים</Label>
              <Select value={form.transmission} onValueChange={(v) => update('transmission', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{TRANSMISSIONS.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">בעלות</Label>
              <Select value={form.ownership || 'First'} onValueChange={(v) => update('ownership', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{OWNERSHIPS.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">סטטוס</Label>
              <Select value={form.status || 'available'} onValueChange={(v) => update('status', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{STATUSES.map((s) => <SelectItem key={s} value={s}>{s === 'available' ? 'זמין' : s === 'sold' ? 'נמכר' : 'שמור'}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs mb-1.5 block">מנוע</Label>
              <Input value={form.engine} onChange={(e) => update('engine', e.target.value)} placeholder="2.0L Turbo" />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">צבע</Label>
              <Input value={form.color} onChange={(e) => update('color', e.target.value)} placeholder="שחור מטאלי" />
            </div>
          </div>

          <div>
            <Label className="text-xs mb-1.5 block">תיאור</Label>
            <Textarea value={form.description} onChange={(e) => update('description', e.target.value)} className="h-24" />
          </div>

          <div className="flex items-center gap-3">
            <Switch checked={form.featured} onCheckedChange={(v) => update('featured', v)} />
            <Label className="text-sm">רכב מובחר (יוצג בדף הבית)</Label>
          </div>

          {/* Images */}
          <div>
            <Label className="text-xs mb-3 block">תמונות</Label>
            {uploadError && (
              <p className="text-xs text-destructive mb-2">{uploadError}</p>
            )}
            <div className="flex flex-wrap gap-3 mb-3">
              {(form.images || []).map((url, i) => (
                <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden border border-border">
                  <img src={url} alt="" className="w-full h-full object-cover" />
                  <button
                    onClick={() => removeImage(i)}
                    className="absolute top-1 left-1 p-0.5 rounded-full bg-background/80"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              <label className="w-20 h-20 rounded-lg border-2 border-dashed border-border hover:border-primary flex items-center justify-center cursor-pointer transition-colors">
                {uploading ? <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" /> : <Upload className="w-5 h-5 text-muted-foreground" />}
                <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
          </div>

          <Button
            onClick={() => mutation.mutate(form)}
            disabled={mutation.isPending || !form.title || !form.brand}
            className="w-full gap-2"
          >
            {mutation.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
            {vehicle ? 'עדכן רכב' : 'הוסף רכב'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
