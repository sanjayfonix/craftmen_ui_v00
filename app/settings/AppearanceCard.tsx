'use client';

import { useState } from 'react';

type Theme = 'light' | 'dark' | 'system';
type Density = 'comfortable' | 'compact';

const THEMES: { id: Theme; label: string; desc: string; icon: string }[] = [
  { id: 'light', label: 'Light', desc: 'Always use light mode', icon: 'ri-sun-line' },
  { id: 'dark', label: 'Dark', desc: 'Always use dark mode', icon: 'ri-moon-line' },
  { id: 'system', label: 'System', desc: 'Match your device settings', icon: 'ri-computer-line' },
];

export default function AppearanceCard() {
  const [theme, setTheme] = useState<Theme>('light');
  const [density, setDensity] = useState<Density>('comfortable');
  const [animations, setAnimations] = useState(true);
  const [reduceEffects, setReduceEffects] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const handleTheme = (t: Theme) => {
    setTheme(t);
    showToast(`Theme set to ${t === 'system' ? 'System Default' : t.charAt(0).toUpperCase() + t.slice(1)}`);
  };

  const sectionStyle = {
    background: 'rgba(249,250,251,0.85)',
    border: '1px solid rgba(229,231,235,0.55)',
  };

  return (
    <div
      className="rounded-[20px] p-8"
      style={{
        background: 'rgba(255,255,255,0.72)',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 4px 32px rgba(99,102,241,0.09), 0 1px 4px rgba(0,0,0,0.04)',
        border: '1px solid rgba(255,255,255,0.85)',
      }}
    >
      {toast && (
        <div
          className="fixed top-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl text-[13px] font-medium text-white shadow-xl transition-all duration-300"
          style={{ background: 'linear-gradient(135deg, #6366F1, #3B82F6)' }}
        >
          <span className="w-4 h-4 flex items-center justify-center ri-checkbox-circle-line text-[16px]"></span>
          {toast}
        </div>
      )}

      <div className="mb-8">
        <h2 className="text-[20px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Appearance
        </h2>
        <p className="text-[13px] text-[#9CA3AF] mt-1">Customize how the app looks and feels.</p>
      </div>

      <div className="flex flex-col gap-5">

        <div className="rounded-2xl p-6" style={sectionStyle}>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="w-4 h-4 flex items-center justify-center ri-palette-line text-[15px] text-[#6366F1]"></span>
            <p className="text-[13.5px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Theme</p>
          </div>
          <p className="text-[12px] text-[#9CA3AF] mb-5 ml-6">Choose how the interface appears.</p>

          <div className="grid grid-cols-3 gap-3">
            {THEMES.map((t) => {
              const isActive = theme === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => handleTheme(t.id)}
                  className="relative flex flex-col items-center gap-3 p-5 rounded-2xl cursor-pointer transition-all duration-200 text-left"
                  style={
                    isActive
                      ? {
                          background: 'rgba(99,102,241,0.07)',
                          border: '2px solid rgba(99,102,241,0.40)',
                          boxShadow: '0 0 0 4px rgba(99,102,241,0.08)',
                        }
                      : {
                          background: 'rgba(255,255,255,0.80)',
                          border: '2px solid rgba(229,231,235,0.70)',
                        }
                  }
                >
                  {isActive && (
                    <div
                      className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ background: 'linear-gradient(135deg, #6366F1, #3B82F6)' }}
                    >
                      <span className="ri-check-line text-white text-[11px]"></span>
                    </div>
                  )}
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200"
                    style={
                      isActive
                        ? { background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(59,130,246,0.12))' }
                        : { background: 'rgba(243,244,246,0.9)' }
                    }
                  >
                    <span
                      className={`w-5 h-5 flex items-center justify-center ${t.icon} text-[20px] transition-colors duration-200`}
                      style={{ color: isActive ? '#6366F1' : '#9CA3AF' }}
                    ></span>
                  </div>
                  <div className="text-center">
                    <p
                      className="text-[13px] font-semibold transition-colors duration-200"
                      style={{ color: isActive ? '#1A1A2E' : '#374151', fontFamily: 'Satoshi, sans-serif' }}
                    >
                      {t.label}
                    </p>
                    <p className="text-[11px] mt-0.5" style={{ color: isActive ? '#6B7280' : '#9CA3AF' }}>
                      {t.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <p className="text-[11.5px] text-[#9CA3AF] mt-4 flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 flex items-center justify-center ri-information-line text-[13px]"></span>
            Your theme preference will be applied instantly and saved automatically.
          </p>
        </div>

        <div className="rounded-2xl p-6" style={sectionStyle}>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="w-4 h-4 flex items-center justify-center ri-layout-grid-line text-[15px] text-[#6366F1]"></span>
            <p className="text-[13.5px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Layout Density</p>
          </div>
          <p className="text-[12px] text-[#9CA3AF] mb-5 ml-6">Control how compact the interface appears.</p>

          <div className="flex items-center gap-1 p-1 rounded-full w-fit" style={{ background: 'rgba(229,231,235,0.55)', border: '1px solid rgba(229,231,235,0.70)' }}>
            {(['comfortable', 'compact'] as Density[]).map((d) => (
              <button
                key={d}
                onClick={() => { setDensity(d); showToast(`Layout set to ${d.charAt(0).toUpperCase() + d.slice(1)}`); }}
                className="px-5 py-2 rounded-full text-[13px] font-medium transition-all duration-200 cursor-pointer whitespace-nowrap"
                style={
                  density === d
                    ? { background: 'white', color: '#1A1A2E', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }
                    : { color: '#6B7280' }
                }
              >
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </button>
            ))}
          </div>

          <p className="text-[11.5px] text-[#9CA3AF] mt-4">
            {density === 'comfortable'
              ? 'Spacious layout for better readability.'
              : 'Fit more content on screen.'}
          </p>
        </div>

        <div className="rounded-2xl p-6" style={sectionStyle}>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="w-4 h-4 flex items-center justify-center ri-magic-line text-[15px] text-[#6366F1]"></span>
            <p className="text-[13.5px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Motion &amp; Animations</p>
          </div>
          <p className="text-[12px] text-[#9CA3AF] mb-5 ml-6">Disable animations for faster performance or reduced motion.</p>

          <AppToggle
            label="Enable interface animations"
            desc="Smooth transitions and micro-interactions throughout the app."
            enabled={animations}
            onToggle={() => { setAnimations((p) => !p); showToast(!animations ? 'Animations enabled' : 'Animations disabled'); }}
          />
        </div>

        <div className="rounded-2xl p-6" style={sectionStyle}>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="w-4 h-4 flex items-center justify-center ri-eye-line text-[15px] text-[#6366F1]"></span>
            <p className="text-[13.5px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Display Preferences</p>
          </div>
          <p className="text-[12px] text-[#9CA3AF] mb-5 ml-6">Accessibility and visual comfort settings.</p>

          <div className="flex flex-col gap-4">
            <AppToggle
              label="Reduce visual effects"
              desc="Minimise blur, shadows, and transparency effects."
              enabled={reduceEffects}
              onToggle={() => { setReduceEffects((p) => !p); showToast(!reduceEffects ? 'Visual effects reduced' : 'Visual effects restored'); }}
            />
            <div className="border-t border-black/[0.04] pt-4">
              <AppToggle
                label="Use high contrast mode"
                desc="Increase contrast for better readability and accessibility."
                enabled={highContrast}
                onToggle={() => { setHighContrast((p) => !p); showToast(!highContrast ? 'High contrast enabled' : 'High contrast disabled'); }}
              />
            </div>
          </div>
        </div>

        <div
          className="rounded-2xl px-5 py-4 flex items-start gap-3"
          style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.14)' }}
        >
          <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'rgba(99,102,241,0.12)' }}>
            <span className="w-4 h-4 flex items-center justify-center ri-save-line text-[14px] text-[#6366F1]"></span>
          </div>
          <p className="text-[12.5px] text-[#4B5563] leading-relaxed">
            Your appearance preferences are saved automatically and will be applied across your sessions.
          </p>
        </div>

      </div>
    </div>
  );
}

function AppToggle({ label, desc, enabled, onToggle }: {
  label: string; desc: string; enabled: boolean; onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>{label}</p>
        <p className="text-[11.5px] text-[#9CA3AF] mt-0.5">{desc}</p>
      </div>
      <button
        onClick={onToggle}
        className="relative flex-shrink-0 cursor-pointer transition-all duration-200"
        style={{ width: 44, height: 24 }}
      >
        <div
          className="absolute inset-0 rounded-full transition-all duration-300"
          style={{
            background: enabled
              ? 'linear-gradient(135deg, #6366F1, #3B82F6)'
              : 'rgba(209,213,219,0.8)',
            boxShadow: enabled ? '0 2px 8px rgba(99,102,241,0.30)' : 'none',
          }}
        />
        <div
          className="absolute top-[3px] rounded-full bg-white transition-all duration-300"
          style={{
            width: 18,
            height: 18,
            left: enabled ? 23 : 3,
            boxShadow: '0 1px 4px rgba(0,0,0,0.15)',
          }}
        />
      </button>
    </div>
  );
}
