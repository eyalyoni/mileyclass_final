import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Vehicle } from '@/api/supabaseClient';
import { Button } from '@/components/ui/button';
import { Plus, Pencil, Trash2, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Skeleton } from '@/components/ui/skeleton';
import CarFormDialog from '@/components/admin/CarFormDialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function AdminCars() {
  const queryClient = useQueryClient();
  const [editingCar, setEditingCar] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { data: vehicles = [], isLoading } = useQuery({
    queryKey: ['admin-vehicles'],
    queryFn: () => Vehicle.list('-created_date', 500),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => Vehicle.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-vehicles'] });
      setDeleteTarget(null);
    },
  });

  const openCreate = () => { setEditingCar(null); setShowForm(true); };
  const openEdit = (car) => { setEditingCar(car); setShowForm(true); };

  return (
    <div dir="rtl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl md:text-3xl font-bold">ניהול רכבים</h1>
        <Button onClick={openCreate} className="gap-2">
          <Plus className="w-4 h-4" />
          הוסף רכב
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-16 w-full rounded-lg" />)}
        </div>
      ) : vehicles.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <p>אין רכבים עדיין. התחל בהוספת הרכב הראשון.</p>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="text-right p-4 font-mono text-xs">רכב</th>
                  <th className="text-right p-4 font-mono text-xs hidden sm:table-cell">שנה</th>
                  <th className="text-right p-4 font-mono text-xs">מחיר</th>
                  <th className="text-right p-4 font-mono text-xs hidden md:table-cell">סטטוס</th>
                  <th className="text-right p-4 font-mono text-xs">פעולות</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {vehicles.map((v) => (
                  <tr key={v.id} className="hover:bg-muted/50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {v.images?.[0] && (
                          <img src={v.images[0]} alt="" className="w-12 h-9 rounded object-cover hidden sm:block" />
                        )}
                        <div>
                          <p className="font-semibold truncate max-w-[200px]">{v.title}</p>
                          <p className="text-xs text-muted-foreground font-mono">{v.brand} · {v.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-mono hidden sm:table-cell">{v.year}</td>
                    <td className="p-4 font-mono text-primary">₪{v.price?.toLocaleString()}</td>
                    <td className="p-4 hidden md:table-cell">
                      <span className={`text-xs font-mono px-2 py-1 rounded ${
                        v.status === 'available' ? 'bg-primary/10 text-primary' :
                        v.status === 'sold' ? 'bg-destructive/10 text-destructive' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {v.status === 'available' ? 'זמין' : v.status === 'sold' ? 'נמכר' : 'שמור'}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        <Link to={`/cars/${v.id}`} className="p-2 rounded hover:bg-muted transition-colors">
                          <Eye className="w-4 h-4 text-muted-foreground" />
                        </Link>
                        <button onClick={() => openEdit(v)} className="p-2 rounded hover:bg-muted transition-colors">
                          <Pencil className="w-4 h-4 text-muted-foreground" />
                        </button>
                        <button onClick={() => setDeleteTarget(v)} className="p-2 rounded hover:bg-muted transition-colors">
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <CarFormDialog open={showForm} onOpenChange={setShowForm} vehicle={editingCar} />

      <AlertDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader>
            <AlertDialogTitle>מחיקת רכב</AlertDialogTitle>
            <AlertDialogDescription>
              האם אתה בטוח שברצונך למחוק את "{deleteTarget?.title}"? פעולה זו לא ניתנת לביטול.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row-reverse gap-2">
            <AlertDialogCancel>ביטול</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteMutation.mutate(deleteTarget?.id)}
              className="bg-destructive hover:bg-destructive/90"
            >
              מחק
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
