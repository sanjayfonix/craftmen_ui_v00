'use client';

import { useState } from 'react';

const manufacturerHistory = [
  { id: 'JCJ-134', type: 'Earring', date: 'Apr 27, 2026', status: 'Sent to Customer', manufacturer: 'GemCraft Paris' },
  { id: 'JCJ-132', type: 'Necklace', date: 'Apr 25, 2026', status: 'Sent to Manufacturer', manufacturer: 'PearlHouse Tokyo' },
  { id: 'JCJ-131', type: 'Ring', date: 'Apr 24, 2026', status: 'Sent to Manufacturer', manufacturer: 'RubyMasters Florence' },
  { id: 'JCJ-127', type: 'Choker', date: 'Apr 20, 2026', status: 'Sent to Manufacturer', manufacturer: 'VelvetGold NYC' },
  { id: 'JCJ-126', type: 'Stud', date: 'Apr 19, 2026', status: 'Sent to Customer', manufacturer: 'PlatinumSet Co.' },
];

const customerHistory = [
  { id: 'JCJ-136', type: 'Pendant', date: 'Apr 29, 2026', status: 'Draft', customer: 'Elena Whitmore' },
  { id: 'JCJ-135', type: 'Ring', date: 'Apr 28, 2026', status: 'Ready for Review', customer: 'Marcus Hale' },
  { id: 'JCJ-133', type: 'Bracelet', date: 'Apr 26, 2026', status: 'Approved', customer: 'Isabelle Chen' },
  { id: 'JCJ-130', type: 'Brooch', date: 'Apr 23, 2026', status: 'Ready for Review', customer: 'Charlotte Dubois' },
  { id: 'JCJ-125', type: 'Bangle', date: 'Apr 18, 2026', status: 'Ready for Review', customer: 'Olivia Brennan' },
];

const statusStyles: Record<string, { bg: string; text: string }> = {
  'Draft': { bg: 'rgba(107,114,128,0.10)', text: '#6B7280' },
  'Generating': { bg: 'rgba(107,114,128,0.10)', text: '#6B7280' },
  'Ready for Review': { bg: 'rgba(59,130,246,0.12)', text: '#3B82F6' },
  'Sent to Customer': { bg: 'rgba(245,158,11,0.12)', text: '#D97706' },
  'Approved': { bg: 'rgba(34,197,94,0.12)', text: '#16A34A' },
  'Sent to Manufacturer': { bg: 'rgba(139,92,246,0.12)', text: '#7C3AED' },
  'Completed': { bg: 'rgba(16,185,129,0.12)', text: '#059669' },
};

export default function AnalyticsHistoryReport() {
  const [tab, setTab] = useState<'manufacturer' | 'customer'>('manufacturer');
  const rows = tab === 'manufacturer' ? manufacturerHistory : customerHistory;

  return (
    <div className="rounded-2xl p-6 border border-white/60"
      style={{ background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(16px)', boxShadow: '0 2px 16px rgba(99,102,241,0.07)' }}>
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 flex items-center justify-center rounded-xl" style={{ background: 'rgba(99,102,241,0.10)' }}>
            <span className="ri-file-list-3-line text-[16px]" style={{ color: '#6366F1' }}></span>
          </div>
          <div>
            <div className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Detailed History Report</div>
            <div className="text-[11px] text-[#9CA3AF]">Recent activity log</div>
          </div>
        </div>
        <div className="flex items-center gap-1 p-1 rounded-full" style={{ background: 'rgba(0,0,0,0.05)' }}>
          <button
            onClick={() => setTab('manufacturer')}
            className="px-4 py-1.5 rounded-full text-[12px] font-medium transition-all duration-200 cursor-pointer whitespace-nowrap"
            style={tab === 'manufacturer' ? { background: '#fff', color: '#6366F1', boxShadow: '0 1px 6px rgba(99,102,241,0.15)' } : { color: '#6B7280' }}
          >
            Manufacturer
          </button>
          <button
            onClick={() => setTab('customer')}
            className="px-4 py-1.5 rounded-full text-[12px] font-medium transition-all duration-200 cursor-pointer whitespace-nowrap"
            style={tab === 'customer' ? { background: '#fff', color: '#6366F1', boxShadow: '0 1px 6px rgba(99,102,241,0.15)' } : { color: '#6B7280' }}
          >
            Customer
          </button>
        </div>
      </div>

      <div className="rounded-xl overflow-hidden border border-[#F3F4F6]">
        <table className="w-full">
          <thead>
            <tr style={{ background: 'rgba(99,102,241,0.04)' }}>
              <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider">Request ID</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider">Type</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider">{tab === 'manufacturer' ? 'Manufacturer' : 'Customer'}</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider">Date</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const style = statusStyles[row.status] || { bg: 'rgba(107,114,128,0.10)', text: '#6B7280' };
              return (
                <tr key={row.id} className="border-t border-[#F3F4F6] hover:bg-[#FAFAFA] transition-colors">
                  <td className="px-4 py-3.5 text-[12.5px] font-semibold text-[#6366F1]">{row.id}</td>
                  <td className="px-4 py-3.5 text-[12.5px] text-[#374151]">{row.type}</td>
                  <td className="px-4 py-3.5 text-[12.5px] text-[#374151]">
                    {tab === 'manufacturer' ? (row as any).manufacturer : (row as any).customer}
                  </td>
                  <td className="px-4 py-3.5 text-[12px] text-[#9CA3AF]">{row.date}</td>
                  <td className="px-4 py-3.5">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap" style={{ background: style.bg, color: style.text }}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
