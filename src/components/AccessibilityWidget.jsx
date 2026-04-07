import React, { useState, useEffect, useRef } from 'react';
import { Accessibility, X, ZoomIn, ZoomOut, Sun, Underline, Type, RotateCcw } from 'lucide-react';

const STORAGE_KEY = 'a11y_settings';

const defaultSettings = {
  fontSize: 0,       // -2 to +4 steps
  highContrast: false,
  underlineLinks: false,
  readableFont: false,
};

export default function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(() => {
    try {
      return { ...defaultSettings, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') };
    } catch {
      return defaultSettings;
    }
  });
  const panelRef = useRef(null);
  const buttonRef = useRef(null);

  // Apply settings to document
  useEffect(() => {
    const root = document.documentElement;
    const baseSize = 16;
    const newSize = baseSize + settings.fontSize * 2;
    root.style.fontSize = `${newSize}px`;

    root.classList.toggle('a11y-high-contrast', settings.highContrast);
    root.classList.toggle('a11y-underline-links', settings.underlineLinks);
    root.classList.toggle('a11y-readable-font', settings.readableFont);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open]);

  // Focus trap in panel
  useEffect(() => {
    if (open) {
      setTimeout(() => panelRef.current?.querySelector('button')?.focus(), 50);
    }
  }, [open]);

  const update = (key, value) => setSettings(prev => ({ ...prev, [key]: value }));
  const reset = () => {
    setSettings(defaultSettings);
    document.documentElement.style.fontSize = '';
  };

  const ToggleBtn = ({ label, active, onClick, icon: IconComp }) => (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center gap-2 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-right focus:outline-none focus:ring-2 focus:ring-[#D4AF37] ${
        active
          ? 'bg-[#D4AF37] text-black'
          : 'bg-white/5 hover:bg-white/10 text-white/80'
      }`}
    >
      <IconComp className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
      <span>{label}</span>
      {active && <span className="mr-auto text-xs opacity-70">פעיל</span>}
    </button>
  );

  return (
    <div className="fixed bottom-6 left-6 z-[9999]" dir="rtl">
      {/* Panel */}
      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="הגדרות נגישות"
          className="absolute bottom-16 left-0 w-64 bg-[#1a1a1a] border border-white/10 rounded-2xl shadow-2xl p-4 space-y-2"
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-white font-bold text-sm">הגדרות נגישות</h2>
            <button
              onClick={() => { setOpen(false); buttonRef.current?.focus(); }}
              aria-label="סגור פאנל נגישות"
              className="text-white/40 hover:text-white p-1 rounded focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Font size */}
          <div className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2">
            <span className="text-white/70 text-sm flex-1">גודל טקסט</span>
            <button
              onClick={() => update('fontSize', Math.max(-2, settings.fontSize - 1))}
              aria-label="הקטן טקסט"
              disabled={settings.fontSize <= -2}
              className="w-7 h-7 flex items-center justify-center rounded bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-white text-xs w-6 text-center" aria-live="polite" aria-atomic="true">
              {settings.fontSize > 0 ? `+${settings.fontSize}` : settings.fontSize}
            </span>
            <button
              onClick={() => update('fontSize', Math.min(4, settings.fontSize + 1))}
              aria-label="הגדל טקסט"
              disabled={settings.fontSize >= 4}
              className="w-7 h-7 flex items-center justify-center rounded bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <ToggleBtn
            label="ניגודיות גבוהה"
            active={settings.highContrast}
            onClick={() => update('highContrast', !settings.highContrast)}
            icon={Sun}
          />
          <ToggleBtn
            label="הדגשת קישורים"
            active={settings.underlineLinks}
            onClick={() => update('underlineLinks', !settings.underlineLinks)}
            icon={Underline}
          />
          <ToggleBtn
            label="גופן קריא"
            active={settings.readableFont}
            onClick={() => update('readableFont', !settings.readableFont)}
            icon={Type}
          />

          <button
            onClick={reset}
            className="flex items-center gap-2 w-full px-3 py-2.5 rounded-lg text-sm text-white/50 hover:text-white hover:bg-white/5 transition-all focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            אפס הגדרות
          </button>
        </div>
      )}

      {/* Toggle button */}
      <button
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        aria-label="פתח הגדרות נגישות"
        aria-expanded={open}
        aria-haspopup="dialog"
        className="w-12 h-12 rounded-full bg-[#D4AF37] hover:bg-[#c4a030] text-black shadow-lg flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent"
      >
        <Accessibility className="w-5 h-5" aria-hidden="true" />
      </button>
    </div>
  );
}