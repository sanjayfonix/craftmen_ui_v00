'use client';

import { ActivityItem } from '@/lib/customersData';

interface Props {
  activity: ActivityItem[];
  projectId: string;
}

export default function ActivityTimeline({ activity, projectId }: Props) {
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
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[13.5px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Activity Timeline
        </h3>
        <span
          className="px-2 py-0.5 rounded-full text-[10.5px] font-semibold"
          style={{ backgroundColor: 'rgba(107,114,128,0.08)', color: '#6B7280' }}
        >
          {projectId}
        </span>
      </div>

      <div className="flex flex-col">
        {activity.map((item, idx) => (
          <div key={idx} className="flex gap-3.5 relative">
            <div className="flex flex-col items-center flex-shrink-0">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10"
                style={{ backgroundColor: item.iconBg }}
              >
                <i className={`${item.icon} text-[13px]`} style={{ color: item.iconColor }}></i>
              </div>
              {idx < activity.length - 1 && (
                <div className="w-px flex-1 mt-1 mb-1" style={{ backgroundColor: '#F0EEEB', minHeight: '20px' }}></div>
              )}
            </div>

            <div className={`flex-1 min-w-0 ${idx < activity.length - 1 ? 'pb-4' : ''}`}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[12.5px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
                    {item.action}
                  </p>
                  <p className="text-[11.5px] text-[#9CA3AF] mt-0.5 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
                <span className="text-[10.5px] text-[#C4C4C4] whitespace-nowrap flex-shrink-0 mt-0.5">
                  {item.time}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
