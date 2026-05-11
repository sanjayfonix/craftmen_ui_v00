'use client';

import { useState, useEffect, useMemo } from 'react';
import { Manufacturer, SPECIALTIES } from '@/lib/manufacturersData';

interface Props {
  manufacturer: Manufacturer;
  onEdit: (updated: Manufacturer) => void;
}

const statusStyle: Record<string, { bg: string; color: string; dot: string; label: string }> = {
  Available: { bg: 'rgba(16,185,129,0.10)', color: '#059669', dot: '#10B981', label: 'Active' },
  Busy:      { bg: 'rgba(16,185,129,0.10)', color: '#059669', dot: '#10B981', label: 'Active' },
  Delayed:   { bg: 'rgba(107,114,128,0.10)', color: '#6B7280', dot: '#9CA3AF', label: 'Inactive' },
};

function getSpecialtyStyle(label: string) {
  const found = SPECIALTIES.find((s) => s.label === label);
  return found ?? { label, color: '#6B7280', bg: 'rgba(107,114,128,0.08)' };
}

const kpis = (m: Manufacturer) => [
  {
    label: 'Total Requests',
    value: String(m.totalRequests),
    icon: 'ri-file-list-3-line',
    iconColor: '#3B82F6',
    iconBg: 'rgba(59,130,246,0.10)',
  },
  {
    label: 'Completed',
    value: String(m.completedRequests),
    icon: 'ri-checkbox-circle-line',
    iconColor: '#16A34A',
    iconBg: 'rgba(34,197,94,0.10)',
  },
  {
    label: 'Total Profit',
    value: m.totalProfit,
    icon: 'ri-money-dollar-circle-line',
    iconColor: '#D97706',
    iconBg: 'rgba(245,158,11,0.10)',
  },
  {
    label: 'Pending',
    value: String(m.pendingRequests),
    icon: 'ri-time-line',
    iconColor: '#7C3AED',
    iconBg: 'rgba(139,92,246,0.10)',
  },
];

export default function ManufacturerHeader({ manufacturer: m, onEdit }: Props) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [editName, setEditName] = useState(m.name);
  const [editPhone, setEditPhone] = useState(m.phone);
  const [editLocation, setEditLocation] = useState(m.location);
  const [editSpecialty, setEditSpecialty] = useState(m.specialty);
  const [editStatus, setEditStatus] = useState<'Available' | 'Busy' | 'Delayed'>(m.status);
  const [editEmails, setEditEmails] = useState<{ label: string; value: string }[]>(m.emails?.length ? m.emails : [{ label: 'Work', value: m.email }]);
  const [showSpecialtyDropdown, setShowSpecialtyDropdown] = useState(false);

  const specialtyStyle = useMemo(() => getSpecialtyStyle(editSpecialty), [editSpecialty]);

  useEffect(() => {
    setEditName(m.name);
    setEditPhone(m.phone);
    setEditLocation(m.location);
    setEditSpecialty(m.specialty);
    setEditStatus(m.status);
    setEditEmails(m.emails?.length ? m.emails : [{ label: 'Work', value: m.email }]);
  }, [m]);

  const s = statusStyle[m.status];

  const handleSave = () => {
    const primaryEmail = editEmails.find((e) => e.value.trim())?.value ?? editEmails[0]?.value ?? m.email;
    onEdit({
      ...m,
      name: editName,
      phone: editPhone,
      location: editLocation,
      specialty: editSpecialty,
      status: editStatus,
      email: primaryEmail,
      emails: editEmails.filter((e) => e.value.trim()),
    });
    setShowEdit(false);
  };

  const allEmails = m.emails?.length ? m.emails : [{ label: 'Work', value: m.email }];

  return (
    <>
      <div className="mb-5">
        <div
          className="rounded-[20px] p-6 mb-4"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(249,248,245,0.90) 100%)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.05), 0 1px 4px rgba(0,0,0,0.03)',
            border: '1px solid rgba(255,255,255,0.8)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="flex items-center gap-5">
            <div
              className="w-[64px] h-[64px] rounded-full flex items-center justify-center text-[#1D4ED8] text-[20px] font-bold flex-shrink-0"
              style={{ backgroundColor: m.avatarColor, boxShadow: '0 4px 16px rgba(191,219,254,0.60)' }}
            >
              {m.initials}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2.5 mb-1">
                <h2
                  className="text-[20px] font-semibold text-[#1A1A1A] truncate"
                  style={{ fontFamily: 'Satoshi, sans-serif', letterSpacing: '-0.3px' }}
                >
                  {m.name}
                </h2>
                <span
                  className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold flex-shrink-0"
                  style={{ backgroundColor: s.bg, color: s.color }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.dot }} />
                  {s.label}
                </span>
                <span
                  className="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold flex-shrink-0"
                  style={{ backgroundColor: getSpecialtyStyle(m.specialty).bg, color: getSpecialtyStyle(m.specialty).color }}
                >
                  {m.specialty}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-1">
                <span className="flex items-center gap-1.5 text-[12.5px] text-[#6B7280]">
                  <span className="w-4 h-4 flex items-center justify-center"><i className="ri-map-pin-line text-[12px]" /></span>
                  {m.location}
                </span>
                <span className="flex items-center gap-1.5 text-[12.5px] text-[#6B7280]">
                  <span className="w-4 h-4 flex items-center justify-center"><i className="ri-phone-line text-[12px]" /></span>
                  {m.phone}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5">
                {allEmails.map((e, idx) => (
                  <span key={idx} className="flex items-center gap-1 text-[12.5px] text-[#6B7280]">
                    <span className="w-4 h-4 flex items-center justify-center"><i className="ri-mail-line text-[12px]" /></span>
                    <span className="text-[10.5px] text-[#9CA3AF] font-medium">{e.label}:</span>
                    {e.value}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => setShowEdit(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] text-[12px] font-semibold transition-all cursor-pointer whitespace-nowrap hover:opacity-90"
                style={{ background: 'rgba(59,130,246,0.08)', color: '#3B82F6', border: '1px solid rgba(59,130,246,0.15)' }}
              >
                <i className="ri-edit-line text-[13px]" />
                Edit Manufacturer
              </button>
              <button
                onClick={() => setShowConfirm(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] text-[12px] font-semibold transition-all cursor-pointer whitespace-nowrap hover:opacity-90"
                style={{ background: 'rgba(239,68,68,0.08)', color: '#DC2626', border: '1px solid rgba(239,68,68,0.15)' }}
              >
                <i className="ri-building-4-line text-[13px]" />
                Remove Manufacturer
              </button>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#F0EEEB] flex items-center gap-2 text-[11.5px] text-[#9CA3AF]">
            <i className="ri-time-line text-[12px]" />
            Avg response time: <span className="font-semibold text-[#6B7280]">{m.avgResponseTime}</span>
            <span className="w-1 h-1 rounded-full bg-[#D1D5DB] mx-1" />
            <i className="ri-calendar-line text-[12px]" />
            Last activity: {m.lastActivity}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {kpis(m).map((k) => (
            <div
              key={k.label}
              className="rounded-[16px] p-4 flex items-center gap-3"
              style={{
                background: 'rgba(255,255,255,0.90)',
                boxShadow: '0 2px 12px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.03)',
                border: '1px solid rgba(255,255,255,0.8)',
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: k.iconBg }}
              >
                <i className={`${k.icon} text-[16px]`} style={{ color: k.iconColor }} />
              </div>
              <div>
                <div
                  className="text-[18px] font-bold text-[#1A1A1A] leading-none"
                  style={{ fontFamily: 'Satoshi, sans-serif' }}
                >
                  {k.value}
                </div>
                <div className="text-[11px] text-[#9CA3AF] mt-0.5 whitespace-nowrap">{k.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setShowEdit(false)} />
          <div
            className="relative w-full max-w-[420px] mx-4 rounded-[24px] p-6"
            style={{ backgroundColor: '#FFFFFF', boxShadow: '0px 24px 64px rgba(0,0,0,0.12)', border: '1px solid rgba(0,0,0,0.06)' }}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-[15px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Edit Manufacturer</h3>
              <button onClick={() => setShowEdit(false)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#F3F4F6] cursor-pointer">
                <i className="ri-close-line text-[16px] text-[#9CA3AF]" />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <div>
                <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Manufacturer Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none"
                  style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Specialty</label>
                <div className="relative">
                  <button
                    onClick={() => setShowSpecialtyDropdown((prev) => !prev)}
                    className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none flex items-center justify-between cursor-pointer"
                    style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
                  >
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                      style={{ backgroundColor: specialtyStyle.bg, color: specialtyStyle.color }}
                    >
                      {specialtyStyle.label}
                    </span>
                    <i className={`ri-arrow-down-s-line text-[14px] text-[#9CA3AF] transition-transform ${showSpecialtyDropdown ? 'rotate-180' : ''}`} />
                  </button>
                  {showSpecialtyDropdown && (
                    <div
                      className="absolute left-0 right-0 top-full mt-1 rounded-[12px] p-1.5 z-10"
                      style={{ backgroundColor: '#FFFFFF', boxShadow: '0 8px 32px rgba(0,0,0,0.12)', border: '1px solid rgba(0,0,0,0.06)' }}
                    >
                      {SPECIALTIES.map((spec) => (
                        <button
                          key={spec.label}
                          onClick={() => { setEditSpecialty(spec.label); setShowSpecialtyDropdown(false); }}
                          className="w-full text-left px-3 py-2 rounded-[8px] text-[12px] font-medium flex items-center gap-2 cursor-pointer hover:bg-[#F3F4F6] transition-colors"
                        >
                          <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: spec.color }} />
                          <span style={{ color: spec.color }}>{spec.label}</span>
                          {editSpecialty === spec.label && (
                            <i className="ri-check-line text-[12px] ml-auto" style={{ color: spec.color }} />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Email Addresses</label>
                <div className="flex flex-col gap-2">
                  {editEmails.map((entry, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Label"
                        value={entry.label}
                        onChange={(e) => {
                          const next = [...editEmails];
                          next[idx].label = e.target.value;
                          setEditEmails(next);
                        }}
                        className="w-[90px] px-2 py-2 rounded-[10px] text-[12px] text-[#1A1A1A] outline-none"
                        style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
                      />
                      <input
                        type="email"
                        placeholder="Email address"
                        value={entry.value}
                        onChange={(e) => {
                          const next = [...editEmails];
                          next[idx].value = e.target.value;
                          setEditEmails(next);
                        }}
                        className="flex-1 px-3 py-2 rounded-[10px] text-[12px] text-[#1A1A1A] outline-none"
                        style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
                      />
                      {editEmails.length > 1 && (
                        <button
                          onClick={() => setEditEmails(editEmails.filter((_, i) => i !== idx))}
                          className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#F3F4F6] cursor-pointer flex-shrink-0"
                        >
                          <i className="ri-close-line text-[14px] text-[#9CA3AF]" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setEditEmails([...editEmails, { label: '', value: '' }])}
                  className="mt-2 flex items-center gap-1 text-[11px] font-medium text-[#3B82F6] cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <i className="ri-add-line text-[13px]" /> Add another email
                </button>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Phone Number</label>
                <input
                  type="text"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none"
                  style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Location</label>
                <input
                  type="text"
                  value={editLocation}
                  onChange={(e) => setEditLocation(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none"
                  style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Status</label>
                <div className="flex items-center gap-2">
                  {(['Available', 'Busy', 'Delayed'] as const).map((st) => {
                    const active = editStatus === st;
                    const colors = {
                      Available: { bg: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.20)', color: '#059669' },
                      Busy: { bg: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.20)', color: '#3B82F6' },
                      Delayed: { bg: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.20)', color: '#DC2626' },
                    };
                    return (
                      <button
                        key={st}
                        onClick={() => setEditStatus(st)}
                        className="flex-1 py-2 rounded-[10px] text-[12px] font-medium cursor-pointer transition-all whitespace-nowrap"
                        style={
                          active
                            ? { backgroundColor: colors[st].bg, color: colors[st].color, border: colors[st].border }
                            : { backgroundColor: '#F7F6F3', color: '#9CA3AF', border: '1px solid rgba(0,0,0,0.06)' }
                        }
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex gap-2.5 mt-5">
              <button
                onClick={() => setShowEdit(false)}
                className="flex-1 py-2.5 rounded-[12px] text-[13px] font-semibold text-[#6B7280] cursor-pointer hover:bg-[#F3F4F6] transition-colors"
                style={{ border: '1px solid rgba(0,0,0,0.07)' }}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 py-2.5 rounded-[12px] text-[13px] font-semibold text-white cursor-pointer hover:opacity-90 transition-opacity"
                style={{ background: 'linear-gradient(135deg, #3B82F6 0%, #6366F1 100%)', boxShadow: '0 4px 16px rgba(59,130,246,0.28)' }}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setShowConfirm(false)} />
          <div
            className="relative w-full max-w-[380px] mx-4 rounded-[24px] p-6"
            style={{ backgroundColor: '#FFFFFF', boxShadow: '0px 24px 64px rgba(0,0,0,0.12)', border: '1px solid rgba(0,0,0,0.06)' }}
          >
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(239,68,68,0.08)' }}>
              <i className="ri-building-4-line text-[22px] text-[#DC2626]" />
            </div>
            <h3 className="text-[15px] font-semibold text-[#1A1A1A] text-center mb-1.5" style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Remove Manufacturer?
            </h3>
            <p className="text-[12.5px] text-[#9CA3AF] text-center mb-5 leading-relaxed">
              Are you sure you want to remove{' '}
              <span className="font-semibold text-[#6B7280]">{m.name}</span> from your manufacturer list? This action cannot be undone.
            </p>
            <div className="flex gap-2.5">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-2.5 rounded-[12px] text-[13px] font-semibold text-[#6B7280] cursor-pointer hover:bg-[#F3F4F6] transition-colors"
                style={{ border: '1px solid rgba(0,0,0,0.07)' }}
              >
                Cancel
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-2.5 rounded-[12px] text-[13px] font-semibold text-white cursor-pointer hover:opacity-90 transition-opacity"
                style={{ backgroundColor: '#DC2626', boxShadow: '0 4px 12px rgba(220,38,38,0.25)' }}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}