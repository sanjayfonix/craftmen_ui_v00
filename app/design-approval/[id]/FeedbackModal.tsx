'use client';

import { useState } from 'react';

export default function FeedbackModal({
  open,
  onSubmit,
  onCancel,
}: {
  open: boolean;
  onSubmit: (message: string) => void;
  onCancel: () => void;
}) {
  const [message, setMessage] = useState('');

  if (!open) return null;

  const handleSubmit = () => {
    if (!message.trim()) return;
    onSubmit(message.trim());
    setMessage('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onCancel}></div>
      <div className="relative w-full sm:max-w-[420px] bg-white rounded-t-[28px] sm:rounded-[28px] p-7 sm:mb-0 shadow-2xl border border-[#F0EDE8]">
        <div className="mx-auto w-12 h-12 rounded-2xl bg-[#FEF3C7] flex items-center justify-center mb-5 shadow-sm">
          <span className="w-6 h-6 flex items-center justify-center ri-edit-line text-[#F59E0B] text-[22px]"></span>
        </div>
        <h3 className="text-center text-[18px] font-semibold text-[#1C1917] mb-1 tracking-tight">
          Request Changes
        </h3>
        <p className="text-center text-[14px] text-[#A8A29E] mb-6">
          Tell us what you would like different
        </p>
        <textarea
          value={message}
          onChange={(e) => {
            if (e.target.value.length <= 500) setMessage(e.target.value);
          }}
          placeholder="e.g. Make the centre stone larger, change to a round shape..."
          className="w-full h-[140px] p-4 rounded-2xl border border-[#E7E5E4] bg-[#FAFAF9] text-[14px] text-[#1C1917] placeholder:text-[#D6D3D1] resize-none focus:outline-none focus:ring-2 focus:ring-[#D4A853]/20 focus:border-[#D4A853] mb-6 transition-all"
        />
        <div className="flex flex-col gap-3">
          <button
            onClick={handleSubmit}
            disabled={!message.trim()}
            className="w-full py-4 rounded-2xl bg-[#1C1917] text-white text-[15px] font-semibold hover:bg-[#292524] active:scale-[0.98] transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shadow-[0_4px_16px_rgba(28,25,23,0.15)]"
          >
            Send Feedback
          </button>
          <button
            onClick={onCancel}
            className="w-full py-4 rounded-2xl border border-[#E7E5E4] text-[#57534E] text-[15px] font-medium hover:bg-[#FAFAF9] hover:border-[#D6D3D1] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap bg-white"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
