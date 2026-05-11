'use client';

import { ManufacturerRequest } from '@/lib/manufacturersData';

interface Props {
  request: ManufacturerRequest;
}

const stepIcon: Record<string, { icon: string; color: string; bg: string }> = {
  'Request Sent':          { icon: 'ri-send-plane-line',       color: '#6B7280', bg: 'rgba(107,114,128,0.10)' },
  'Manufacturer Viewed':   { icon: 'ri-eye-line',              color: '#3B82F6', bg: 'rgba(59,130,246,0.10)'  },
  'Quote Submitted':       { icon: 'ri-price-tag-3-line',      color: '#D97706', bg: 'rgba(245,158,11,0.10)'  },
  'Approved':              { icon: 'ri-checkbox-circle-line',  color: '#16A34A', bg: 'rgba(34,197,94,0.10)'   },
  'Production Started':    { icon: 'ri-hammer-line',           color: '#7C3AED', bg: 'rgba(139,92,246,0.10)'  },
  'Completed':             { icon: 'ri-trophy-line',           color: '#16A34A', bg: 'rgba(34,197,94,0.10)'   },
};

const pendingIcon = { icon: 'ri-time-line', color: '#C4BDB6', bg: 'rgba(196,189,182,0.12)' };

export default function ProductionTimeline({ request }: Props) {
  return (
    <div
      className="rounded-[20px] p-5"
      style={{
        background: 'rgba(255,255,255,0.90)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.04), 0 1px 4px rgba(0,0,0,0.03)',
        border: '1px solid rgba(255,255,255,0.8)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[13.5px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Production Timeline
        </h3>
        <span
          className="px-2 py-0.5 rounded-full text-[10.5px] font-semibold"
          style={{ backgroundColor: 'rgba(107,114,128,0.08)', color: '#6B7280' }}
        >
          {request.id} · {request.type}
        </span>
      </div>

      <div
        className="flex items-center gap-2 px-3 py-2 rounded-xl mb-5"
        style={{ backgroundColor: request.statusNoteBg, border: `1px solid ${request.statusNoteColor}28` }}
      >
        <span
          className="ri-information-line text-[13px] w-4 h-4 flex items-center justify-center flex-shrink-0"
          style={{ color: request.statusNoteColor }}
        />
        <span className="text-[12px] font-medium" style={{ color: request.statusNoteColor }}>
          {request.statusNote}
        </span>
      </div>

      <div className="flex flex-col">
        {request.timeline.map((step, idx) => {
          const style = (step.done || step.active) ? (stepIcon[step.label] ?? pendingIcon) : pendingIcon;
          const isLast = idx === request.timeline.length - 1;

          return (
            <div key={idx} className="flex gap-3.5 relative">
              <div className="flex flex-col items-center flex-shrink-0">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10"
                  style={{
                    backgroundColor: style.bg,
                    boxShadow: step.active ? `0 0 0 3px ${style.bg}` : 'none',
                  }}
                >
                  <i className={`${style.icon} text-[13px]`} style={{ color: style.color }} />
                </div>
                {!isLast && (
                  <div
                    className="w-px flex-1 mt-1 mb-1"
                    style={{ backgroundColor: step.done ? '#E0EAF8' : '#F0EEEB', minHeight: '20px' }}
                  />
                )}
              </div>

              <div className={`flex-1 min-w-0 ${!isLast ? 'pb-4' : ''}`}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p
                      className="text-[12.5px] font-semibold"
                      style={{
                        fontFamily: 'Satoshi, sans-serif',
                        color: step.done || step.active ? '#1A1A1A' : '#B0A99F',
                      }}
                    >
                      {step.label}
                    </p>
                    {step.active && (
                      <span
                        className="inline-block mt-0.5 text-[10.5px] font-semibold px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: 'rgba(59,130,246,0.08)', color: '#3B82F6' }}
                      >
                        Current Stage
                      </span>
                    )}
                  </div>
                  <span
                    className="text-[10.5px] whitespace-nowrap flex-shrink-0 mt-0.5"
                    style={{ color: step.done || step.active ? '#C4C4C4' : '#D8D3CE' }}
                  >
                    {step.date}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        className="mt-4 p-3 rounded-xl"
        style={{ backgroundColor: 'rgba(245,240,235,0.7)', border: '1px solid #EDE8E3' }}
      >
        <div className="flex items-start gap-2.5">
          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(107,114,128,0.08)' }}>
            <i className="ri-chat-quote-line text-[13px]" style={{ color: '#9CA3AF' }} />
          </div>
          <div className="flex-1 min-w-0 pt-1">
            <p className="text-[10.5px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1">Latest Note</p>
            <p className="text-[12px] text-[#4B5563] leading-relaxed">{request.latestNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
