import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Car, LayoutDashboard, MessageSquare, LogOut } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import AdminLoginGate from '@/components/admin/AdminLoginGate';

const navItems = [
  { to: '/admin', label: 'דשבורד', icon: LayoutDashboard, exact: true },
  { to: '/admin/cars', label: 'רכבים', icon: Car },
  { to: '/admin/leads', label: 'לידים', icon: MessageSquare },
];

export default function AdminLayout() {
  const location = useLocation();
  const { adminLogout } = useAuth();

  return (
    <AdminLoginGate>
      <div className="min-h-screen bg-background flex" dir="rtl">
        {/* Sidebar */}
        <aside className="w-56 bg-card border-l border-border flex flex-col py-6 px-3 shrink-0">
          <div className="font-mono text-xs tracking-widest text-primary uppercase px-3 mb-6">
            MileyClass Admin
          </div>
          <nav className="flex-1 space-y-1">
            {navItems.map(({ to, label, icon: Icon, exact }) => {
              const active = exact ? location.pathname === to : location.pathname.startsWith(to) && to !== '/admin';
              const isActive = exact ? location.pathname === to : location.pathname === to || location.pathname.startsWith(to + '/');
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              );
            })}
          </nav>
          <button
            onClick={adminLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors mt-auto"
          >
            <LogOut className="w-4 h-4" />
            יציאה
          </button>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </AdminLoginGate>
  );
}
