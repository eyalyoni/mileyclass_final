import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider } from '@/lib/AuthContext';
import { Analytics } from '@vercel/analytics/react';

// Layout imports
import CustomerLayout from '@/components/layout/CustomerLayout';
import AdminLayout from '@/components/layout/AdminLayout';

// Page imports
import Home from '@/pages/Home';
import Cars from '@/pages/Cars';
import CarDetail from '@/pages/CarDetail';
import Favorites from '@/pages/Favorites';
import Finance from '@/pages/Finance';
import About from '@/pages/About';
import Dashboard from '@/pages/admin/Dashboard';
import AdminCars from '@/pages/admin/AdminCars';
import AdminLeads from '@/pages/admin/AdminLeads';
import Accessibility from '@/pages/Accessibility';
import AccessibilityWidget from '@/components/AccessibilityWidget';

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <a href="#main-content" className="skip-to-main">דלג לתוכן הראשי</a>
          <Routes>
            {/* Home – standalone with its own layout */}
            <Route path="/" element={<Home />} />

            {/* Customer Routes */}
            <Route element={<CustomerLayout />}>
              <Route path="/cars" element={<Cars />} />
              <Route path="/cars/:id" element={<CarDetail />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/finance" element={<Finance />} />
              <Route path="/about" element={<About />} />
            </Route>

            {/* Admin Routes – protected by AdminLoginGate inside AdminLayout */}
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<Dashboard />} />
              <Route path="/admin/cars" element={<AdminCars />} />
              <Route path="/admin/leads" element={<AdminLeads />} />
            </Route>

            <Route path="/accessibility" element={<Accessibility />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
          <AccessibilityWidget />
        </Router>
        <Toaster />
        <Analytics />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App
