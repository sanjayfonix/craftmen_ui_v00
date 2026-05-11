'use client';

const funnelSteps = [
  { label: 'Requests', value: 136, pct: 100, color: '#1D4ED8', bg: 'rgba(29,78,216,0.10)' },
  { label: 'Rendered', value: 124, pct: 91, color: '#2563EB', bg: 'rgba(37,99,235,0.10)' },
  { label: 'Sent', value: 118, pct: 87, color: '#3B82F6', bg: 'rgba(59,130,246,0.10)' },
  { label: 'Approved', value: 87, pct: 64, color: '#60A5FA', bg: 'rgba(96,165,250,0.10)' },
  { label: 'Manufactured', value: 52, pct: 38, color: '#93C5FD', bg: 'rgba(147,197,253,0.10)' },
];

const insightCards = [
  { icon: 'ri-time-line', label: 'Avg Time to Approval', value: '3.2 days' },
  { icon: 'ri-refresh-line', label: 'Avg Refinements / Design', value: '1.8' },
  { icon: 'ri-percent-line', label: 'Conversion Rate', value: '38.2%' },
];

export default function AnalyticsFunnel() {
  return (
    <div className="grid grid-cols-3 gap-5 mb-6">
      <div className="col-span-2 rounded-2xl p-6 border border-white/60"
        style={{ background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(16px)', boxShadow: '0 2px 16px rgba(99,102,241,0.07)' }}>
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 flex items-center justify-center rounded-xl bg-[#EFF6FF]">
            <span className="ri-filter-3-line text-[16px] text-[#2563EB]"></span>
          </div>
          <div>
            <div className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Conversion Funnel</div>
            <div className="text-[11px] text-[#9CA3AF]">Request → Manufacture pipeline</div>
          </div>
        </div>
        <div className="flex flex-col gap-2.5">
          {funnelSteps.map((step, i) => (
            <div key={step.label} className="flex items-center gap-3">
              <div className="w-[110px] text-[12px] font-medium text-[#374151] shrink-0">{step.label}</div>
              <div className="flex-1 h-8 rounded-lg overflow-hidden" style={{ background: 'rgba(0,0,0,0.04)' }}>
                <div
                  className="h-full rounded-lg flex items-center px-3 transition-all duration-500"
                  style={{ width: `${step.pct}%`, background: step.bg, borderLeft: `3px solid ${step.color}` }}
                >
                  <span className="text-[11px] font-semibold" style={{ color: step.color }}>{step.value}</span>
                </div>
              </div>
              <div className="w-10 text-right text-[11px] font-medium text-[#9CA3AF] shrink-0">{step.pct}%</div>
              {i < funnelSteps.length - 1 && (
                <div className="absolute" style={{ display: 'none' }}></div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {insightCards.map((card) => (
          <div key={card.label} className="rounded-2xl p-5 border border-white/60 flex items-center gap-4"
            style={{ background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(16px)', boxShadow: '0 2px 16px rgba(37,99,235,0.07)' }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-[#EFF6FF]">
              <span className={`${card.icon} text-[18px] text-[#2563EB]`}></span>
            </div>
            <div>
              <div className="text-[20px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>{card.value}</div>
              <div className="text-[11.5px] text-[#6B7280] leading-tight mt-0.5">{card.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
