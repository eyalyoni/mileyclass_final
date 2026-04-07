import React, { useState } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Lock, Loader2 } from 'lucide-react';

export default function AdminLoginGate({ children }) {
  const { isAdminAuthenticated, adminLogin } = useAuth();
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  if (isAdminAuthenticated) return children;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    await new Promise((r) => setTimeout(r, 300)); // Small UX delay
    const ok = adminLogin(password);
    if (!ok) setError(true);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background" dir="rtl">
      <div className="w-full max-w-sm p-8 bg-card border border-border rounded-2xl shadow-lg">
        <div className="flex justify-center mb-6">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Lock className="w-5 h-5 text-primary" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-center mb-1">כניסת מנהל</h1>
        <p className="text-sm text-muted-foreground text-center mb-6">הזן את סיסמת הניהול כדי להמשיך</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="password"
            placeholder="סיסמה"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            className={error ? 'border-destructive' : ''}
          />
          {error && (
            <p className="text-xs text-destructive text-center">סיסמה שגויה, נסה שוב</p>
          )}
          <Button type="submit" disabled={loading || !password} className="w-full gap-2">
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            כניסה
          </Button>
        </form>
      </div>
    </div>
  );
}
