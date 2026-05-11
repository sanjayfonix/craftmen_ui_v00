// ... existing code ...
interface MarkCompleteModalProps {
  onClose: () => void;
  onConfirm: () => void;
}

export default function MarkCompleteModal({ onClose, onConfirm }: MarkCompleteModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative w-full max-w-[420px] mx-4 rounded-[24px] p-6"
        style={{
          backgroundColor: '#FFFFFF',
          boxShadow: '0px 24px 64px rgba(0,0,0,0.14), 0px 4px 16px rgba(0,0,0,0.06)',
          border: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <div className="flex flex-col items-center text-center mb-6">
          <div
            className="w-14 h-14 flex items-center justify-center rounded-full mb-4"
            style={{ backgroundColor: 'rgba(34,197,94,0.10)' }}
          >
            <i className="ri-checkbox-circle-line text-[28px] text-[#16A34A]"></i>
          </div>
          <h3
            className="text-[16px] font-semibold text-[#1A1A1A] mb-2"
            style={{ fontFamily: 'Satoshi, sans-serif' }}
          >
            Mark as Completed?
          </h3>
          <p className="text-[13px] text-[#9CA3AF] leading-relaxed max-w-[300px]">
            This will mark the request as completed. This action cannot be undone.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-[12px] text-[13px] font-medium text-[#6B7280] transition-colors cursor-pointer whitespace-nowrap hover:bg-[#F3F4F6]"
            style={{ border: '1px solid rgba(0,0,0,0.08)' }}
          >
            Cancel
          </button>
          <button
            onClick={() => { onConfirm(); onClose(); }}
            className="flex-1 py-2.5 rounded-[12px] text-[13px] font-semibold text-white transition-all duration-150 cursor-pointer whitespace-nowrap hover:opacity-90"
            style={{ backgroundColor: '#16A34A' }}
          >
            Yes, Mark Complete
          </button>
        </div>
      </div>
    </div>
  );
}