'use client';

import { useState } from 'react';

type Role = 'Admin' | 'Designer' | 'Sales';

interface Member {
  id: string;
  name: string;
  email: string;
  role: Role;
  initials: string;
}

const INITIAL_MEMBERS: Member[] = [
  { id: '1', name: 'John Doe', email: 'john.doe@craftsmanai.com', role: 'Admin', initials: 'JD' },
  { id: '2', name: 'Priya Sharma', email: 'priya.sharma@craftsmanai.com', role: 'Designer', initials: 'PS' },
  { id: '3', name: 'Marcus Lee', email: 'marcus.lee@craftsmanai.com', role: 'Sales', initials: 'ML' },
  { id: '4', name: 'Aisha Patel', email: 'aisha.patel@craftsmanai.com', role: 'Designer', initials: 'AP' },
  { id: '5', name: 'Tom Nguyen', email: 'tom.nguyen@craftsmanai.com', role: 'Sales', initials: 'TN' },
];

const ROLE_STYLES: Record<Role, { bg: string; color: string }> = {
  Admin: { bg: 'rgba(99,102,241,0.10)', color: '#6366F1' },
  Designer: { bg: 'rgba(59,130,246,0.10)', color: '#3B82F6' },
  Sales: { bg: 'rgba(16,185,129,0.10)', color: '#10B981' },
};

const ROLES: Role[] = ['Designer', 'Sales'];

export default function TeamCard() {
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editRole, setEditRole] = useState<Role>('Designer');
  const [showInvite, setShowInvite] = useState(false);
  const [inviteForm, setInviteForm] = useState({ name: '', email: '', role: 'Designer' as Role });
  const [inviteErrors, setInviteErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<string | null>(null);
  const [showRemoveConfirm, setShowRemoveConfirm] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleEditOpen = (m: Member) => {
    setEditingId(m.id);
    setEditRole(m.role);
  };

  const handleEditSave = (id: string) => {
    setMembers((prev) => prev.map((m) => m.id === id ? { ...m, role: editRole } : m));
    setEditingId(null);
    showToast('Role updated successfully');
  };

  const handleRemove = (id: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
    setShowRemoveConfirm(null);
    setEditingId(null);
    showToast('Member removed');
  };

  const validateInvite = () => {
    const e: Record<string, string> = {};
    if (!inviteForm.name.trim()) e.name = 'Full name is required.';
    if (!inviteForm.email.trim()) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteForm.email)) e.email = 'Enter a valid email.';
    else if (members.some((m) => m.email.toLowerCase() === inviteForm.email.toLowerCase()))
      e.email = 'This email has already been invited.';
    return e;
  };

  const handleSendInvite = () => {
    const e = validateInvite();
    if (Object.keys(e).length > 0) { setInviteErrors(e); return; }
    const parts = inviteForm.name.trim().split(' ');
    const initials = parts.length >= 2
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
      : parts[0].slice(0, 2).toUpperCase();
    const newMember: Member = {
      id: Date.now().toString(),
      name: inviteForm.name.trim(),
      email: inviteForm.email.trim(),
      role: inviteForm.role,
      initials,
    };
    setMembers((prev) => [...prev, newMember]);
    setInviteForm({ name: '', email: '', role: 'Designer' });
    setInviteErrors({});
    setShowInvite(false);
    showToast('Invitation sent successfully');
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
          className="fixed top-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl text-[13px] font-medium text-white shadow-xl"
          style={{ background: 'linear-gradient(135deg, #6366F1, #3B82F6)' }}
        >
          <span className="w-4 h-4 flex items-center justify-center ri-checkbox-circle-line text-[16px]"></span>
          {toast}
        </div>
      )}

      <div className="flex items-start justify-between mb-7">
        <div>
          <h2 className="text-[20px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Team
          </h2>
          <p className="text-[13px] text-[#9CA3AF] mt-1">Manage your team members and their roles.</p>
        </div>
        <button
          onClick={() => { setShowInvite(true); setInviteErrors({}); }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold text-white whitespace-nowrap cursor-pointer transition-all duration-150"
          style={{
            background: 'linear-gradient(135deg, #6366F1, #3B82F6)',
            boxShadow: '0 4px 14px rgba(99,102,241,0.28)',
          }}
        >
          <span className="w-4 h-4 flex items-center justify-center ri-user-add-line text-[15px]"></span>
          Invite Member
        </button>
      </div>

      <div className="mb-3 px-1 grid grid-cols-[1fr_120px_100px] gap-4">
        <span className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-widest">Member</span>
        <span className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-widest">Role</span>
        <span className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-widest">Action</span>
      </div>

      <div className="flex flex-col gap-2">
        {members.map((m) => (
          <div
            key={m.id}
            className="grid grid-cols-[1fr_120px_100px] gap-4 items-center px-4 py-3.5 rounded-2xl transition-all duration-150"
            style={{ background: 'rgba(249,250,251,0.8)', border: '1px solid rgba(229,231,235,0.6)' }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-[12px] font-bold flex-shrink-0"
                style={{ backgroundColor: '#BFDBFE', color: '#1D4ED8' }}
              >
                {m.initials}
              </div>
              <div className="min-w-0">
                <p className="text-[13.5px] font-semibold text-[#1A1A2E] truncate" style={{ fontFamily: 'Satoshi, sans-serif' }}>
                  {m.name}
                </p>
                <p className="text-[12px] text-[#9CA3AF] truncate">{m.email}</p>
              </div>
            </div>

            <div>
              {editingId === m.id ? (
                <div className="relative">
                  <select
                    value={editRole}
                    onChange={(e) => setEditRole(e.target.value as Role)}
                    className="w-full pl-3 pr-8 py-1.5 rounded-lg text-[12.5px] font-medium outline-none cursor-pointer appearance-none"
                    style={{
                      background: 'rgba(255,255,255,0.95)',
                      border: '1.5px solid rgba(99,102,241,0.4)',
                      color: '#1A1A2E',
                    }}
                  >
                    {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 ri-arrow-down-s-line text-[14px] text-[#9CA3AF] pointer-events-none"></span>
                </div>
              ) : (
                <span
                  className="inline-flex px-2.5 py-1 rounded-full text-[11.5px] font-semibold"
                  style={ROLE_STYLES[m.role]}
                >
                  {m.role}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {m.role === 'Admin' ? (
                <span className="px-3.5 py-1.5 rounded-lg text-[12px] font-medium text-[#C4C9D4] whitespace-nowrap select-none">
                  Protected
                </span>
              ) : editingId === m.id ? (
                <>
                  <button
                    onClick={() => handleEditSave(m.id)}
                    className="px-3 py-1.5 rounded-lg text-[12px] font-semibold text-white cursor-pointer whitespace-nowrap"
                    style={{ background: 'linear-gradient(135deg, #6366F1, #3B82F6)' }}
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setShowRemoveConfirm(m.id)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg cursor-pointer transition-colors hover:bg-red-50"
                    title="Remove member"
                  >
                    <span className="ri-delete-bin-6-line text-[15px] text-red-400"></span>
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg cursor-pointer transition-colors hover:bg-black/5"
                  >
                    <span className="ri-close-line text-[15px] text-[#9CA3AF]"></span>
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleEditOpen(m)}
                  className="px-3.5 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer whitespace-nowrap transition-all duration-150"
                  style={{ color: '#6366F1', background: 'rgba(99,102,241,0.08)' }}
                >
                  Edit
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <p className="text-[11.5px] text-[#C4C9D4] mt-5 px-1">
        Roles define access across requests and workflows.
      </p>

      {showRemoveConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(4px)' }}>
          <div
            className="rounded-[20px] p-8 w-[360px] flex flex-col gap-5"
            style={{
              background: 'rgba(255,255,255,0.98)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
              border: '1px solid rgba(255,255,255,0.9)',
            }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(239,68,68,0.10)' }}>
                <span className="ri-user-unfollow-line text-[20px] text-red-500"></span>
              </div>
              <div>
                <p className="text-[15px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Remove Member</p>
                <p className="text-[12px] text-[#9CA3AF]">This action cannot be undone.</p>
              </div>
            </div>
            <p className="text-[13px] text-[#6B7280]">
              Are you sure you want to remove <span className="font-semibold text-[#1A1A2E]">{members.find(m => m.id === showRemoveConfirm)?.name}</span> from the team?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowRemoveConfirm(null)}
                className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold cursor-pointer whitespace-nowrap"
                style={{ background: 'rgba(243,244,246,0.9)', color: '#6B7280' }}
              >
                Cancel
              </button>
              <button
                onClick={() => handleRemove(showRemoveConfirm)}
                className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold text-white cursor-pointer whitespace-nowrap"
                style={{ background: 'linear-gradient(135deg, #EF4444, #F87171)' }}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

      {showInvite && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(6px)' }}>
          <div
            className="rounded-[24px] p-8 w-[440px] flex flex-col gap-6"
            style={{
              background: 'rgba(255,255,255,0.98)',
              boxShadow: '0 24px 64px rgba(99,102,241,0.22)',
              border: '1px solid rgba(255,255,255,0.9)',
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-[18px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
                  Invite Member
                </h3>
                <p className="text-[12.5px] text-[#9CA3AF] mt-1">Add a new team member to collaborate on projects.</p>
              </div>
              <button
                onClick={() => setShowInvite(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full cursor-pointer hover:bg-black/5 transition-colors"
              >
                <span className="ri-close-line text-[18px] text-[#9CA3AF]"></span>
              </button>
            </div>

            <InviteField
              label="Full Name"
              value={inviteForm.name}
              error={inviteErrors.name}
              placeholder="e.g. Sarah Johnson"
              onChange={(v) => { setInviteForm((p) => ({ ...p, name: v })); setInviteErrors((p) => ({ ...p, name: '' })); }}
            />
            <InviteField
              label="Email Address"
              value={inviteForm.email}
              error={inviteErrors.email}
              placeholder="e.g. sarah@craftsmanai.com"
              onChange={(v) => { setInviteForm((p) => ({ ...p, email: v })); setInviteErrors((p) => ({ ...p, email: '' })); }}
            />

            <div>
              <label className="block text-[12px] font-semibold text-[#6B7280] mb-1.5 uppercase tracking-wide">Role</label>
              <div className="relative">
                <select
                  value={inviteForm.role}
                  onChange={(e) => setInviteForm((p) => ({ ...p, role: e.target.value as Role }))}
                  className="w-full pl-4 pr-10 py-3 rounded-xl text-[13.5px] outline-none cursor-pointer appearance-none"
                  style={{
                    background: 'rgba(255,255,255,0.85)',
                    border: '1.5px solid rgba(229,231,235,0.9)',
                    color: '#1A1A2E',
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 ri-arrow-down-s-line text-[16px] text-[#9CA3AF] pointer-events-none"></span>
              </div>
              <p className="text-[11px] text-[#C4C9D4] mt-1.5">Roles define access across requests and workflows.</p>
            </div>

            <div className="flex gap-3 pt-1">
              <button
                onClick={() => setShowInvite(false)}
                className="flex-1 py-3 rounded-xl text-[13.5px] font-semibold cursor-pointer whitespace-nowrap transition-all"
                style={{ background: 'rgba(243,244,246,0.9)', color: '#6B7280' }}
              >
                Cancel
              </button>
              <button
                onClick={handleSendInvite}
                className="flex-1 py-3 rounded-xl text-[13.5px] font-semibold text-white cursor-pointer whitespace-nowrap transition-all"
                style={{
                  background: 'linear-gradient(135deg, #6366F1, #3B82F6)',
                  boxShadow: '0 4px 14px rgba(99,102,241,0.28)',
                }}
              >
                Send Invite
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function InviteField({
  label, value, error, placeholder, onChange,
}: {
  label: string; value: string; error?: string; placeholder?: string; onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-[12px] font-semibold text-[#6B7280] mb-1.5 uppercase tracking-wide">{label}</label>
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
          if (!error) { e.currentTarget.style.border = '1.5px solid rgba(99,102,241,0.5)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.10)'; }
        }}
        onBlur={(e) => {
          if (!error) { e.currentTarget.style.border = '1.5px solid rgba(229,231,235,0.9)'; e.currentTarget.style.boxShadow = 'none'; }
        }}
      />
      {error && <p className="text-[11px] text-red-400 mt-1.5">{error}</p>}
    </div>
  );
}
