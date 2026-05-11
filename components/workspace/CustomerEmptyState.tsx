'use client';

export default function CustomerEmptyState({ onGoToDesign }: { onGoToDesign: () => void }) {
  return (
    <div className="w-full flex flex-col items-center py-12 px-8 gap-6">
      <div
        className="flex flex-col items-center text-center max-w-[420px] w-full rounded-[28px] px-10 py-12"
        style={{
          background: 'rgba(255,255,255,0.9)',
          boxShadow: '0 8px 48px rgba(59,130,246,0.07), 0 2px 12px rgba(0,0,0,0.04)',
          border: '1px solid rgba(59,130,246,0.10)',
        }}
      >
        <div
          className="w-[68px] h-[68px] flex items-center justify-center rounded-[20px] mb-6"
          style={{
            background: 'linear-gradient(135deg, rgba(59,130,246,0.10) 0%, rgba(99,102,241,0.08) 100%)',
            border: '1px solid rgba(59,130,246,0.14)',
          }}
        >
          <i className="ri-group-line text-[28px]" style={{ color: '#3B82F6' }}></i>
        </div>

        <h3
          className="text-[18px] font-semibold text-[#1A1A1A] mb-3 leading-snug"
          style={{ fontFamily: 'Satoshi, sans-serif', letterSpacing: '-0.2px' }}
        >
          No designs shared with customer yet
        </h3>

        <p
          className="text-[13.5px] text-[#9CA3AF] leading-relaxed mb-8"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Once you finalize a design, you can share it with your customer for approval.
        </p>

        <div className="flex flex-col items-center gap-3 w-full">
          <button
            onClick={onGoToDesign}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-[14px] text-[13.5px] font-semibold text-white transition-all duration-200 cursor-pointer whitespace-nowrap hover:opacity-90 active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg, #3B82F6 0%, #4F46E5 100%)',
              boxShadow: '0 4px 18px rgba(59,130,246,0.28)',
            }}
          >
            <i className="ri-share-forward-line text-[15px]"></i>
            Share from Design Tab
          </button>

          <div className="flex items-center gap-2 mt-1">
            <div className="h-px w-6 bg-[#E5E7EB]"></div>
            <div className="flex items-center gap-1.5 text-[11.5px] text-[#C4B8A8]" style={{ fontFamily: 'Inter, sans-serif' }}>
              <i className="ri-arrow-left-up-line text-[12px] text-[#3B82F6] opacity-60"></i>
              Go to the
              <button
                onClick={onGoToDesign}
                className="text-[#3B82F6] font-medium hover:underline cursor-pointer"
              >
                Design tab
              </button>
              to get started
            </div>
            <div className="h-px w-6 bg-[#E5E7EB]"></div>
          </div>
        </div>
      </div>

      <div
        className="flex items-center gap-2 px-4 py-2 rounded-full"
        style={{
          background: 'rgba(245,240,235,0.8)',
          border: '1px solid rgba(0,0,0,0.05)',
        }}
      >
        <i className="ri-information-line text-[12px] text-[#C4B8A8]"></i>
        <span className="text-[11px] text-[#C4B8A8]" style={{ fontFamily: 'Inter, sans-serif' }}>
          Shared designs will appear here for customer review &amp; approval
        </span>
      </div>
    </div>
  );
}
