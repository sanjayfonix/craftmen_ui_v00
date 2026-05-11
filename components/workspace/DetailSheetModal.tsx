'use client';

import { useState, useEffect } from 'react';
import { RequestData } from '@/lib/requestsData';

interface DetailSheetModalProps {
  request: RequestData;
  onClose: () => void;
}

const metalOptions = [
  { id: 'yellow', label: 'Yellow Gold', filter: 'sepia(35%) saturate(125%) hue-rotate(5deg) brightness(102%)', dot: '#D4AF37' },
  { id: 'white', label: 'White Gold', filter: 'grayscale(25%) brightness(108%) contrast(105%)', dot: '#C8C8C8' },
  { id: 'rosegold', label: 'Rose Gold', filter: 'sepia(25%) saturate(115%) hue-rotate(-12deg) brightness(104%)', dot: '#E8A598' },
];

const statusConfig: Record<string, { bg: string; text: string; dot: string; label: string }> = {
  'Draft': { bg: 'rgba(107,114,128,0.10)', text: '#6B7280', dot: '#6B7280', label: 'Draft' },
  'Generating': { bg: 'rgba(107,114,128,0.10)', text: '#6B7280', dot: '#6B7280', label: 'Generating' },
  'Ready for Review': { bg: 'rgba(59,130,246,0.12)', text: '#3B82F6', dot: '#3B82F6', label: 'Ready for Review' },
  'Sent to Customer': { bg: 'rgba(253,160,24,0.12)', text: '#D97706', dot: '#F59E0B', label: 'Sent to Customer' },
  'Approved': { bg: 'rgba(34,197,94,0.12)', text: '#16A34A', dot: '#22C55E', label: 'Approved' },
  'Sent to Manufacturer': { bg: 'rgba(139,92,246,0.12)', text: '#7C3AED', dot: '#8B5CF6', label: 'Sent to Manufacturer' },
  'Completed': { bg: 'rgba(16,185,129,0.12)', text: '#059669', dot: '#10B981', label: 'Completed' },
};

const timelineSteps = [
  { key: 'Draft', label: 'Design Created' },
  { key: 'Sent to Customer', label: 'Sent to Customer' },
  { key: 'Approved', label: 'Approved' },
  { key: 'Sent to Manufacturer', label: 'Sent to Manufacturer' },
  { key: 'Completed', label: 'Completed' },
];

function getTimelineStatus(requestStatus: string, stepKey: string): 'completed' | 'active' | 'pending' {
  const order = ['Draft', 'Generating', 'Ready for Review', 'Sent to Customer', 'Approved', 'Sent to Manufacturer', 'Completed'];
  const currentIndex = order.indexOf(requestStatus);
  const stepIndex = order.indexOf(stepKey);

  if (requestStatus === 'Rejected') {
    if (stepKey === 'Draft') return 'completed';
    if (stepKey === 'Sent to Customer') return 'completed';
    return 'pending';
  }

  if (stepIndex <= currentIndex) return 'completed';
  if (stepIndex === currentIndex + 1) return 'active';
  return 'pending';
}

export default function DetailSheetModal({ request, onClose }: DetailSheetModalProps) {
  const [activeMetal, setActiveMetal] = useState('yellow');
  const [activeAngle, setActiveAngle] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [zoomImage, setZoomImage] = useState(false);

  useEffect(() => {
    setActiveMetal('yellow');
    setActiveAngle(null);
    setCopiedLink(false);
    setZoomImage(false);
  }, [request.id]);

  const metalObj = metalOptions.find((m) => m.id === activeMetal);
  const displayImage = activeAngle
    ? request.angles.find((a) => a.id === activeAngle)?.image ?? request.mainImage
    : request.mainImage;

  const status = statusConfig[request.status] ?? statusConfig['Draft'];
  const currentDraft = request.drafts.find((d) => d.isCurrent);

  const handleCopyLink = async () => {
    const link = typeof window !== 'undefined'
      ? `${window.location.origin}/requests?id=${request.id}`
      : `/requests?id=${request.id}`;
    try {
      await navigator.clipboard.writeText(link);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = link;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const showCustomerActions = request.status === 'Sent to Customer' || request.status === 'Approved' || request.status === 'Rejected';
  const showManufacturerActions = request.status === 'Sent to Manufacturer' || request.status === 'Completed';
  const showRetailerActions = !showCustomerActions && !showManufacturerActions;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[3px]" onClick={onClose} />

      <div
        className="relative w-full max-w-[900px] mx-4 mt-6 mb-10 rounded-[24px] overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, #FDF9F5 0%, #F7F4F0 40%, #F5F1EC 100%)',
          boxShadow: '0px 24px 64px rgba(0,0,0,0.14), 0px 4px 16px rgba(0,0,0,0.06)',
          border: '1px solid rgba(0,0,0,0.06)',
          animation: 'fadeUp 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-8 pt-7 pb-6"
          style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2
                  className="text-[22px] font-bold text-[#1A1A1A]"
                  style={{ fontFamily: 'Satoshi, sans-serif', letterSpacing: '-0.3px' }}
                >
                  Design Detail Sheet
                </h2>
                <div
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold"
                  style={{ backgroundColor: status.bg, color: status.text }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: status.dot }} />
                  {status.label}
                </div>
              </div>
              <div className="flex items-center gap-4 text-[12.5px] text-[#9CA3AF]">
                <span className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 flex items-center justify-center">
                    <i className="ri-hashtag text-[11px]" />
                  </span>
                  {request.id}
                </span>
                <span className="w-px h-3 bg-[#E5E7EB]" />
                <span className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 flex items-center justify-center">
                    <i className="ri-calendar-line text-[11px]" />
                  </span>
                  Created {request.date}
                </span>
                <span className="w-px h-3 bg-[#E5E7EB]" />
                <img src="https://storage.readdy-site.link/project_files/bc9b0eef-dbe6-42ae-a0bd-d5f621e08eb4/fcb31f6b-7324-439b-ab6a-7a58f0d8d230_Image-1-4.png?v=f7a433d0a65a71f63f1a05b595d44eca" alt="logo" className="w-[60px] h-auto object-contain" />
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors cursor-pointer"
            >
              <i className="ri-close-line text-[18px] text-[#9CA3AF]" />
            </button>
          </div>
        </div>

        <div className="px-8 py-6 flex flex-col gap-6">
          {/* Hero Design Section */}
          <div
            className="rounded-[20px] overflow-hidden"
            style={{
              background: '#FFFFFF',
              boxShadow: '0px 4px 20px rgba(0,0,0,0.04), 0px 1px 4px rgba(0,0,0,0.03)',
              border: '1px solid rgba(0,0,0,0.04)',
            }}
          >
            {/* Metal tabs */}
            <div className="px-6 pt-5 pb-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#F3F4F6] w-fit">
                {metalOptions.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setActiveMetal(m.id)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-[12px] font-medium transition-all cursor-pointer whitespace-nowrap ${
                      activeMetal === m.id ? 'bg-white text-[#1A1A1A]' : 'text-[#9CA3AF] hover:text-[#6B7280]'
                    }`}
                    style={activeMetal === m.id ? { boxShadow: '0px 1px 4px rgba(0,0,0,0.08)' } : {}}
                  >
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: m.dot }} />
                    {m.label}
                  </button>
                ))}
              </div>
              {currentDraft && (
                <span className="text-[11.5px] font-semibold text-[#3B82F6] bg-blue-50 px-3 py-1.5 rounded-full">
                  {currentDraft.version}
                </span>
              )}
            </div>

            {/* Main Image */}
            <div className="px-6 pb-4">
              <div className="relative w-full rounded-[16px] overflow-hidden" style={{ height: '400px' }}>
                <img
                  src={displayImage}
                  alt={`${request.type} Render`}
                  className="w-full h-full object-cover object-top transition-all duration-500"
                  style={{ filter: metalObj?.filter }}
                  draggable={false}
                />
                <button
                  onClick={() => setZoomImage(true)}
                  className="absolute bottom-3 right-3 w-9 h-9 flex items-center justify-center rounded-full bg-white/85 backdrop-blur-md shadow-lg border border-black/[0.04] hover:bg-white transition-colors cursor-pointer"
                >
                  <i className="ri-fullscreen-line text-[15px] text-[#6B7280]" />
                </button>
              </div>
            </div>

            {/* Angle Thumbnails */}
            <div className="px-6 pb-5">
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                <button
                  onClick={() => setActiveAngle(null)}
                  className={`flex-shrink-0 flex flex-col items-center gap-1.5 cursor-pointer transition-opacity ${activeAngle === null ? 'opacity-100' : 'opacity-55 hover:opacity-80'}`}
                >
                  <div
                    className={`w-[72px] h-[72px] rounded-[12px] overflow-hidden transition-all ${
                      activeAngle === null
                        ? 'ring-2 ring-[#3B82F6] shadow-[0_4px_12px_rgba(59,130,246,0.18)]'
                        : 'border border-black/[0.05]'
                    }`}
                  >
                    <img src={request.mainImage} alt="Main" className="w-full h-full object-cover object-top" style={{ filter: metalObj?.filter }} />
                  </div>
                  <span className="text-[10.5px] font-medium text-[#9CA3AF]">Main</span>
                </button>
                {request.angles.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setActiveAngle(a.id)}
                    className={`flex-shrink-0 flex flex-col items-center gap-1.5 cursor-pointer transition-opacity ${activeAngle === a.id ? 'opacity-100' : 'opacity-55 hover:opacity-80'}`}
                  >
                    <div
                      className={`w-[72px] h-[72px] rounded-[12px] overflow-hidden transition-all ${
                        activeAngle === a.id
                          ? 'ring-2 ring-[#3B82F6] shadow-[0_4px_12px_rgba(59,130,246,0.18)]'
                          : 'border border-black/[0.05]'
                      }`}
                    >
                      <img src={a.image} alt={a.label} className="w-full h-full object-cover object-top" style={{ filter: metalObj?.filter }} />
                    </div>
                    <span className="text-[10.5px] font-medium text-[#9CA3AF]">{a.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Two Column: Specs + Info */}
          <div className="grid grid-cols-[1fr_320px] gap-5">
            {/* Design Specs */}
            <div
              className="rounded-[18px] p-6"
              style={{
                background: '#FFFFFF',
                boxShadow: '0px 4px 20px rgba(0,0,0,0.04), 0px 1px 4px rgba(0,0,0,0.03)',
                border: '1px solid rgba(0,0,0,0.04)',
              }}
            >
              <h3
                className="text-[14px] font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2"
                style={{ fontFamily: 'Satoshi, sans-serif' }}
              >
                <span className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-settings-3-line text-[15px] text-[#3B82F6]" />
                </span>
                Design Specifications
              </h3>

              <div className="grid grid-cols-2 gap-x-6 gap-y-3 mb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1">Jewellery Type</p>
                  <p className="text-[13.5px] text-[#1A1A1A] font-medium">{request.type}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1">Metal Type</p>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: metalObj?.dot }} />
                    <p className="text-[13.5px] text-[#1A1A1A] font-medium">{metalObj?.label ?? 'Yellow Gold'}</p>
                  </div>
                </div>
                {request.specs.map((spec) => (
                  <div key={spec.label}>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1">{spec.label}</p>
                    <p className="text-[13.5px] text-[#1A1A1A] font-medium">{spec.value}</p>
                  </div>
                ))}
              </div>

              <div
                className="rounded-[14px] p-4"
                style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.04)' }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-2">Design Description</p>
                <p className="text-[13px] text-[#374151] leading-relaxed">{request.prompt}</p>
              </div>
            </div>

            {/* Right Column: Customer + Timeline + Actions */}
            <div className="flex flex-col gap-5">
              {/* Customer Info */}
              <div
                className="rounded-[18px] p-5"
                style={{
                  background: '#FFFFFF',
                  boxShadow: '0px 4px 20px rgba(0,0,0,0.04), 0px 1px 4px rgba(0,0,0,0.03)',
                  border: '1px solid rgba(0,0,0,0.04)',
                }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-3">Customer</p>
                <div className="flex items-center gap-3">
                  <img
                    src={request.customer.avatar}
                    alt={request.customer.name}
                    className="w-11 h-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-[13.5px] font-semibold text-[#1A1A1A]">{request.customer.name}</p>
                    <p className="text-[11.5px] text-[#9CA3AF] mt-0.5">{request.customer.email}</p>
                    <p className="text-[11px] text-[#C4C4C4] mt-0.5">{request.customer.location}</p>
                  </div>
                </div>
              </div>

              {/* Status Timeline */}
              <div
                className="rounded-[18px] p-5"
                style={{
                  background: '#FFFFFF',
                  boxShadow: '0px 4px 20px rgba(0,0,0,0.04), 0px 1px 4px rgba(0,0,0,0.03)',
                  border: '1px solid rgba(0,0,0,0.04)',
                }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-4">Status Timeline</p>
                <div className="flex flex-col gap-0">
                  {timelineSteps.map((step, idx) => {
                    const state = getTimelineStatus(request.status, step.key);
                    const isLast = idx === timelineSteps.length - 1;
                    return (
                      <div key={step.key} className="flex items-start gap-3">
                        <div className="flex flex-col items-center">
                          <div
                            className="w-6 h-6 flex items-center justify-center rounded-full flex-shrink-0"
                            style={{
                              backgroundColor: state === 'completed' ? 'rgba(34,197,94,0.12)' : state === 'active' ? 'rgba(59,130,246,0.12)' : '#F3F4F6',
                            }}
                          >
                            {state === 'completed' ? (
                              <i className="ri-check-line text-[12px] text-[#16A34A]" />
                            ) : state === 'active' ? (
                              <span className="w-2 h-2 rounded-full bg-[#3B82F6]" />
                            ) : (
                              <span className="w-2 h-2 rounded-full bg-[#D1D5DB]" />
                            )}
                          </div>
                          {!isLast && (
                            <div
                              className="w-px flex-1 min-h-[20px] mt-1"
                              style={{
                                backgroundColor: state === 'completed' ? '#BBF7D0' : '#E5E7EB',
                              }}
                            />
                          )}
                        </div>
                        <div className="pb-4">
                          <p
                            className={`text-[12.5px] font-medium ${
                              state === 'completed' ? 'text-[#16A34A]' : state === 'active' ? 'text-[#3B82F6]' : 'text-[#9CA3AF]'
                            }`}
                          >
                            {step.label}
                          </p>
                          {state === 'active' && (
                            <p className="text-[11px] text-[#9CA3AF] mt-0.5">In progress</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Version History */}
          <div
            className="rounded-[18px] p-6"
            style={{
              background: '#FFFFFF',
              boxShadow: '0px 4px 20px rgba(0,0,0,0.04), 0px 1px 4px rgba(0,0,0,0.03)',
              border: '1px solid rgba(0,0,0,0.04)',
            }}
          >
            <h3
              className="text-[14px] font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2"
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              <span className="w-5 h-5 flex items-center justify-center">
                <i className="ri-history-line text-[15px] text-[#3B82F6]" />
              </span>
              Version History
            </h3>
            <div className="flex items-start gap-4 overflow-x-auto pb-2">
              {request.drafts.map((draft, idx) => (
                <div key={draft.version} className="flex-shrink-0 flex flex-col items-center gap-2 min-w-[100px]">
                  <div
                    className={`w-[88px] h-[88px] rounded-[14px] overflow-hidden transition-all ${
                      draft.isCurrent
                        ? 'ring-2 ring-[#3B82F6] shadow-[0_4px_12px_rgba(59,130,246,0.18)]'
                        : 'border border-black/[0.05]'
                    }`}
                  >
                    <img src={draft.image} alt={draft.label} className="w-full h-full object-cover object-top" />
                  </div>
                  <div className="text-center">
                    <p className={`text-[11.5px] font-semibold ${draft.isCurrent ? 'text-[#3B82F6]' : 'text-[#1A1A1A]'}`}>
                      {draft.version}
                    </p>
                    <p className="text-[10px] text-[#9CA3AF] mt-0.5 max-w-[90px] truncate">{draft.label}</p>
                    <p className="text-[10px] text-[#C4C4C4] mt-0.5">{draft.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Panel */}
          <div
            className="rounded-[18px] p-6"
            style={{
              background: '#FFFFFF',
              boxShadow: '0px 4px 20px rgba(0,0,0,0.04), 0px 1px 4px rgba(0,0,0,0.03)',
              border: '1px solid rgba(0,0,0,0.04)',
            }}
          >
            <h3
              className="text-[14px] font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2"
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              <span className="w-5 h-5 flex items-center justify-center">
                <i className="ri-folders-line text-[15px] text-[#3B82F6]" />
              </span>
              Actions
            </h3>

            {showRetailerActions && (
              <div className="flex items-center gap-3">
                <button
                  className="flex items-center gap-2 px-5 py-2.5 rounded-[10px] text-[13px] font-semibold text-white transition-all cursor-pointer whitespace-nowrap hover:opacity-90"
                  style={{ backgroundColor: '#3B82F6', boxShadow: '0px 4px 14px rgba(59,130,246,0.28)' }}
                >
                  <span className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-share-forward-line text-[13px]" />
                  </span>
                  Share with Customer
                </button>
                <button
                  className="flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-[13px] font-medium text-[#6B7280] transition-all cursor-pointer whitespace-nowrap hover:bg-[#F3F4F6] border border-transparent hover:border-black/[0.04]"
                >
                  <span className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-pencil-line text-[13px]" />
                  </span>
                  Edit / Refine
                </button>
              </div>
            )}

            {showCustomerActions && (
              <div className="flex items-center gap-3">
                <button
                  className="flex items-center gap-2 px-5 py-2.5 rounded-[10px] text-[13px] font-semibold text-white transition-all cursor-pointer whitespace-nowrap hover:opacity-90"
                  style={{ backgroundColor: '#16A34A', boxShadow: '0px 4px 14px rgba(34,197,94,0.28)' }}
                >
                  <span className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-checkbox-circle-line text-[13px]" />
                  </span>
                  Approve Design
                </button>
                <button
                  className="flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-[13px] font-medium text-[#DC2626] transition-all cursor-pointer whitespace-nowrap hover:bg-[#FEF2F2] border border-[#FECACA]"
                >
                  <span className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-close-circle-line text-[13px]" />
                  </span>
                  Request Changes
                </button>
                <button
                  className="flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-[13px] font-medium text-[#6B7280] transition-all cursor-pointer whitespace-nowrap hover:bg-[#F3F4F6] border border-transparent hover:border-black/[0.04]"
                >
                  <span className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-chat-3-line text-[13px]" />
                  </span>
                  Add Comment
                </button>
              </div>
            )}

            {showManufacturerActions && (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#6B7280] mb-1.5">Quote Price</label>
                    <input
                      type="text"
                      placeholder="e.g. $4,500"
                      className="w-full px-4 py-2.5 rounded-[12px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none"
                      style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#6B7280] mb-1.5">Notes</label>
                    <input
                      type="text"
                      placeholder="Add manufacturing notes..."
                      className="w-full px-4 py-2.5 rounded-[12px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none"
                      style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>
                </div>
                <button
                  className="w-fit flex items-center gap-2 px-5 py-2.5 rounded-[10px] text-[13px] font-semibold text-white transition-all cursor-pointer whitespace-nowrap hover:opacity-90"
                  style={{ backgroundColor: '#3B82F6', boxShadow: '0px 4px 14px rgba(59,130,246,0.28)' }}
                >
                  <span className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-send-plane-line text-[13px]" />
                  </span>
                  Submit Quote
                </button>
              </div>
            )}
          </div>

          {/* Share & Export */}
          <div
            className="rounded-[18px] p-6"
            style={{
              background: '#FFFFFF',
              boxShadow: '0px 4px 20px rgba(0,0,0,0.04), 0px 1px 4px rgba(0,0,0,0.03)',
              border: '1px solid rgba(0,0,0,0.04)',
            }}
          >
            <h3
              className="text-[14px] font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2"
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              <span className="w-5 h-5 flex items-center justify-center">
                <i className="ri-share-line text-[15px] text-[#3B82F6]" />
              </span>
              Share & Export
            </h3>

            <div className="flex items-center gap-3 mb-5">
              <div
                className="flex-1 px-4 py-2.5 rounded-[12px] text-[12.5px] text-[#374151] truncate"
                style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
              >
                {typeof window !== 'undefined' ? `${window.location.origin}/requests?id=${request.id}` : `/requests?id=${request.id}`}
              </div>
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] text-[12.5px] font-medium transition-all cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: copiedLink ? 'rgba(34,197,94,0.10)' : 'rgba(59,130,246,0.08)',
                  color: copiedLink ? '#16A34A' : '#3B82F6',
                  border: `1px solid ${copiedLink ? 'rgba(34,197,94,0.20)' : 'rgba(59,130,246,0.12)'}`,
                }}
              >
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className={`${copiedLink ? 'ri-check-line' : 'ri-link'} text-[13px]`} />
                </span>
                {copiedLink ? 'Copied' : 'Copy Link'}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-[12.5px] font-medium text-[#1A1A1A] transition-all cursor-pointer whitespace-nowrap hover:bg-[#F3F4F6] border border-transparent hover:border-black/[0.04]">
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-whatsapp-line text-[14px] text-[#22C55E]" />
                </span>
                Share via WhatsApp
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-[12.5px] font-medium text-[#1A1A1A] transition-all cursor-pointer whitespace-nowrap hover:bg-[#F3F4F6] border border-transparent hover:border-black/[0.04]">
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-mail-line text-[14px] text-[#3B82F6]" />
                </span>
                Share via Email
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-[12.5px] font-medium text-[#1A1A1A] transition-all cursor-pointer whitespace-nowrap hover:bg-[#F3F4F6] border border-transparent hover:border-black/[0.04]">
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-download-line text-[14px] text-[#6B7280]" />
                </span>
                Download PDF
              </button>
            </div>
          </div>
        </div>

        {/* Footer close */}
        <div
          className="px-8 py-5 flex items-center justify-end"
          style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}
        >
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-[10px] text-[13px] font-semibold text-[#6B7280] transition-all cursor-pointer whitespace-nowrap hover:bg-[#F3F4F6]"
          >
            Close
          </button>
        </div>
      </div>

      {/* Zoom overlay */}
      {zoomImage && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setZoomImage(false)}
        >
          <div className="relative max-w-[700px] max-h-[80vh] rounded-[20px] overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <img
              src={displayImage}
              alt="Zoomed"
              className="w-full h-full object-contain"
              style={{ filter: metalObj?.filter }}
            />
            <button
              onClick={() => setZoomImage(false)}
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-lg cursor-pointer"
            >
              <i className="ri-close-line text-[18px] text-[#1A1A1A]" />
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeUp {
          from { transform: translateY(12px); opacity: 0.8; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}