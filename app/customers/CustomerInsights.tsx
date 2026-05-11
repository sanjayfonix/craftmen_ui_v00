'use client';

import { Customer } from '@/lib/customersData';

export default function CustomerInsights({ customer }: { customer: Customer }) {
  const metrics = [
    {
      label: 'Total Requests',
      value: customer.totalRequests,
      icon: 'ri-file-list-3-line',
      iconColor: '#3B82F6',
      iconBg: 'rgba(59,130,246,0.10)',
    },
    {
      label: 'Active Projects',
      value: customer.activeProjects,
      icon: 'ri-sparkling-line',
      iconColor: '#8B5CF6',
      iconBg: 'rgba(139,92,246,0.10)',
    },
    {
      label: 'Total Spent',
      value: customer.totalSpent,
      icon: 'ri-money-dollar-circle-line',
      iconColor: '#D97706',
      iconBg: 'rgba(245,158,11,0.10)',
      isText: true,
    },
    {
      label: 'Last Interaction',
      value: customer.lastInteraction,
      icon: 'ri-time-line',
      iconColor: '#10B981',
      iconBg: 'rgba(16,185,129,0.10)',
      isDate: true,
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-4 mb-5">
      {metrics.map((m) => (
        <div
          key={m.label}
          className="rounded-[18px] p-4 flex items-center gap-3.5"
          style={{
            background: 'rgba(255,255,255,0.90)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.04), 0 1px 4px rgba(0,0,0,0.03)',
            border: '1px solid rgba(255,255,255,0.8)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <div
            className="w-10 h-10 rounded-[12px] flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: m.iconBg }}
          >
            <i className={`${m.icon} text-[18px]`} style={{ color: m.iconColor }}></i>
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#9CA3AF] mb-0.5 uppercase tracking-wide">{m.label}</p>
            <p
              className={`font-semibold text-[#1A1A1A] truncate ${
                (m as any).isDate || (m as any).isText ? 'text-[14px]' : 'text-[22px]'
              }`}
              style={{ fontFamily: 'Satoshi, sans-serif', letterSpacing: '-0.3px' }}
            >
              {m.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
