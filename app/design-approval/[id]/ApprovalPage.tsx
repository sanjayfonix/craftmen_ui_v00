'use client';

import { useState } from 'react';
import ConfirmModal from './ConfirmModal';
import FeedbackModal from './FeedbackModal';

const views = [
  {
    label: 'Front View',
    src: 'https://readdy.ai/api/search-image?query=Elegant%20custom%20gold%20diamond%20ring%20jewelry%20front%20view%20render%20on%20clean%20soft%20white%20gradient%20background%2C%20photorealistic%203D%20product%20photography%2C%20studio%20lighting%2C%20luxury%20minimal%20aesthetic%2C%20high%20detail%2C%20no%20text&width=600&height=600&seq=ring-front&orientation=squarish',
  },
  {
    label: 'Side View',
    src: 'https://readdy.ai/api/search-image?query=Elegant%20custom%20gold%20diamond%20ring%20jewelry%20side%20profile%20angle%20render%20on%20clean%20soft%20white%20gradient%20background%2C%20photorealistic%203D%20product%20photography%2C%20studio%20lighting%2C%20luxury%20minimal%20aesthetic&width=600&height=600&seq=ring-side&orientation=squarish',
  },
  {
    label: 'Worn View',
    src: 'https://readdy.ai/api/search-image?query=Elegant%20custom%20gold%20diamond%20ring%20worn%20on%20elegant%20feminine%20hand%20finger%20soft%20neutral%20skin%20tone%20background%2C%20photorealistic%20jewelry%20photography%2C%20studio%20lighting%2C%20luxury%20minimal%20aesthetic%2C%20close%20up&width=600&height=600&seq=ring-worn&orientation=squarish',
  },
];

export default function ApprovalPage({ designId }: { designId: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [status, setStatus] = useState<'none' | 'approved' | 'changes'>('none');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [zoomed, setZoomed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState<boolean[]>([false, false, false]);

  const handleApprove = () => setConfirmOpen(true);

  const confirmApprove = () => {
    setConfirmOpen(false);
    setStatus('approved');
    setSuccessMsg('Design approved successfully');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 4000);
  };

  const handleRequestChanges = () => setFeedbackOpen(true);

  const submitFeedback = (msg: string) => {
    setFeedbackOpen(false);
    setStatus('changes');
    setSuccessMsg('Your feedback has been sent');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 4000);
  };

  return (
    <div className="min-h-screen bg-[#FDFCFA] relative">
      {/* Status Banner */}
      {status !== 'none' && (
        <div
          className={`sticky top-0 z-40 px-4 py-3.5 text-center text-[13px] font-medium backdrop-blur-md ${
            status === 'approved'
              ? 'bg-[#10B981]/10 text-[#047857] border-b border-[#10B981]/20'
              : 'bg-[#F59E0B]/10 text-[#B45309] border-b border-[#F59E0B]/20'
          }`}
        >
          <span className="w-4 h-4 inline-flex items-center justify-center mr-1.5 ri-check-line text-[14px]"></span>
          {status === 'approved' ? 'This design has been approved' : 'Changes requested'}
        </div>
      )}

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#1A1A1A] text-white text-[13px] font-medium px-6 py-3 rounded-full shadow-2xl flex items-center gap-2.5 animate-in fade-in slide-in-from-top-3">
          <span className="w-5 h-5 flex items-center justify-center rounded-full bg-[#10B981] ri-check-line text-white text-[12px]"></span>
          {successMsg}
        </div>
      )}

      <div className="max-w-[520px] mx-auto px-6 pt-8 pb-36">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#F0EDE8] mb-5">
            <img
              src="https://storage.readdy-site.link/project_files/bc9b0eef-dbe6-42ae-a0bd-d5f621e08eb4/fcb31f6b-7324-439b-ab6a-7a58f0d8d230_Image-1-4.png?v=f7a433d0a65a71f63f1a05b595d44eca"
              alt="Craftsman AI"
              className="w-8 h-8 object-contain"
            />
          </div>
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFF8F0] text-[#D4A853] text-[11px] font-semibold tracking-widest uppercase mb-3 border border-[#F5E6D0]">
            Custom Jewellery Design Preview
          </span>
          <h1 className="text-[26px] font-semibold text-[#1C1917] leading-tight mb-2 tracking-tight" style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Review Your Design
          </h1>
          <p className="text-[14px] text-[#A8A29E]">
            Please review your design and share your feedback
          </p>
        </div>

        {/* Hero Image */}
        <div className="mb-8">
          <div
            className="relative w-full aspect-square rounded-[28px] overflow-hidden bg-[#F5F0EB] cursor-pointer shadow-[0_8px_40px_rgba(0,0,0,0.08)] border border-[#F0EDE8] transition-transform duration-300 active:scale-[0.98]"
            onClick={() => setZoomed(true)}
          >
            {!imgLoaded[activeIndex] && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-[#E7E5E4] border-t-[#D4A853] rounded-full animate-spin" />
              </div>
            )}
            <img
              src={views[activeIndex].src}
              alt={views[activeIndex].label}
              className={`w-full h-full object-cover object-top transition-opacity duration-500 ${imgLoaded[activeIndex] ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setImgLoaded(prev => {
                const next = [...prev];
                next[activeIndex] = true;
                return next;
              })}
            />
            <div className="absolute bottom-4 left-4 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[12px] font-medium text-[#57534E] shadow-lg border border-white/50">
              {views[activeIndex].label}
            </div>
            <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center shadow-lg border border-white/50 transition-transform hover:scale-110">
              <span className="w-5 h-5 flex items-center justify-center ri-zoom-in-line text-[#78716C] text-[18px]"></span>
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 mt-5 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-hide">
            {views.map((v, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`relative shrink-0 w-[76px] h-[76px] rounded-[16px] overflow-hidden cursor-pointer transition-all duration-200 ${
                  i === activeIndex
                    ? 'ring-[2.5px] ring-[#D4A853] ring-offset-[3px] shadow-md scale-105'
                    : 'ring-1 ring-[#E7E5E4] opacity-60 hover:opacity-100 hover:shadow-sm'
                }`}
              >
                <img src={v.src} alt={v.label} className="w-full h-full object-cover object-top" />
              </button>
            ))}
          </div>
        </div>

        {/* Design Details */}
        <div className="bg-white rounded-[24px] border border-[#F0EDE8] p-6 mb-5 shadow-[0_2px_16px_rgba(0,0,0,0.03)]">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-[#FFF8F0] flex items-center justify-center">
              <span className="w-4 h-4 flex items-center justify-center ri-vip-diamond-line text-[#D4A853] text-[14px]"></span>
            </div>
            <h2 className="text-[15px] font-semibold text-[#1C1917]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Design Details
            </h2>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <span className="text-[13px] text-[#A8A29E]">Jewellery Type</span>
              <span className="text-[13px] font-semibold text-[#1C1917]">Solitaire Ring</span>
            </div>
            <div className="w-full h-px bg-[#F5F0EB]"></div>
            <div className="flex items-center justify-between py-2">
              <span className="text-[13px] text-[#A8A29E]">Metal</span>
              <span className="text-[13px] font-semibold text-[#1C1917]">18K Yellow Gold</span>
            </div>
          </div>
        </div>

        {/* Message from Designer */}
        <div className="bg-white rounded-[24px] border border-[#F0EDE8] p-6 mb-5 shadow-[0_2px_16px_rgba(0,0,0,0.03)]">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg bg-[#EFF6FF] flex items-center justify-center">
              <span className="w-4 h-4 flex items-center justify-center ri-message-3-line text-[#3B82F6] text-[14px]"></span>
            </div>
            <h2 className="text-[15px] font-semibold text-[#1C1917]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Message from Designer
            </h2>
          </div>
          <p className="text-[14px] text-[#78716C] leading-[1.7] italic pl-1 border-l-2 border-[#F5E6D0] pl-4">
            Hi Sarah, here is the custom solitaire design we discussed. The band features a subtle taper to draw the eye toward the centre stone. Let me know if you would like any adjustments to the stone size or band width.
          </p>
        </div>
      </div>

      {/* Zoom Modal */}
      {zoomed && (
        <div
          className="fixed inset-0 z-50 bg-[#0C0A09]/95 backdrop-blur-sm flex items-center justify-center p-6 animate-in fade-in duration-200"
          onClick={() => setZoomed(false)}
        >
          <div className="relative max-w-lg w-full">
            <img
              src={views[activeIndex].src}
              alt={views[activeIndex].label}
              className="w-full rounded-[24px] object-contain shadow-2xl"
            />
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-[12px] font-medium border border-white/20">
              {views[activeIndex].label}
            </div>
          </div>
          <button
            onClick={() => setZoomed(false)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center cursor-pointer border border-white/20 hover:bg-white/20 transition-colors"
          >
            <span className="w-6 h-6 flex items-center justify-center ri-close-line text-white text-[22px]"></span>
          </button>
        </div>
      )}

      {/* Sticky Bottom Action Bar */}
      {status === 'none' && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-[#F0EDE8] px-6 py-5 sm:max-w-[520px] sm:mx-auto sm:rounded-t-[28px] sm:border-x sm:shadow-[0_-8px_32px_rgba(0,0,0,0.06)]">
          <div className="flex gap-3">
            <button
              onClick={handleApprove}
              className="flex-1 py-4 rounded-2xl bg-[#10B981] text-white text-[15px] font-semibold hover:bg-[#059669] active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap shadow-[0_4px_16px_rgba(16,185,129,0.25)]"
            >
              <span className="w-5 h-5 flex items-center justify-center ri-check-line text-[18px]"></span>
              Approve Design
            </button>
            <button
              onClick={handleRequestChanges}
              className="flex-1 py-4 rounded-2xl border border-[#E7E5E4] text-[#57534E] text-[15px] font-semibold hover:bg-[#FAFAF9] hover:border-[#D6D3D1] active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap bg-white"
            >
              <span className="w-5 h-5 flex items-center justify-center ri-edit-line text-[18px]"></span>
              Request Changes
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="text-center pb-10 px-6">
        <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#F0EDE8] shadow-[0_1px_6px_rgba(0,0,0,0.03)]">
          <span className="w-3.5 h-3.5 flex items-center justify-center ri-sparkling-line text-[#D4A853] text-[12px]"></span>
          <p className="text-[11px] text-[#A8A29E] font-medium">Powered by Craftsman AI</p>
        </div>
        <p className="text-[11px] text-[#D6D3D1] mt-3">
          Questions? Contact your designer
        </p>
      </div>

      <ConfirmModal
        open={confirmOpen}
        onConfirm={confirmApprove}
        onCancel={() => setConfirmOpen(false)}
      />

      <FeedbackModal
        open={feedbackOpen}
        onSubmit={submitFeedback}
        onCancel={() => setFeedbackOpen(false)}
      />
    </div>
  );
}
