'use client';

import { useState, useEffect } from 'react';

const INITIAL = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@craftsmanai.com',
  phone: '+1 (415) 555-0192',
};

export default function ProfileCard() {
  const [form, setForm] = useState(INITIAL);
  const [saved, setSaved] = useState(INITIAL);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const isDirty =
    form.firstName !== saved.firstName ||
    form.lastName !== saved.lastName ||
    form.phone !== saved.phone;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = 'First name is required.';
    if (!form.lastName.trim()) e.lastName = 'Last name is required.';
    if (form.phone && !/^[\d\s\+\-\(\)]{7,20}$/.test(form.phone))
      e.phone = 'Enter a valid phone number.';
    return e;
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
    setSuccess(false);
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setSaved(form);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const initials = `${form.firstName.charAt(0)}${form.lastName.charAt(0)}`.toUpperCase();

  return (
    <div
      className="flex-1 rounded-[20px] p-10"
      style={{
        background: 'rgba(255,255,255,0.72)',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 4px 32px rgba(99,102,241,0.09), 0 1px 4px rgba(0,0,0,0.04)',
        border: '1px solid rgba(255,255,255,0.85)',
      }}
    >
      <div className="mb-8">
        <h2 className="text-[20px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Profile
        </h2>
        <p className="text-[13px] text-[#9CA3AF] mt-1">Manage your account details.</p>
      </div>

      <div className="flex items-center gap-5 mb-10 pb-8 border-b border-black/[0.05]">
        <div
          className="w-[72px] h-[72px] rounded-full flex items-center justify-center text-[24px] font-bold text-white flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #6366F1, #3B82F6)' }}
        >
          {initials}
        </div>
        <div>
          <p className="text-[16px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
            {form.firstName} {form.lastName}
          </p>
          <p className="text-[13px] text-[#9CA3AF] mt-0.5">{form.email}</p>
          <span
            className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
            style={{ background: 'rgba(59,130,246,0.10)', color: '#3B82F6' }}
          >
            <span className="w-3 h-3 flex items-center justify-center ri-shield-check-line text-[12px]"></span>
            Admin
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5 mb-5">
        <Field
          label="First Name"
          value={form.firstName}
          error={errors.firstName}
          onChange={(v) => handleChange('firstName', v)}
        />
        <Field
          label="Last Name"
          value={form.lastName}
          error={errors.lastName}
          onChange={(v) => handleChange('lastName', v)}
        />
      </div>

      <div className="mb-5">
        <label className="block text-[12px] font-semibold text-[#6B7280] mb-1.5 uppercase tracking-wide">
          Email Address
        </label>
        <div
          className="w-full px-4 py-3 rounded-xl text-[13.5px] text-[#9CA3AF] flex items-center gap-2"
          style={{
            background: 'rgba(243,244,246,0.7)',
            border: '1px solid rgba(229,231,235,0.8)',
          }}
        >
          <span className="w-4 h-4 flex items-center justify-center ri-lock-2-line text-[14px] text-[#C4C9D4]"></span>
          {form.email}
        </div>
        <p className="text-[11px] text-[#C4C9D4] mt-1.5">Used for login and communication.</p>
      </div>

      <div className="mb-8">
        <Field
          label="Phone Number"
          value={form.phone}
          error={errors.phone}
          onChange={(v) => handleChange('phone', v)}
          placeholder="+1 (000) 000-0000"
        />
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={handleSave}
          disabled={!isDirty}
          className="px-7 py-2.5 rounded-xl text-[13.5px] font-semibold text-white transition-all duration-200 cursor-pointer whitespace-nowrap"
          style={
            isDirty
              ? {
                  background: 'linear-gradient(135deg, #6366F1, #3B82F6)',
                  boxShadow: '0 4px 14px rgba(99,102,241,0.30)',
                }
              : {
                  background: 'rgba(209,213,219,0.7)',
                  cursor: 'not-allowed',
                }
          }
        >
          Save Changes
        </button>

        {success && (
          <div className="flex items-center gap-2 text-[13px] font-medium text-emerald-600">
            <span className="w-4 h-4 flex items-center justify-center ri-checkbox-circle-line text-[16px]"></span>
            Profile updated successfully
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  error,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-[12px] font-semibold text-[#6B7280] mb-1.5 uppercase tracking-wide">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl text-[13.5px] text-[#1A1A2E] outline-none transition-all duration-150"
        style={{
          background: 'rgba(255,255,255,0.85)',
          border: error ? '1.5px solid #F87171' : '1.5px solid rgba(229,231,235,0.9)',
          boxShadow: error ? '0 0 0 3px rgba(248,113,113,0.10)' : 'none',
          fontFamily: 'Inter, sans-serif',
        }}
        onFocus={(e) => {
          if (!error) e.currentTarget.style.border = '1.5px solid rgba(99,102,241,0.5)';
          if (!error) e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.10)';
        }}
        onBlur={(e) => {
          if (!error) e.currentTarget.style.border = '1.5px solid rgba(229,231,235,0.9)';
          if (!error) e.currentTarget.style.boxShadow = 'none';
        }}
      />
      {error && <p className="text-[11px] text-red-400 mt-1.5">{error}</p>}
    </div>
  );
}
