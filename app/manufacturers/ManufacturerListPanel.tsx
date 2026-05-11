'use client';

import { useState, useEffect } from 'react';
import { Manufacturer, SPECIALTIES } from '@/lib/manufacturersData';

interface AddForm {
  name: string;
  emails: { label: string; email: string }[];
  phone: string;
  location: string;
  specialty: string;
}

interface Props {
  manufacturers: Manufacturer[];
  selectedId: string;
  onSelect: (m: Manufacturer) => void;
  onAdd: (m: Manufacturer) => void;
}

const statusDot: Record<string, string> = {
  Available: '#10B981',
  Busy: '#F59E0B',
  Delayed: '#EF4444',
};

const statusLabel: Record<string, string> = {
  Available: 'Active',
  Busy: 'Active',
  Delayed: 'Inactive',
};

const statusStyle: Record<string, { bg: string; color: string }> = {
  Available: { bg: 'rgba(16,185,129,0.10)', color: '#059669' },
  Busy: { bg: 'rgba(16,185,129,0.10)', color: '#059669' },
  Delayed: { bg: 'rgba(107,114,128,0.10)', color: '#6B7280' },
};

type Filter = 'All' | 'Active' | 'Inactive';

const activeStatuses = ['Available', 'Busy'];
const inactiveStatuses = ['Delayed'];

function getSpecialtyStyle(label: string) {
  const found = SPECIALTIES.find((s) => s.label === label);
  return found ?? { label, color: '#6B7280', bg: 'rgba(107,114,128,0.08)' };
}

export default function ManufacturerListPanel({ manufacturers, selectedId, onSelect, onAdd }: Props) {
  const [filter, setFilter] = useState<Filter>('All');
  const [showAdd, setShowAdd] = useState(false);
  const [showSpecialtyDropdown, setShowSpecialtyDropdown] = useState(false);
  const [selectedSpecialty, setSelectedSpecialty] = useState(SPECIALTIES[0]);
  const [form, setForm] = useState<AddForm>({
    name: '',
    emails: [{ label: 'Work', email: '' }],
    phone: '',
    location: '',
    specialty: SPECIALTIES[0].label,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = () => {
    const id = `m${Date.now()}`;
    const initials = form.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
    const primaryEmail = form.emails.find((e) => e.email.trim())?.email ?? form.emails[0].email;
    const newManufacturer: Manufacturer = {
      id,
      name: form.name,
      initials,
      avatarColor: '#BFDBFE',
      email: primaryEmail,
      emails: form.emails.filter((e) => e.email.trim()).map((e) => ({ label: e.label, value: e.email })),
      phone: form.phone,
      location: form.location,
      specialty: form.specialty,
      status: 'Available',
      lastActivity: 'Just now',
      totalRequests: 0,
      completedRequests: 0,
      pendingRequests: 0,
      totalProfit: '$0',
      avgResponseTime: '—',
      requests: [],
    };
    onAdd(newManufacturer);
    setForm({ name: '', emails: [{ label: 'Work', email: '' }], phone: '', location: '', specialty: SPECIALTIES[0].label });
    setSelectedSpecialty(SPECIALTIES[0]);
    setShowAdd(false);
  };

  const filtered = manufacturers.filter((m) => {
    if (filter === 'Active') return activeStatuses.includes(m.status);
    if (filter === 'Inactive') return inactiveStatuses.includes(m.status);
    return true;
  });

  return (
    <div className="flex flex-col h-full">
      <div className="mb-3">
        <div className="flex items-center justify-between mb-3">
          <h2
            className="text-[13px] font-semibold text-[#1A1A1A] uppercase tracking-widest"
            style={{ fontFamily: 'Satoshi, sans-serif' }}
          >
            Manufacturers
            <span className="ml-2 px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#F3F4F6] text-[#6B7280]">
              {filtered.length}
            </span>
          </h2>
          <button
            onClick={() => setShowAdd(true)}
            className="w-7 h-7 flex items-center justify-center rounded-full cursor-pointer hover:opacity-90 transition-opacity"
            style={{ background: 'linear-gradient(135deg, #3B82F6 0%, #6366F1 100%)', boxShadow: '0 2px 8px rgba(59,130,246,0.30)' }}
            title="Add manufacturer"
          >
            <i className="ri-add-line text-white text-[14px]" />
          </button>
        </div>
        <div className="relative mb-3">
          <span className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] text-[14px] w-4 h-4 flex items-center justify-center" />
          <input
            type="text"
            placeholder="Search manufacturers…"
            className="w-full pl-8 pr-3 py-2 rounded-xl text-[12.5px] text-[#1A1A1A] placeholder-[#B0A99F] outline-none border border-[#E5E0DA] bg-[#FAFAF9] focus:border-[#3B82F6] transition-colors"
          />
        </div>
        <div className="flex gap-1.5 p-1 rounded-full" style={{ backgroundColor: '#F3F0ED' }}>
          {(['All', 'Active', 'Inactive'] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="flex-1 py-1 text-[11.5px] font-semibold rounded-full transition-all duration-150 cursor-pointer whitespace-nowrap"
              style={
                filter === f
                  ? { backgroundColor: '#FFFFFF', color: '#1A1A1A', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }
                  : { color: '#9CA3AF' }
              }
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="w-full h-px bg-[#F0EEEB] mb-3" />

      <div className="flex-1 overflow-y-auto -mx-1 px-1" style={{ scrollbarWidth: 'thin', scrollbarColor: '#E5E7EB transparent' }}>
        {mounted && filtered.map((m, index) => {
          const isSelected = m.id === selectedId;
          const specialtyStyle = getSpecialtyStyle(m.specialty);
          return (
            <button
              key={m.id}
              onClick={() => onSelect(m)}
              className={`w-full text-left px-3 py-3 cursor-pointer transition-all duration-150 ${
                index !== filtered.length - 1 ? 'border-b border-[#F2F2F2]' : ''
              } ${isSelected ? '' : 'hover:bg-[#FAFAFA]'}`}
              style={
                isSelected
                  ? { backgroundColor: 'rgba(59,130,246,0.04)', borderLeft: '3px solid #3B82F6' }
                  : { borderLeft: '3px solid transparent' }
              }
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[#1D4ED8] text-[12px] font-bold flex-shrink-0"
                  style={{ backgroundColor: m.avatarColor }}
                >
                  {m.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className="text-[13px] font-semibold text-[#1A1A1A] truncate"
                      style={{ fontFamily: 'Satoshi, sans-serif' }}
                    >
                      {m.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: statusDot[m.status] }}
                      />
                      <span className="text-[11px] text-[#9CA3AF] truncate">{m.email}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span
                      className="px-1.5 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{ backgroundColor: specialtyStyle.bg, color: specialtyStyle.color }}
                    >
                      {m.specialty}
                    </span>
                    <span className="text-[10.5px] text-[#B0A99F]">{m.totalRequests} req</span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setShowAdd(false)} />
          <div
            className="relative w-full max-w-[400px] mx-4 rounded-[24px] p-6"
            style={{ backgroundColor: '#FFFFFF', boxShadow: '0px 24px 64px rgba(0,0,0,0.12)', border: '1px solid rgba(0,0,0,0.06)' }}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-[15px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Add Manufacturer</h3>
              <button onClick={() => setShowAdd(false)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#F3F4F6] cursor-pointer">
                <i className="ri-close-line text-[16px] text-[#9CA3AF]" />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Manufacturer Name</label>
                <input
                  type="text"
                  placeholder="e.g. ArtisanGold Co."
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none"
                  style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)' }}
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
                      style={{ backgroundColor: selectedSpecialty.bg, color: selectedSpecialty.color }}
                    >
                      {selectedSpecialty.label}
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
                          onClick={() => { setSelectedSpecialty(spec); setForm({ ...form, specialty: spec.label }); setShowSpecialtyDropdown(false); }}
                          className="w-full text-left px-3 py-2 rounded-[8px] text-[12px] font-medium flex items-center gap-2 cursor-pointer hover:bg-[#F3F4F6] transition-colors"
                        >
                          <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: spec.color }} />
                          <span style={{ color: spec.color }}>{spec.label}</span>
                          {selectedSpecialty.label === spec.label && (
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
                  {form.emails.map((entry, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Label"
                        value={entry.label}
                        onChange={(e) => {
                          const next = [...form.emails];
                          next[idx].label = e.target.value;
                          setForm({ ...form, emails: next });
                        }}
                        className="w-[90px] px-2 py-2 rounded-[10px] text-[12px] text-[#1A1A1A] outline-none"
                        style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)' }}
                      />
                      <input
                        type="email"
                        placeholder="Email address"
                        value={entry.email}
                        onChange={(e) => {
                          const next = [...form.emails];
                          next[idx].email = e.target.value;
                          setForm({ ...form, emails: next });
                        }}
                        className="flex-1 px-3 py-2 rounded-[10px] text-[12px] text-[#1A1A1A] outline-none"
                        style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)' }}
                      />
                      {form.emails.length > 1 && (
                        <button
                          onClick={() => setForm({ ...form, emails: form.emails.filter((_, i) => i !== idx) })}
                          className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#F3F4F6] cursor-pointer flex-shrink-0"
                        >
                          <i className="ri-close-line text-[14px] text-[#9CA3AF]" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setForm({ ...form, emails: [...form.emails, { label: '', email: '' }] })}
                  className="mt-2 flex items-center gap-1 text-[11px] font-medium text-[#3B82F6] cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <i className="ri-add-line text-[13px]" /> Add another email
                </button>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Contact Number</label>
                <input
                  type="tel"
                  placeholder="e.g. +39 02 1234 5678"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none"
                  style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)' }}
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">
                  Location <span className="normal-case font-normal text-[#C4BDB6]">(optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Milan, Italy"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none"
                  style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)' }}
                />
              </div>
            </div>
            <button
              onClick={handleSubmit}
              className="w-full mt-5 py-3 rounded-[12px] text-[13px] font-semibold text-white cursor-pointer hover:opacity-90 transition-opacity"
              style={{ background: 'linear-gradient(135deg, #3B82F6 0%, #6366F1 100%)', boxShadow: '0 4px 16px rgba(59,130,246,0.28)' }}
            >
              Add Manufacturer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}