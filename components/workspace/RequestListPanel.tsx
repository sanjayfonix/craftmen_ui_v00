'use client';

import { useState } from 'react';
import { ALL_REQUESTS, statusStyles } from '@/lib/requestsData';

const filters = [
  { label: 'All', value: 'All' },
  { label: 'Draft', value: 'Draft' },
  { label: 'Ready', value: 'Ready for Review' },
  { label: 'Sent to Cust', value: 'Sent to Customer' },
  { label: 'Approved', value: 'Approved' },
  { label: 'Sent to Mfr', value: 'Sent to Manufacturer' },
  { label: 'Completed', value: 'Completed' },
];

const statusShort: Record<string, string> = {
  'Draft': 'Draft',
  'Generating': 'Generating',
  'Ready for Review': 'Ready',
  'Sent to Customer': 'Sent to Cust',
  'Approved': 'Approved',
  'Sent to Manufacturer': 'Sent to Mfr',
  'Completed': 'Completed',
};

interface RequestListPanelProps {
  activeId: string;
  onSelect: (id: string) => void;
}

export default function RequestListPanel({ activeId, onSelect }: RequestListPanelProps) {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const [hiddenIds, setHiddenIds] = useState<Set<string>>(new Set());

  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = ALL_REQUESTS.filter((r) => {
    if (hiddenIds.has(r.id)) return false;
    const matchFilter = activeFilter === 'All' || r.status === activeFilter;
    const matchSearch =
      r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.type.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  }).sort((a, b) => {
    if (a.status === 'Completed' && b.status !== 'Completed') return 1;
    if (a.status !== 'Completed' && b.status === 'Completed') return -1;
    return 0;
  });

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="relative mb-3">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
          <i className="ri-search-line text-[13px] text-[#BDBDBD]"></i>
        </span>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search requests..."
          className="w-full pl-9 pr-4 py-2 rounded-[10px] bg-[#F3F4F6] text-[12px] text-[#1A1A1A] placeholder:text-[#BDBDBD] outline-none"
          style={{ fontFamily: 'Inter, sans-serif' }}
        />
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-2 mb-1" style={{ scrollbarWidth: 'none' }}>
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setActiveFilter(f.value)}
            className="flex-shrink-0 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap"
            style={
              activeFilter === f.value
                ? { backgroundColor: '#3B82F6', color: '#FFFFFF', boxShadow: '0px 2px 8px rgba(59,130,246,0.30)' }
                : { backgroundColor: '#F3F4F6', color: '#6B7280' }
            }
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="w-full h-px bg-[#F0EEEB] mb-3" />

      <div className="flex flex-col overflow-y-auto flex-1" style={{ scrollbarWidth: 'thin', scrollbarColor: '#E5E7EB transparent' }}>
        {filtered.map((req, index) => {
          const s = statusStyles[req.status];
          const isActive = req.id === activeId;
          const isCompleted = req.status === 'Completed';

          return (
            <div
              key={req.id}
              className={`relative group flex items-start gap-3 p-3 cursor-pointer transition-all duration-150 ${
                index !== filtered.length - 1 ? 'border-b border-[#F2F2F2]' : ''
              } ${isActive ? '' : 'hover:bg-[#FAFAFA]'} ${isCompleted ? 'opacity-50 grayscale-[0.3]' : ''}`}
              style={
                isActive
                  ? { backgroundColor: 'rgba(59,130,246,0.04)', borderLeft: '3px solid #3B82F6' }
                  : { borderLeft: '3px solid transparent' }
              }
            >
              <div onClick={() => onSelect(req.id)} className="flex items-start gap-3 flex-1 min-w-0">
                <div className={`w-12 h-12 rounded-[10px] overflow-hidden flex-shrink-0 ${isCompleted ? 'opacity-60' : ''}`}>
                  <img
                    src={req.listImage}
                    alt={req.type}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span
                      className={`text-[12.5px] font-semibold truncate ${isCompleted ? 'text-[#9CA3AF]' : 'text-[#1A1A1A]'}`}
                      style={{ fontFamily: 'Satoshi, sans-serif' }}
                    >
                      {req.id}
                    </span>
                  </div>
                  <p className={`text-[11px] mb-1.5 ${isCompleted ? 'text-[#C4C4C4]' : 'text-[#9CA3AF]'}`}>{req.type}</p>
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: s.bg, color: s.text }}
                    >
                      {statusShort[req.status]}
                    </span>
                    <span className={`text-[10px] truncate ${isCompleted ? 'text-[#D1D5DB]' : 'text-[#C4C4C4]'}`}>{req.date.split(',')[0]}</span>
                  </div>
                </div>
              </div>

              {/* Cross button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setConfirmDeleteId(req.id);
                }}
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-150 w-5 h-5 flex items-center justify-center rounded-full bg-black/[0.06] hover:bg-black/[0.12] cursor-pointer"
                title="Remove request"
              >
                <i className="ri-close-line text-[11px] text-[#6B7280]" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Confirmation Modal */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl p-6 w-[360px] shadow-xl border border-[#E5E7EB]">
            <div className="flex flex-col items-center text-center mb-5">
              <div className="w-10 h-10 rounded-full bg-[#EFF6FF] flex items-center justify-center mb-3">
                <i className="ri-alert-line text-[18px] text-[#2563EB]" />
              </div>
              <h3 className="text-[15px] font-semibold text-[#111827] mb-1">Remove Request</h3>
              <p className="text-[12px] text-[#6B7280]">Are you sure you want to remove this request from the list?</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmDeleteId(null)}
                className="flex-1 py-2.5 rounded-xl text-[12.5px] font-semibold text-[#6B7280] bg-[#F3F4F6] hover:bg-[#E5E7EB] transition-colors cursor-pointer whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setHiddenIds((prev) => new Set(prev).add(confirmDeleteId));
                  setConfirmDeleteId(null);
                }}
                className="flex-1 py-2.5 rounded-xl text-[12.5px] font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
