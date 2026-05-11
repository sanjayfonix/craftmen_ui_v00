'use client';

import { useState, useMemo } from 'react';
import { Customer } from '@/lib/customersData';

type Filter = 'all' | 'active' | 'inactive';

const TAGS = [
  { label: 'VIP Customer', color: '#7C3AED', bg: 'rgba(124,58,237,0.08)' },
  { label: 'Elite Customer', color: '#D97706', bg: 'rgba(217,119,6,0.08)' },
  { label: 'Premium Customer', color: '#059669', bg: 'rgba(5,150,105,0.08)' },
  { label: 'Regular Customer', color: '#4B5563', bg: 'rgba(75,85,99,0.08)' },
];

interface Props {
  activeId: string;
  onSelect: (id: string) => void;
  customers: Customer[];
  onAdd: (customer: Customer) => void;
}

export default function CustomerListPanel({ activeId, onSelect, customers, onAdd }: Props) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [showAdd, setShowAdd] = useState(false);
  const [showTagDropdown, setShowTagDropdown] = useState(false);
  const [selectedTag, setSelectedTag] = useState(TAGS[0]);
  const [emails, setEmails] = useState([{ label: 'Work', email: '' }]);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newStatus, setNewStatus] = useState<'active' | 'inactive'>('active');

  const filtered = customers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || c.status === filter;
    return matchesSearch && matchesFilter;
  });

  const pills: { label: string; value: Filter }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Inactive', value: 'inactive' },
  ];

  const handleAdd = () => {
    if (!newName.trim()) return;
    const id = `c${Date.now()}`;
    const initials = newName.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
    const primaryEmail = emails.find((e) => e.email.trim())?.email ?? emails[0].email;
    const newCustomer: Customer = {
      id,
      name: newName,
      initials,
      avatarColor: '#BFDBFE',
      email: primaryEmail,
      emails: emails.filter((e) => e.email.trim()).map((e) => ({ label: e.label, value: e.email })),
      phone: newPhone,
      location: newLocation,
      role: selectedTag.label,
      addedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      totalRequests: 0,
      activeProjects: 0,
      lastInteraction: '-',
      totalSpent: '$0',
      status: newStatus,
      projects: [],
      activity: [],
      avatar: '',
    };
    onAdd(newCustomer);
    setNewName('');
    setNewPhone('');
    setNewLocation('');
    setEmails([{ label: 'Work', email: '' }]);
    setSelectedTag(TAGS[0]);
    setNewStatus('active');
    setShowAdd(false);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[13px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Customers
          <span className="ml-2 px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#F3F4F6] text-[#6B7280]">
            {filtered.length}
          </span>
        </span>
        <button
          onClick={() => setShowAdd(true)}
          className="w-7 h-7 flex items-center justify-center rounded-full cursor-pointer hover:opacity-90 transition-opacity"
          style={{ background: 'linear-gradient(135deg, #3B82F6 0%, #6366F1 100%)', boxShadow: '0 2px 8px rgba(59,130,246,0.30)' }}
          title="Add customer"
        >
          <i className="ri-add-line text-white text-[14px]"></i>
        </button>
      </div>

      <div className="relative mb-3">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <i className="ri-search-line text-[12px] text-[#BDBDBD]"></i>
        </span>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search customers…"
          className="w-full pl-8 pr-3 py-2 rounded-[10px] text-[12px] text-[#1A1A1A] placeholder:text-[#BDBDBD] outline-none"
          style={{ backgroundColor: '#F3F4F6', fontFamily: 'Inter, sans-serif' }}
        />
      </div>

      <div className="flex items-center gap-1.5 mb-4 p-1 rounded-full" style={{ backgroundColor: '#F3F4F6' }}>
        {pills.map((pill) => (
          <button
            key={pill.value}
            onClick={() => setFilter(pill.value)}
            className="flex-1 py-1 rounded-full text-[11px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap"
            style={
              filter === pill.value
                ? { backgroundColor: '#FFFFFF', color: '#1A1A1A', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }
                : { color: '#9CA3AF' }
            }
          >
            {pill.label}
          </button>
        ))}
      </div>

      <div className="w-full h-px bg-[#F0EEEB] mb-3" />

      <div className="flex-1 overflow-y-auto flex flex-col" style={{ scrollbarWidth: 'thin', scrollbarColor: '#E5E7EB transparent' }}>
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="w-10 h-10 flex items-center justify-center rounded-full mb-3" style={{ backgroundColor: '#F3F4F6' }}>
              <i className="ri-user-search-line text-[18px] text-[#BDBDBD]"></i>
            </div>
            <p className="text-[12px] text-[#9CA3AF]">No customers found</p>
          </div>
        )}
        {filtered.map((c, index) => {
          const isActive = c.id === activeId;
          return (
            <div
              key={c.id}
              onClick={() => onSelect(c.id)}
              className={`flex items-center gap-3 px-3 py-2.5 cursor-pointer transition-all duration-150 ${
                index !== filtered.length - 1 ? 'border-b border-[#F2F2F2]' : ''
              } ${isActive ? '' : 'hover:bg-[#FAFAFA]'}`}
              style={
                isActive
                  ? { backgroundColor: 'rgba(59,130,246,0.04)', borderLeft: '3px solid #3B82F6' }
                  : { borderLeft: '3px solid transparent' }
              }
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-[#1D4ED8] text-[12px] font-bold"
                style={{ backgroundColor: c.avatarColor }}
              >
                {c.initials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12.5px] font-semibold text-[#1A1A1A] truncate" style={{ fontFamily: 'Satoshi, sans-serif' }}>
                  {c.name}
                </p>
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: c.status === 'active' ? '#10B981' : '#D1D5DB' }}
                  ></span>
                  <p className="text-[11px] text-[#9CA3AF] truncate">{c.email}</p>
                </div>
              </div>

            </div>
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
              <h3 className="text-[15px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Add Customer</h3>
              <button onClick={() => setShowAdd(false)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#F3F4F6] cursor-pointer">
                <i className="ri-close-line text-[16px] text-[#9CA3AF]"></i>
              </button>
            </div>
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Full Name</label>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none"
                  style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Customer Tag</label>
                <div className="relative">
                  <button
                    onClick={() => setShowTagDropdown((prev) => !prev)}
                    className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none flex items-center justify-between cursor-pointer"
                    style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
                  >
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                      style={{ backgroundColor: selectedTag.bg, color: selectedTag.color }}
                    >
                      {selectedTag.label}
                    </span>
                    <i className={`ri-arrow-down-s-line text-[14px] text-[#9CA3AF] transition-transform ${showTagDropdown ? 'rotate-180' : ''}`}></i>
                  </button>
                  {showTagDropdown && (
                    <div
                      className="absolute left-0 right-0 top-full mt-1 rounded-[12px] p-1.5 z-10"
                      style={{ backgroundColor: '#FFFFFF', boxShadow: '0 8px 32px rgba(0,0,0,0.12)', border: '1px solid rgba(0,0,0,0.06)' }}
                    >
                      {TAGS.map((tag) => (
                        <button
                          key={tag.label}
                          onClick={() => { setSelectedTag(tag); setShowTagDropdown(false); }}
                          className="w-full text-left px-3 py-2 rounded-[8px] text-[12px] font-medium flex items-center gap-2 cursor-pointer hover:bg-[#F3F4F6] transition-colors"
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: tag.color }}
                          ></span>
                          <span style={{ color: tag.color }}>{tag.label}</span>
                          {selectedTag.label === tag.label && (
                            <i className="ri-check-line text-[12px] ml-auto" style={{ color: tag.color }}></i>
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
                  {emails.map((entry, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Label"
                        value={entry.label}
                        onChange={(e) => {
                          const next = [...emails];
                          next[idx].label = e.target.value;
                          setEmails(next);
                        }}
                        className="w-[90px] px-2 py-2 rounded-[10px] text-[12px] text-[#1A1A1A] outline-none"
                        style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
                      />
                      <input
                        type="email"
                        placeholder="Email address"
                        value={entry.email}
                        onChange={(e) => {
                          const next = [...emails];
                          next[idx].email = e.target.value;
                          setEmails(next);
                        }}
                        className="flex-1 px-3 py-2 rounded-[10px] text-[12px] text-[#1A1A1A] outline-none"
                        style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
                      />
                      {emails.length > 1 && (
                        <button
                          onClick={() => setEmails(emails.filter((_, i) => i !== idx))}
                          className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#F3F4F6] cursor-pointer flex-shrink-0"
                        >
                          <i className="ri-close-line text-[14px] text-[#9CA3AF]"></i>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setEmails([...emails, { label: '', email: '' }])}
                  className="mt-2 flex items-center gap-1 text-[11px] font-medium text-[#3B82F6] cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <i className="ri-add-line text-[13px]"></i> Add another email
                </button>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Phone Number</label>
                <input
                  type="text"
                  placeholder="Phone Number"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none"
                  style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Location</label>
                <input
                  type="text"
                  placeholder="Location"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none"
                  style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Status</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setNewStatus('active')}
                    className="flex-1 py-2 rounded-[10px] text-[12px] font-medium cursor-pointer transition-all"
                    style={{
                      backgroundColor: newStatus === 'active' ? 'rgba(16,185,129,0.08)' : '#F7F6F3',
                      color: newStatus === 'active' ? '#059669' : '#9CA3AF',
                      border: newStatus === 'active' ? '1px solid rgba(16,185,129,0.20)' : '1px solid rgba(0,0,0,0.06)',
                    }}
                  >
                    Active
                  </button>
                  <button
                    onClick={() => setNewStatus('inactive')}
                    className="flex-1 py-2 rounded-[10px] text-[12px] font-medium cursor-pointer transition-all"
                    style={{
                      backgroundColor: newStatus === 'inactive' ? 'rgba(239,68,68,0.08)' : '#F7F6F3',
                      color: newStatus === 'inactive' ? '#DC2626' : '#9CA3AF',
                      border: newStatus === 'inactive' ? '1px solid rgba(239,68,68,0.20)' : '1px solid rgba(0,0,0,0.06)',
                    }}
                  >
                    Inactive
                  </button>
                </div>
              </div>
            </div>
            <button
              onClick={handleAdd}
              className="w-full mt-5 py-3 rounded-[12px] text-[13px] font-semibold text-white cursor-pointer hover:opacity-90 transition-opacity"
              style={{ background: 'linear-gradient(135deg, #3B82F6 0%, #6366F1 100%)', boxShadow: '0 4px 16px rgba(59,130,246,0.28)' }}
            >
              Add Customer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}