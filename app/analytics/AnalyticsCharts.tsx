'use client';

import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Area, AreaChart,
} from 'recharts';

const designsData = [
  { month: 'Nov', value: 8 },
  { month: 'Dec', value: 14 },
  { month: 'Jan', value: 11 },
  { month: 'Feb', value: 19 },
  { month: 'Mar', value: 24 },
  { month: 'Apr', value: 31 },
];

const ordersData = [
  { month: 'Nov', value: 4 },
  { month: 'Dec', value: 7 },
  { month: 'Jan', value: 5 },
  { month: 'Feb', value: 9 },
  { month: 'Mar', value: 13 },
  { month: 'Apr', value: 14 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl px-3 py-2 border border-white/60 text-[12px]"
        style={{ background: 'rgba(255,255,255,0.95)', boxShadow: '0 4px 20px rgba(99,102,241,0.12)' }}>
        <div className="font-semibold text-[#1A1A2E]">{label}</div>
        <div className="text-[#6366F1] font-medium">{payload[0].value}</div>
      </div>
    );
  }
  return null;
};

export default function AnalyticsCharts() {
  return (
    <div className="grid grid-cols-2 gap-5 mb-6">
      <div className="rounded-2xl p-6 border border-white/60"
        style={{ background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(16px)', boxShadow: '0 2px 16px rgba(99,102,241,0.07)' }}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Designs Created Over Time</div>
            <div className="text-[12px] text-[#9CA3AF] mt-0.5">Monthly design volume</div>
          </div>
          <div className="w-8 h-8 flex items-center justify-center rounded-xl" style={{ background: 'rgba(99,102,241,0.10)' }}>
            <span className="ri-line-chart-line text-[16px]" style={{ color: '#6366F1' }}></span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={designsData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="designGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.18} />
                <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.08)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="value" stroke="#6366F1" strokeWidth={2.5} fill="url(#designGrad)" dot={{ fill: '#6366F1', r: 3, strokeWidth: 0 }} activeDot={{ r: 5, fill: '#6366F1' }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="rounded-2xl p-6 border border-white/60"
        style={{ background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(16px)', boxShadow: '0 2px 16px rgba(99,102,241,0.07)' }}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Completed Orders Over Time</div>
            <div className="text-[12px] text-[#9CA3AF] mt-0.5">Monthly completion rate</div>
          </div>
          <div className="w-8 h-8 flex items-center justify-center rounded-xl" style={{ background: 'rgba(59,130,246,0.10)' }}>
            <span className="ri-bar-chart-2-line text-[16px]" style={{ color: '#3B82F6' }}></span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={ordersData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#6366F1" stopOpacity={0.7} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.08)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" fill="url(#barGrad)" radius={[6, 6, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
