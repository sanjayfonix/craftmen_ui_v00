// ... existing code ...
'use client';

import { useState } from 'react';
import { RequestData, statusStyles, ALL_REQUESTS } from '@/lib/requestsData';
import MarkCompleteModal from './MarkCompleteModal';

interface RequestContextBarProps {
  request: RequestData;
  onStatusChange?: () => void;
}

export default function RequestContextBar({ request, onStatusChange }: RequestContextBarProps) {
  const s = statusStyles[request.status];
  const [showMarkComplete, setShowMarkComplete] = useState(false);

  const canMarkComplete = request.status !== 'Completed' && request.status !== 'Draft' && request.status !== 'Generating';

  const handleConfirmComplete = () => {
    const target = request;
    if (target) {
      target.status = 'Completed';
      const idx = ALL_REQUESTS.findIndex((r) => r.id === target.id);
      if (idx !== -1) {
        const [item] = ALL_REQUESTS.splice(idx, 1);
        ALL_REQUESTS.push(item);
      }
    }
    onStatusChange?.();
  };

  return (
    <>
      {showMarkComplete && (
        <MarkCompleteModal
          onClose={() => setShowMarkComplete(false)}
          onConfirm={handleConfirmComplete}
        />
      )}

      <div className="flex items-center justify-between mb-5 pb-5 border-b border-[#F0EEEB]">
        <div className="flex items-center gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <span
                className="text-[22px] font-semibold text-[#1A1A1A]"
                style={{ fontFamily: 'Satoshi, sans-serif' }}
              >
                {request.id}
              </span>
              <span
                className="px-2.5 py-1 rounded-full text-[11.5px] font-semibold"
                style={{ backgroundColor: s.bg, color: s.text }}
              >
                {request.status}
              </span>
            </div>
            <div className="flex items-center gap-3 text-[12.5px] text-[#9CA3AF]">
              <span className="flex items-center gap-1">
                <i className="ri-vip-diamond-line text-[13px]"></i>
                {request.type}
              </span>
              <span className="w-1 h-1 rounded-full bg-[#D1D5DB]"></span>
              <span className="flex items-center gap-1">
                <i className="ri-calendar-line text-[13px]"></i>
                {request.date}
              </span>
            </div>
          </div>
        </div>

        {canMarkComplete && (
          <button
            onClick={() => setShowMarkComplete(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-[13px] font-semibold text-white transition-all duration-150 cursor-pointer whitespace-nowrap hover:opacity-90 active:scale-[0.98]"
            style={{
              backgroundColor: '#16A34A',
              boxShadow: '0px 4px 14px rgba(34,197,94,0.28)',
            }}
          >
            <span className="w-3.5 h-3.5 flex items-center justify-center">
              <i className="ri-checkbox-circle-line text-[13px]"></i>
            </span>
            Mark as Complete
          </button>
        )}
      </div>
    </>
  );
}