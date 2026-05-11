'use client';

import { useState } from 'react';

function getStrength(pw: string): { score: number; label: string; color: string } {
  if (!pw) return { score: 0, label: '', color: '' };
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1) return { score, label: 'Weak', color: '#EF4444' };
  if (score <= 3) return { score, label: 'Fair', color: '#F59E0B' };
  if (score === 4) return { score, label: 'Good', color: '#3B82F6' };
  return { score, label: 'Strong', color: '#10B981' };
}

export default function SecurityCard() {
  const [form, setForm] = useState({ current: '', newPw: '', confirm: '' });
  const [show, setShow] = useState({ current: false, newPw: false, confirm: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [twoFA, setTwoFA] = useState(false);
  const [success, setSuccess] = useState(false);
  const [twoFAToast, setTwoFAToast] = useState<string | null>(null);

  const strength = getStrength(form.newPw);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.current) e.current = 'Current password is required.';
    if (!form.newPw) e.newPw = 'New password is required.';
    else if (form.newPw.length < 8) e.newPw = 'Password must be at least 8 characters.';
    else if (strength.score <= 1) e.newPw = 'Password is too weak.';
    if (!form.confirm) e.confirm = 'Please confirm your new password.';
    else if (form.newPw !== form.confirm) e.confirm = 'Passwords do not match.';
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setForm({ current: '', newPw: '', confirm: '' });
    setErrors({});
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3500);
  };

  const handleToggle2FA = () => {
    const next = !twoFA;
    setTwoFA(next);
    setTwoFAToast(next ? 'Two-factor authentication enabled' : 'Two-factor authentication disabled');
    setTimeout(() => setTwoFAToast(null), 2500);
  };

  const isDirty = form.current || form.newPw || form.confirm;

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
      {twoFAToast && (
        <div
          className="fixed top-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl text-[13px] font-medium text-white shadow-xl"
          style={{ background: 'linear-gradient(135deg, #6366F1, #3B82F6)' }}
        >
          <span className="w-4 h-4 flex items-center justify-center ri-checkbox-circle-line text-[16px]"></span>
          {twoFAToast}
        </div>
      )}

      <div className="mb-8">
        <h2 className="text-[20px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Security
        </h2>
        <p className="text-[13px] text-[#9CA3AF] mt-1">Manage your account security and access settings.</p>
      </div>

      <div className="flex flex-col gap-5">

        <div
          className="rounded-2xl p-6"
          style={{ background: 'rgba(249,250,251,0.85)', border: '1px solid rgba(229,231,235,0.55)' }}
        >
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(99,102,241,0.10)' }}>
              <span className="ri-lock-password-line text-[16px] text-[#6366F1] w-4 h-4 flex items-center justify-center"></span>
            </div>
            <div>
              <p className="text-[13.5px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Change Password</p>
              <p className="text-[11.5px] text-[#9CA3AF]">Use a strong password to keep your account secure.</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <PasswordField
              label="Current Password"
              value={form.current}
              show={show.current}
              error={errors.current}
              placeholder="Enter current password"
              onToggle={() => setShow((p) => ({ ...p, current: !p.current }))}
              onChange={(v) => { setForm((p) => ({ ...p, current: v })); setErrors((p) => ({ ...p, current: '' })); }}
            />

            <div>
              <PasswordField
                label="New Password"
                value={form.newPw}
                show={show.newPw}
                error={errors.newPw}
                placeholder="Enter new password"
                onToggle={() => setShow((p) => ({ ...p, newPw: !p.newPw }))}
                onChange={(v) => { setForm((p) => ({ ...p, newPw: v })); setErrors((p) => ({ ...p, newPw: '' })); }}
              />
              {form.newPw && (
                <div className="mt-2.5">
                  <div className="flex gap-1 mb-1.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="flex-1 h-1 rounded-full transition-all duration-300"
                        style={{
                          background: i <= strength.score ? strength.color : 'rgba(209,213,219,0.5)',
                        }}
                      />
                    ))}
                  </div>
                  <p className="text-[11px] font-medium" style={{ color: strength.color }}>
                    {strength.label} password
                  </p>
                </div>
              )}
            </div>

            <PasswordField
              label="Confirm New Password"
              value={form.confirm}
              show={show.confirm}
              error={errors.confirm}
              placeholder="Re-enter new password"
              onToggle={() => setShow((p) => ({ ...p, confirm: !p.confirm }))}
              onChange={(v) => { setForm((p) => ({ ...p, confirm: v })); setErrors((p) => ({ ...p, confirm: '' })); }}
            />
          </div>
        </div>

        <div
          className="rounded-2xl p-5 flex items-center justify-between"
          style={{ background: 'rgba(249,250,251,0.85)', border: '1px solid rgba(229,231,235,0.55)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: twoFA ? 'rgba(16,185,129,0.10)' : 'rgba(99,102,241,0.10)' }}
            >
              <span
                className="ri-shield-check-line text-[18px] w-5 h-5 flex items-center justify-center"
                style={{ color: twoFA ? '#10B981' : '#6366F1' }}
              ></span>
            </div>
            <div>
              <p className="text-[13.5px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
                Two-Factor Authentication
              </p>
              <p className="text-[12px] text-[#9CA3AF] mt-0.5">
                {twoFA ? 'Your account has an extra layer of protection.' : 'Add an extra layer of security to your account.'}
              </p>
            </div>
          </div>

          <button
            onClick={handleToggle2FA}
            className="relative flex-shrink-0 cursor-pointer transition-all duration-200"
            style={{ width: 44, height: 24 }}
          >
            <div
              className="absolute inset-0 rounded-full transition-all duration-300"
              style={{
                background: twoFA
                  ? 'linear-gradient(135deg, #10B981, #059669)'
                  : 'rgba(209,213,219,0.8)',
                boxShadow: twoFA ? '0 2px 8px rgba(16,185,129,0.30)' : 'none',
              }}
            />
            <div
              className="absolute top-[3px] rounded-full bg-white transition-all duration-300"
              style={{
                width: 18,
                height: 18,
                left: twoFA ? 23 : 3,
                boxShadow: '0 1px 4px rgba(0,0,0,0.15)',
              }}
            />
          </button>
        </div>

        <div
          className="rounded-2xl p-5 flex items-center gap-4"
          style={{ background: 'rgba(249,250,251,0.85)', border: '1px solid rgba(229,231,235,0.55)' }}
        >
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(59,130,246,0.10)' }}>
            <span className="ri-computer-line text-[18px] text-[#3B82F6] w-5 h-5 flex items-center justify-center"></span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13.5px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Active Session
            </p>
            <p className="text-[12px] text-[#9CA3AF] mt-0.5">You are currently logged in on this device.</p>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full flex-shrink-0" style={{ background: 'rgba(16,185,129,0.10)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0"></span>
            <span className="text-[11.5px] font-semibold text-emerald-600 whitespace-nowrap">Active now</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-7 pt-6 border-t border-black/[0.05]">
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
              : { background: 'rgba(209,213,219,0.7)', cursor: 'not-allowed' }
          }
        >
          Update Security
        </button>
        {success && (
          <div className="flex items-center gap-2 text-[13px] font-medium text-emerald-600">
            <span className="w-4 h-4 flex items-center justify-center ri-checkbox-circle-line text-[16px]"></span>
            Security settings updated successfully
          </div>
        )}
      </div>
    </div>
  );
}

function PasswordField({
  label, value, show, error, placeholder, onToggle, onChange,
}: {
  label: string; value: string; show: boolean; error?: string;
  placeholder?: string; onToggle: () => void; onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">{label}</label>
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-4 pr-11 py-3 rounded-xl text-[13.5px] text-[#1A1A2E] outline-none transition-all duration-150"
          style={{
            background: 'rgba(255,255,255,0.9)',
            border: error ? '1.5px solid #F87171' : '1.5px solid rgba(229,231,235,0.9)',
            boxShadow: error ? '0 0 0 3px rgba(248,113,113,0.10)' : 'none',
            fontFamily: 'Inter, sans-serif',
          }}
          onFocus={(e) => {
            if (!error) { e.currentTarget.style.border = '1.5px solid rgba(99,102,241,0.5)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.10)'; }
          }}
          onBlur={(e) => {
            if (!error) { e.currentTarget.style.border = '1.5px solid rgba(229,231,235,0.9)'; e.currentTarget.style.boxShadow = 'none'; }
          }}
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center cursor-pointer"
        >
          <span className={`${show ? 'ri-eye-off-line' : 'ri-eye-line'} text-[15px] text-[#9CA3AF]`}></span>
        </button>
      </div>
      {error && <p className="text-[11px] text-red-400 mt-1.5">{error}</p>}
    </div>
  );
}
