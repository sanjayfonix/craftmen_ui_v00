'use client';

export default function ConfirmModal({
  open,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onCancel}></div>
      <div className="relative w-full sm:max-w-[380px] bg-white rounded-t-[28px] sm:rounded-[28px] p-7 sm:mb-0 shadow-2xl border border-[#F0EDE8]">
        <div className="mx-auto w-12 h-12 rounded-2xl bg-[#ECFDF5] flex items-center justify-center mb-5 shadow-sm">
          <span className="w-6 h-6 flex items-center justify-center ri-check-line text-[#10B981] text-[22px]"></span>
        </div>
        <h3 className="text-center text-[18px] font-semibold text-[#1C1917] mb-2 tracking-tight">
          Approve this design?
        </h3>
        <p className="text-center text-[14px] text-[#A8A29E] mb-8 leading-relaxed px-2">
          Once approved, your designer will begin crafting your piece.
        </p>
        <div className="flex flex-col gap-3">
          <button
            onClick={onConfirm}
            className="w-full py-4 rounded-2xl bg-[#10B981] text-white text-[15px] font-semibold hover:bg-[#059669] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shadow-[0_4px_16px_rgba(16,185,129,0.2)]"
          >
            Yes, Approve Design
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
