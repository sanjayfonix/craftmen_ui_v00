'use client';

import { useState, useRef, useCallback } from 'react';

const PRESET_COLORS = [
  '#6366F1', '#3B82F6', '#10B981', '#F59E0B',
  '#EC4899', '#8B5CF6', '#EF4444', '#1A1A2E',
];

const INITIAL = {
  brandName: 'Craftsman AI',
  email: 'hello@craftsmanai.com',
  phone: '+1 (415) 555-0192',
  primaryColor: '#6366F1',
  logoUrl: '',
  logoInitials: 'CA',
};

export default function BrandCard() {
  const [form, setForm] = useState(INITIAL);
  const [saved, setSaved] = useState(INITIAL);
  const [dragOver, setDragOver] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isDirty =
    form.brandName !== saved.brandName ||
    form.email !== saved.email ||
    form.phone !== saved.phone ||
    form.primaryColor !== saved.primaryColor ||
    form.logoUrl !== saved.logoUrl;

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setForm((p) => ({ ...p, logoUrl: e.target?.result as string }));
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.brandName.trim()) e.brandName = 'Brand name is required.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (form.phone && !/^[\d\s\+\-\(\)]{7,20}$/.test(form.phone)) e.phone = 'Enter a valid phone number.';
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setSaved({ ...form });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const logoInitials = form.brandName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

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
      <div className="mb-8">
        <h2 className="text-[20px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Brand Settings
        </h2>
        <p className="text-[13px] text-[#9CA3AF] mt-1">Customize how your brand appears across shared designs.</p>
      </div>

      <div className="grid grid-cols-[1fr_280px] gap-8">
        <div className="flex flex-col gap-7">

          <Section title="Brand Identity" icon="ri-store-3-line">
            <div className="flex items-start gap-5">
              <div className="flex flex-col gap-2 flex-shrink-0">
                <label className="text-[11px] font-semibold text-[#6B7280] uppercase tracking-wide">Logo</label>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  className="w-[120px] h-[120px] rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-200 relative overflow-hidden"
                  style={{
                    border: dragOver
                      ? `2px dashed ${form.primaryColor}`
                      : '2px dashed rgba(209,213,219,0.8)',
                    background: dragOver
                      ? `${form.primaryColor}08`
                      : 'rgba(249,250,251,0.8)',
                  }}
                >
                  {form.logoUrl ? (
                    <>
                      <img src={form.logoUrl} alt="Logo" className="w-full h-full object-contain p-2" />
                      <button
                        onClick={(e) => { e.stopPropagation(); setForm((p) => ({ ...p, logoUrl: '' })); }}
                        className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full flex items-center justify-center bg-black/40 hover:bg-black/60 transition-colors"
                      >
                        <span className="ri-close-line text-white text-[11px]"></span>
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="ri-upload-cloud-2-line text-[28px] mb-1.5" style={{ color: dragOver ? form.primaryColor : '#C4C9D4' }}></span>
                      <span className="text-[10.5px] font-medium text-center px-2 leading-tight" style={{ color: dragOver ? form.primaryColor : '#9CA3AF' }}>
                        Drop or click
                      </span>
                    </>
                  )}
                </div>
                <p className="text-[10.5px] text-[#C4C9D4] text-center w-[120px]">Recommended: transparent PNG</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
                />
              </div>

              <div className="flex-1 pt-6">
                <BrandField
                  label="Brand Name"
                  value={form.brandName}
                  error={errors.brandName}
                  placeholder="e.g. Craftsman AI"
                  accentColor={form.primaryColor}
                  onChange={(v) => { setForm((p) => ({ ...p, brandName: v })); setErrors((p) => ({ ...p, brandName: '' })); }}
                />
              </div>
            </div>
          </Section>

          <Section title="Contact Information" icon="ri-contacts-line">
            <div className="flex flex-col gap-4">
              <BrandField
                label="Business Email"
                value={form.email}
                error={errors.email}
                placeholder="hello@yourbrand.com"
                accentColor={form.primaryColor}
                onChange={(v) => { setForm((p) => ({ ...p, email: v })); setErrors((p) => ({ ...p, email: '' })); }}
              />
              <BrandField
                label="Phone Number"
                value={form.phone}
                error={errors.phone}
                placeholder="+1 (000) 000-0000"
                accentColor={form.primaryColor}
                onChange={(v) => { setForm((p) => ({ ...p, phone: v })); setErrors((p) => ({ ...p, phone: '' })); }}
              />
            </div>
          </Section>

          <Section title="Visual Theme" icon="ri-palette-line">
            <div>
              <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wide mb-3">
                Primary Brand Color
              </label>
              <div className="flex items-center gap-3 flex-wrap">
                {PRESET_COLORS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setForm((p) => ({ ...p, primaryColor: c }))}
                    className="w-8 h-8 rounded-full cursor-pointer transition-all duration-150 flex-shrink-0"
                    style={{
                      background: c,
                      boxShadow: form.primaryColor === c
                        ? `0 0 0 2px white, 0 0 0 4px ${c}`
                        : '0 1px 4px rgba(0,0,0,0.12)',
                      transform: form.primaryColor === c ? 'scale(1.15)' : 'scale(1)',
                    }}
                    title={c}
                  />
                ))}
                <div className="relative flex items-center">
                  <div
                    className="w-8 h-8 rounded-full border-2 border-dashed border-[#D1D5DB] flex items-center justify-center cursor-pointer overflow-hidden"
                    style={{ background: PRESET_COLORS.includes(form.primaryColor) ? 'transparent' : form.primaryColor }}
                    title="Custom color"
                  >
                    {PRESET_COLORS.includes(form.primaryColor) ? (
                      <span className="ri-add-line text-[14px] text-[#9CA3AF]"></span>
                    ) : (
                      <span className="ri-check-line text-[14px] text-white"></span>
                    )}
                    <input
                      type="color"
                      value={form.primaryColor}
                      onChange={(e) => setForm((p) => ({ ...p, primaryColor: e.target.value }))}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <div className="w-10 h-10 rounded-xl flex-shrink-0" style={{ background: form.primaryColor }}></div>
                <div>
                  <p className="text-[12.5px] font-semibold text-[#1A1A2E]">{form.primaryColor.toUpperCase()}</p>
                  <p className="text-[11px] text-[#9CA3AF]">Used for highlights and accents.</p>
                </div>
              </div>
            </div>
          </Section>
        </div>

        <div className="flex flex-col gap-5">
          <div>
            <p className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-widest mb-3">Live Preview</p>
            <BrandPreviewCard
              logoUrl={form.logoUrl}
              brandName={form.brandName}
              email={form.email}
              phone={form.phone}
              primaryColor={form.primaryColor}
              initials={logoInitials || 'CA'}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-8 pt-6 border-t border-black/[0.05]">
        <button
          onClick={handleSave}
          disabled={!isDirty}
          className="px-7 py-2.5 rounded-xl text-[13.5px] font-semibold text-white transition-all duration-200 cursor-pointer whitespace-nowrap"
          style={
            isDirty
              ? {
                  background: `linear-gradient(135deg, ${form.primaryColor}, #3B82F6)`,
                  boxShadow: `0 4px 14px ${form.primaryColor}44`,
                }
              : { background: 'rgba(209,213,219,0.7)', cursor: 'not-allowed' }
          }
        >
          Save Changes
        </button>
        {success && (
          <div className="flex items-center gap-2 text-[13px] font-medium text-emerald-600">
            <span className="w-4 h-4 flex items-center justify-center ri-checkbox-circle-line text-[16px]"></span>
            Brand settings updated
          </div>
        )}
      </div>
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: 'rgba(249,250,251,0.7)', border: '1px solid rgba(229,231,235,0.55)' }}
    >
      <div className="flex items-center gap-2 mb-4">
        <span className={`w-4 h-4 flex items-center justify-center ${icon} text-[15px] text-[#6366F1]`}></span>
        <p className="text-[12.5px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>{title}</p>
      </div>
      {children}
    </div>
  );
}

function BrandField({
  label, value, error, placeholder, accentColor, onChange,
}: {
  label: string; value: string; error?: string; placeholder?: string; accentColor: string; onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 rounded-xl text-[13px] text-[#1A1A2E] outline-none transition-all duration-150"
        style={{
          background: 'rgba(255,255,255,0.9)',
          border: error ? '1.5px solid #F87171' : '1.5px solid rgba(229,231,235,0.9)',
          fontFamily: 'Inter, sans-serif',
        }}
        onFocus={(e) => { e.currentTarget.style.border = `1.5px solid ${accentColor}80`; e.currentTarget.style.boxShadow = `0 0 0 3px ${accentColor}18`; }}
        onBlur={(e) => { e.currentTarget.style.border = error ? '1.5px solid #F87171' : '1.5px solid rgba(229,231,235,0.9)'; e.currentTarget.style.boxShadow = 'none'; }}
      />
      {error && <p className="text-[11px] text-red-400 mt-1">{error}</p>}
    </div>
  );
}

function BrandPreviewCard({
  logoUrl, brandName, email, phone, primaryColor, initials,
}: {
  logoUrl: string; brandName: string; email: string; phone: string; primaryColor: string; initials: string;
}) {
  return (
    <div
      className="rounded-[18px] overflow-hidden"
      style={{
        background: '#FFFFFF',
        boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
        border: '1px solid rgba(229,231,235,0.6)',
      }}
    >
      <div className="h-2 w-full" style={{ background: `linear-gradient(90deg, ${primaryColor}, #3B82F6)` }} />

      <div className="p-5">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden"
            style={{ background: logoUrl ? '#F9FAFB' : `${primaryColor}18`, border: `1.5px solid ${primaryColor}22` }}
          >
            {logoUrl ? (
              <img src={logoUrl} alt="logo" className="w-full h-full object-contain p-1" />
            ) : (
              <span className="text-[13px] font-bold" style={{ color: primaryColor }}>{initials}</span>
            )}
          </div>
          <div>
            <p className="text-[14px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
              {brandName || 'Your Brand'}
            </p>
            <p className="text-[11px] text-[#9CA3AF]">Design Preview</p>
          </div>
        </div>

        <div
          className="rounded-xl p-3.5 mb-4"
          style={{ background: `${primaryColor}08`, border: `1px solid ${primaryColor}18` }}
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg" style={{ background: `${primaryColor}20` }}></div>
            <div>
              <div className="h-2 w-20 rounded-full mb-1" style={{ background: `${primaryColor}30` }}></div>
              <div className="h-1.5 w-14 rounded-full" style={{ background: 'rgba(156,163,175,0.3)' }}></div>
            </div>
          </div>
          <div className="h-1.5 w-full rounded-full mb-1.5" style={{ background: 'rgba(156,163,175,0.2)' }}></div>
          <div className="h-1.5 w-4/5 rounded-full" style={{ background: 'rgba(156,163,175,0.2)' }}></div>
        </div>

        <div
          className="w-full py-2 rounded-xl text-[11.5px] font-semibold text-white text-center"
          style={{ background: `linear-gradient(135deg, ${primaryColor}, #3B82F6)` }}
        >
          View Design
        </div>

        {(email || phone) && (
          <div className="mt-3 pt-3 border-t border-[#F3F4F6] flex flex-col gap-1">
            {email && (
              <div className="flex items-center gap-1.5">
                <span className="ri-mail-line text-[11px]" style={{ color: primaryColor }}></span>
                <span className="text-[10.5px] text-[#9CA3AF] truncate">{email}</span>
              </div>
            )}
            {phone && (
              <div className="flex items-center gap-1.5">
                <span className="ri-phone-line text-[11px]" style={{ color: primaryColor }}></span>
                <span className="text-[10.5px] text-[#9CA3AF]">{phone}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
