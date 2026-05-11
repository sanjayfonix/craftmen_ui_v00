'use client';

import { useState, useMemo, useEffect } from 'react';
import { Customer } from '@/lib/customersData';

export default function CustomerHeader({ customer, onEdit }: { customer: Customer; onEdit: (c: Customer) => void }) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [editName, setEditName] = useState(customer.name);
  const [editPhone, setEditPhone] = useState(customer.phone);
  const [editLocation, setEditLocation] = useState(customer.location);
  const [editRole, setEditRole] = useState(customer.role);
  const [editStatus, setEditStatus] = useState<'active' | 'inactive'>(customer.status);
  const [editEmails, setEditEmails] = useState<{ label: string; value: string }[]>(customer.emails?.length ? customer.emails : [{ label: 'Work', value: customer.email }]);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);

  const roleColor = useMemo(() => {
    if (editRole.includes('VIP')) return { text: '#7C3AED', bg: 'rgba(124,58,237,0.08)' };
    if (editRole.includes('Elite')) return { text: '#D97706', bg: 'rgba(217,119,6,0.08)' };
    if (editRole.includes('Premium')) return { text: '#059669', bg: 'rgba(5,150,105,0.08)' };
    return { text: '#4B5563', bg: 'rgba(75,85,99,0.08)' };
  }, [editRole]);

  useEffect(() => {
    setEditName(customer.name);
    setEditPhone(customer.phone);
    setEditLocation(customer.location);
    setEditRole(customer.role);
    setEditStatus(customer.status);
    setEditEmails(customer.emails?.length ? customer.emails : [{ label: 'Work', value: customer.email }]);
  }, [customer]);

  const handleSave = () => {
    const primaryEmail = editEmails.find((e) => e.value.trim())?.value ?? editEmails[0]?.value ?? customer.email;
    onEdit({
      ...customer,
      name: editName,
      phone: editPhone,
      location: editLocation,
      role: editRole,
      status: editStatus,
      email: primaryEmail,
      emails: editEmails.filter((e) => e.value.trim()),
    });
    setShowEdit(false);
  };

  return (
    <>
      <div
        className="rounded-[20px] p-6 mb-5"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(249,248,245,0.90) 100%)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.05), 0 1px 4px rgba(0,0,0,0.03)',
          border: '1px solid rgba(255,255,255,0.8)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="flex items-center gap-5">
          <div className="relative flex-shrink-0">
            <div
              className="w-[72px] h-[72px] rounded-full flex items-center justify-center ring-4 ring-white text-[#1D4ED8] text-[22px] font-bold"
              style={{ backgroundColor: '#BFDBFE', boxShadow: '0 4px 16px rgba(191,219,254,0.60)' }}
            >
              {customer.initials}
            </div>
            <span
              className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #3B82F6, #6366F1)', boxShadow: '0 2px 6px rgba(59,130,246,0.40)' }}
            >
              <i className="ri-vip-crown-line text-[9px] text-white"></i>
            </span>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2.5 mb-1">
              <h2 className="text-[20px] font-semibold text-[#1A1A1A] truncate" style={{ fontFamily: 'Satoshi, sans-serif', letterSpacing: '-0.3px' }}>
                {customer.name}
              </h2>
              <span
                className="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold flex-shrink-0"
                style={{ backgroundColor: 'rgba(59,130,246,0.10)', color: '#3B82F6' }}
              >
                {customer.role}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2">
              {(customer.emails?.length ? customer.emails : [{ label: 'Work', value: customer.email }]).map((e, idx) => (
                <span key={idx} className="flex items-center gap-1 text-[12.5px] text-[#6B7280]">
                  <span className="w-4 h-4 flex items-center justify-center"><i className="ri-mail-line text-[12px]"></i></span>
                  <span className="text-[10.5px] text-[#9CA3AF] font-medium">{e.label}:</span>
                  {e.value}
                </span>
              ))}
              <span className="flex items-center gap-1.5 text-[12.5px] text-[#6B7280]">
                <span className="w-4 h-4 flex items-center justify-center"><i className="ri-phone-line text-[12px]"></i></span>
                {customer.phone}
              </span>
              <span className="flex items-center gap-1.5 text-[12.5px] text-[#6B7280]">
                <span className="w-4 h-4 flex items-center justify-center"><i className="ri-map-pin-line text-[12px]"></i></span>
                {customer.location}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => setShowEdit(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] text-[12px] font-semibold transition-all cursor-pointer whitespace-nowrap hover:opacity-90"
              style={{ background: 'rgba(59,130,246,0.08)', color: '#3B82F6', border: '1px solid rgba(59,130,246,0.15)' }}
            >
              <i className="ri-edit-line text-[13px]"></i>
              Edit Client
            </button>
            <button
              onClick={() => setShowConfirm(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] text-[12px] font-semibold transition-all cursor-pointer whitespace-nowrap hover:opacity-90"
              style={{ background: 'rgba(239,68,68,0.08)', color: '#DC2626', border: '1px solid rgba(239,68,68,0.15)' }}
            >
              <i className="ri-user-unfollow-line text-[13px]"></i>
              Remove Client
            </button>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-[#F0EEEB] flex items-center gap-2 text-[11.5px] text-[#9CA3AF]">
          <i className="ri-calendar-line text-[12px]"></i>
          Client since {customer.addedDate}
          <span className="w-1 h-1 rounded-full bg-[#D1D5DB] mx-1"></span>
          <i className="ri-time-line text-[12px]"></i>
          Last interaction: {customer.lastInteraction}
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
              <h3 className="text-[15px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Edit Client</h3>
              <button onClick={() => setShowEdit(false)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#F3F4F6] cursor-pointer">
                <i className="ri-close-line text-[16px] text-[#9CA3AF]"></i>
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <div>
                <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Full Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none"
                  style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Client Tag</label>
                <div className="relative">
                  <button
                    onClick={() => setShowRoleDropdown((prev) => !prev)}
                    className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none flex items-center justify-between cursor-pointer"
                    style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
                  >
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                      style={{ backgroundColor: roleColor.bg, color: roleColor.text }}
                    >
                      {editRole}
                    </span>
                    <i className={`ri-arrow-down-s-line text-[14px] text-[#9CA3AF] transition-transform ${showRoleDropdown ? 'rotate-180' : ''}`}></i>
                  </button>
                  {showRoleDropdown && (
                    <div
                      className="absolute left-0 right-0 top-full mt-1 rounded-[12px] p-1.5 z-10"
                      style={{ backgroundColor: '#FFFFFF', boxShadow: '0 8px 32px rgba(0,0,0,0.12)', border: '1px solid rgba(0,0,0,0.06)' }}
                    >
                      {['VIP Customer', 'Elite Customer', 'Premium Customer', 'Regular Customer'].map((role) => {
                        const roleStyle = role.includes('VIP')
                          ? { color: '#7C3AED', dot: '#7C3AED' }
                          : role.includes('Elite')
                            ? { color: '#D97706', dot: '#D97706' }
                            : role.includes('Premium')
                              ? { color: '#059669', dot: '#059669' }
                              : { color: '#4B5563', dot: '#4B5563' };
                        return (
                          <button
                            key={role}
                            onClick={() => { setEditRole(role); setShowRoleDropdown(false); }}
                            className="w-full text-left px-3 py-2 rounded-[8px] text-[12px] font-medium flex items-center gap-2 cursor-pointer hover:bg-[#F3F4F6] transition-colors"
                          >
                            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: roleStyle.dot }}></span>
                            <span style={{ color: roleStyle.color }}>{role}</span>
                            {editRole === role && (
                              <i className="ri-check-line text-[12px] ml-auto" style={{ color: roleStyle.color }}></i>
                            )}
                          </button>
                        );
                      })}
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
                          <i className="ri-close-line text-[14px] text-[#9CA3AF]"></i>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setEditEmails([...editEmails, { label: '', value: '' }])}
                  className="mt-2 flex items-center gap-1 text-[11px] font-medium text-[#3B82F6] cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <i className="ri-add-line text-[13px]"></i> Add another email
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
                  <button
                    onClick={() => setEditStatus('active')}
                    className="flex-1 py-2 rounded-[10px] text-[12px] font-medium cursor-pointer transition-all"
                    style={{
                      backgroundColor: editStatus === 'active' ? 'rgba(16,185,129,0.08)' : '#F7F6F3',
                      color: editStatus === 'active' ? '#059669' : '#9CA3AF',
                      border: editStatus === 'active' ? '1px solid rgba(16,185,129,0.20)' : '1px solid rgba(0,0,0,0.06)',
                    }}
                  >
                    Active
                  </button>
                  <button
                    onClick={() => setEditStatus('inactive')}
                    className="flex-1 py-2 rounded-[10px] text-[12px] font-medium cursor-pointer transition-all"
                    style={{
                      backgroundColor: editStatus === 'inactive' ? 'rgba(239,68,68,0.08)' : '#F7F6F3',
                      color: editStatus === 'inactive' ? '#DC2626' : '#9CA3AF',
                      border: editStatus === 'inactive' ? '1px solid rgba(239,68,68,0.20)' : '1px solid rgba(0,0,0,0.06)',
                    }}
                  >
                    Inactive
                  </button>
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
              <i className="ri-user-unfollow-line text-[22px] text-[#DC2626]"></i>
            </div>
            <h3 className="text-[15px] font-semibold text-[#1A1A1A] text-center mb-1.5" style={{ fontFamily: 'Satoshi, sans-serif' }}>Remove Client?</h3>
            <p className="text-[12.5px] text-[#9CA3AF] text-center mb-5 leading-relaxed">
              Are you sure you want to remove <span className="font-semibold text-[#6B7280]">{customer.name}</span> from your client list? This action cannot be undone.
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