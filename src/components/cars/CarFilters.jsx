import React from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = ['SUV', 'Sedan', 'Electric', 'Luxury', 'Sport', 'Compact', 'Truck'];
const FUEL_TYPES = ['Gasoline', 'Diesel', 'Electric', 'Hybrid', 'Plug-in Hybrid'];
const TRANSMISSIONS = ['Automatic', 'Manual'];

export default function CarFilters({ filters, setFilters, expanded, setExpanded }) {
  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: '',
      fuel_type: '',
      transmission: '',
      priceRange: [0, 1000000],
      yearRange: [2010, 2026],
      kmRange: [0, 300000]
    });
  };

  const hasFilters = filters.search || filters.category || filters.fuel_type || filters.transmission ||
  filters.priceRange[0] > 0 || filters.priceRange[1] < 1000000 ||
  filters.yearRange[0] > 2010 || filters.yearRange[1] < 2026 ||
  filters.kmRange[0] > 0 || filters.kmRange[1] < 300000;

  return (
    <div className="space-y-4" dir="rtl">
      {/* Search Bar */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="חיפוש לפי דגם, מותג..."
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)} className="bg-card pr-10 px-3 py-1 text-xl font-extralight underline rounded-md flex h-9 w-full border shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm border-border" />

          
        </div>
        <Button
          variant="outline"
          onClick={() => setExpanded(!expanded)}
          className={`gap-2 ${expanded ? 'text-primary border-primary' : ''}`}>
          
          <SlidersHorizontal className="w-4 h-4" />
          <span className="hidden sm:inline">פילטרים</span>
        </Button>
        {hasFilters &&
        <Button variant="ghost" onClick={clearFilters} size="icon">
            <X className="w-4 h-4" />
          </Button>
        }
      </div>

      {/* Expanded Filters */}
      <AnimatePresence>
        {expanded &&
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="overflow-hidden">
          
            <div className="bg-card border border-border rounded-xl p-6 space-y-6">
              {/* Row 1: Selects */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground font-mono mb-2 block">קטגוריה</label>
                  <Select value={filters.category || "all"} onValueChange={(v) => updateFilter('category', v === 'all' ? '' : v)}>
                    <SelectTrigger className="bg-background"><SelectValue placeholder="הכל" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">הכל</SelectItem>
                      {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground font-mono mb-2 block">סוג דלק</label>
                  <Select value={filters.fuel_type || "all"} onValueChange={(v) => updateFilter('fuel_type', v === 'all' ? '' : v)}>
                    <SelectTrigger className="bg-background"><SelectValue placeholder="הכל" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">הכל</SelectItem>
                      {FUEL_TYPES.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground font-mono mb-2 block">תיבת הילוכים</label>
                  <Select value={filters.transmission || "all"} onValueChange={(v) => updateFilter('transmission', v === 'all' ? '' : v)}>
                    <SelectTrigger className="bg-background"><SelectValue placeholder="הכל" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">הכל</SelectItem>
                      {TRANSMISSIONS.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Row 2: Sliders */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <div className="flex justify-between mb-3">
                    <label className="text-xs text-muted-foreground font-mono">טווח מחיר</label>
                    <span className="text-xs text-primary font-mono">
                      ₪{filters.priceRange[0].toLocaleString()} — ₪{filters.priceRange[1].toLocaleString()}
                    </span>
                  </div>
                  <Slider
                  value={filters.priceRange}
                  min={0}
                  max={1000000}
                  step={10000}
                  onValueChange={(v) => updateFilter('priceRange', v)}
                  className="w-full" />
                
                </div>
                <div>
                  <div className="flex justify-between mb-3">
                    <label className="text-xs text-muted-foreground font-mono">שנה</label>
                    <span className="text-xs text-primary font-mono">
                      {filters.yearRange[0]} — {filters.yearRange[1]}
                    </span>
                  </div>
                  <Slider
                  value={filters.yearRange}
                  min={2010}
                  max={2026}
                  step={1}
                  onValueChange={(v) => updateFilter('yearRange', v)}
                  className="w-full" />
                
                </div>
                <div>
                  <div className="flex justify-between mb-3">
                    <label className="text-xs text-muted-foreground font-mono">ק״מ</label>
                    <span className="text-xs text-primary font-mono">
                      {filters.kmRange[0].toLocaleString()} — {filters.kmRange[1].toLocaleString()}
                    </span>
                  </div>
                  <Slider
                  value={filters.kmRange}
                  min={0}
                  max={300000}
                  step={5000}
                  onValueChange={(v) => updateFilter('kmRange', v)}
                  className="w-full" />
                
                </div>
              </div>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}