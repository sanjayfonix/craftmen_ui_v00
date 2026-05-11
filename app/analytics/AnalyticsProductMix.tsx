'use client';

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const categories = [
  { name: 'Rings', value: 34, color: '#1D4ED8' },
  { name: 'Necklaces', value: 22, color: '#2563EB' },
  { name: 'Earrings', value: 18, color: '#3B82F6' },
  { name: 'Bracelets', value: 12, color: '#60A5FA' },
  { name: 'Pendants', value: 8, color: '#93C5FD' },
  { name: 'Other', value: 6, color: '#BFDBFE' },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl px-3 py-2 border border-white/60 text-[12px]"
        style={{ background: 'rgba(255,255,255,0.95)', boxShadow: '0 4px 20px rgba(37,99,235,0.12)' }}>
        <div className="font-semibold text-[#1A1A2E]">{payload[0].name}</div>
        <div style={{ color: payload[0].payload.color }} className="font-medium">{payload[0].value}%</div>
      </div>
    );
  }
  return null;
};

export default function AnalyticsProductMix() {
  return (
    <div className="rounded-2xl p-6 border border-white/60 mb-6"
      style={{ background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(16px)', boxShadow: '0 2px 16px rgba(37,99,235,0.07)' }}>
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 flex items-center justify-center rounded-xl bg-[#EFF6FF]">
          <span className="ri-donut-chart-line text-[16px] text-[#2563EB]"></span>
        </div>
        <div>
          <div className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Product Mix</div>
          <div className="text-[11px] text-[#9CA3AF]">Jewellery category breakdown</div>
        </div>
      </div>
      <div className="flex items-center gap-8">
        <div className="w-[200px] h-[200px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={categories} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value" strokeWidth={0}>
                {categories.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-3">
          {categories.map((cat) => (
            <div key={cat.name} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(0,0,0,0.025)' }}>
              <div className="w-3 h-3 rounded-full shrink-0" style={{ background: cat.color }}></div>
              <div className="flex-1 min-w-0">
                <div className="text-[12.5px] font-medium text-[#374151] truncate">{cat.name}</div>
                <div className="text-[11px] text-[#9CA3AF]">{cat.value}%</div>
              </div>
              <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.06)' }}>
                <div className="h-full rounded-full" style={{ width: `${cat.value}%`, background: cat.color }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
