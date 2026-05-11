'use client';

import { useState, useEffect } from 'react';
import { RequestData, ALL_REQUESTS } from '@/lib/requestsData';
import ShareCustomerModal from './ShareCustomerModal';

interface SharedDesign {
  customerName: string;
  email: string;
  dateShared: string;
  status: 'Pending Approval' | 'Approved' | 'Rejected';
  note?: string;
}

interface CustomerApprovalPanelProps {
  request: RequestData;
  onGoToDesign: () => void;
  onStatusChange?: () => void;
  onGenerateDetailSheet?: () => void;
}

export default function CustomerApprovalPanel({ request, onGoToDesign, onStatusChange, onGenerateDetailSheet }: CustomerApprovalPanelProps) {
  const [shared, setShared] = useState<SharedDesign | null>(() => {
    if (request.status === 'Sent to Customer' || request.status === 'Approved') {
      return {
        customerName: request.customer.name,
        email: request.customer.email,
        dateShared: request.date,
        status: request.status === 'Approved' ? 'Approved' : 'Pending Approval',
      };
    }
    return null;
  });
  const [sending, setSending] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  useEffect(() => {
    if (request.status === 'Sent to Customer' || request.status === 'Approved') {
      setShared({
        customerName: request.customer.name,
        email: request.customer.email,
        dateShared: request.date,
        status: request.status === 'Approved' ? 'Approved' : 'Pending Approval',
      });
    } else {
      setShared(null);
    }
  }, [request.id, request.status]);

  const handleResend = () => {
    if (!shared) return;
    setSending(true);
    setTimeout(() => {
      setShared({ ...shared, dateShared: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) });
      setSending(false);
    }, 600);
  };

  const statusConfig = {
    'Pending Approval': { bg: 'rgba(253,160,24,0.12)', text: '#D97706', dot: '#F59E0B', label: 'Pending Approval' },
    'Approved': { bg: 'rgba(34,197,94,0.12)', text: '#16A34A', dot: '#22C55E', label: 'Approved' },
    'Rejected': { bg: 'rgba(239,68,68,0.10)', text: '#DC2626', dot: '#EF4444', label: 'Rejected' },
  };

  return (
    <div className="relative">
      {!shared ? (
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
                background: 'linear-gradient(135deg, rgba(59,130,246,0.10) 0%, rgba(139,92,246,0.07) 100%)',
                border: '1px solid rgba(59,130,246,0.14)',
              }}
            >
              <i className="ri-user-heart-line text-[28px]" style={{ color: '#3B82F6' }}></i>
            </div>

            <h3
              className="text-[18px] font-semibold text-[#1A1A1A] mb-3 leading-snug"
              style={{ fontFamily: 'Satoshi, sans-serif', letterSpacing: '-0.2px' }}
            >
              No design sent to customer yet
            </h3>

            <p
              className="text-[13.5px] text-[#9CA3AF] leading-relaxed mb-8"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Share this design with your customer for review and approval.
            </p>

            <div className="flex flex-col items-center gap-4 w-full">
              <button
                onClick={() => setShowShareModal(true)}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-[14px] text-[13.5px] font-semibold text-white transition-all duration-200 cursor-pointer whitespace-nowrap hover:opacity-90 active:scale-[0.98]"
                style={{
                  background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
                  boxShadow: '0 4px 18px rgba(59,130,246,0.28)',
                }}
              >
                <i className="ri-send-plane-line text-[15px]"></i>
                Send to Customer
              </button>

              <div className="flex items-center gap-2">
                <i className="ri-arrow-left-up-line text-[12px] text-[#3B82F6] opacity-50"></i>
                <span className="text-[11.5px] text-[#C4B8A8]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  You can also share directly from the{' '}
                  <button onClick={onGoToDesign} className="text-[#3B82F6] font-medium hover:underline cursor-pointer">Design tab</button>
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex gap-5">
          <div className="flex-1 min-w-0">
            <div
              className="rounded-[20px] p-6 mb-5"
              style={{
                background: '#FFFFFF',
                boxShadow: '0px 2px 12px rgba(0,0,0,0.04), 0px 0px 1px rgba(0,0,0,0.06)',
                border: '1px solid rgba(0,0,0,0.04)',
              }}
            >
              <div className="flex items-center justify-between mb-5">
                <h3
                  className="text-[15px] font-semibold text-[#1A1A1A]"
                  style={{ fontFamily: 'Satoshi, sans-serif' }}
                >
                  Customer Review
                </h3>
                <div
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold"
                  style={{ backgroundColor: statusConfig[shared.status].bg, color: statusConfig[shared.status].text }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: statusConfig[shared.status].dot }} />
                  {statusConfig[shared.status].label}
                </div>
              </div>

              <div className="flex items-start gap-4 mb-5">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: 'rgba(59,130,246,0.08)' }}
                >
                  <i className="ri-user-line text-[20px] text-[#3B82F6]"></i>
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-[#1A1A1A]">{shared.customerName}</p>
                  <p className="text-[12.5px] text-[#9CA3AF] mt-0.5">{shared.email}</p>
                  <p className="text-[11.5px] text-[#C4C4C4] mt-1">
                    Shared on {shared.dateShared}
                  </p>
                </div>
              </div>

              {shared.note && (
                <div
                  className="rounded-[12px] px-4 py-3 mb-5"
                  style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.04)' }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1">Your Note</p>
                  <p className="text-[13px] text-[#374151] leading-relaxed">{shared.note}</p>
                </div>
              )}

              {shared.status === 'Pending Approval' && (
                <div className="flex items-center gap-2 px-4 py-3 rounded-[12px] bg-[#FFFBEB] border border-[#FDE68A]">
                  <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <i className="ri-time-line text-[14px] text-[#D97706]"></i>
                  </span>
                  <p className="text-[12.5px] text-[#B45309]">
                    Waiting for customer response. They will receive an email with Approve / Reject options.
                  </p>
                </div>
              )}

              {shared.status === 'Approved' && (
                <div className="flex items-center gap-2 px-4 py-3 rounded-[12px] bg-[#F0FDF4] border border-[#BBF7D0]">
                  <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <i className="ri-checkbox-circle-line text-[14px] text-[#16A34A]"></i>
                  </span>
                  <p className="text-[12.5px] text-[#15803D]">
                    Customer approved the design. You can now proceed to manufacturer dispatch.
                  </p>
                </div>
              )}

              {shared.status === 'Rejected' && (
                <div className="flex items-center gap-2 px-4 py-3 rounded-[12px] bg-[#FEF2F2] border border-[#FECACA]">
                  <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <i className="ri-close-circle-line text-[14px] text-[#DC2626]"></i>
                  </span>
                  <div>
                    <p className="text-[12.5px] text-[#B91C1C]">
                      Customer requested changes.
                    </p>
                    <p className="text-[11.5px] text-[#DC2626] mt-0.5">
                      Update the design in the Design tab and reshare for approval.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleResend}
                disabled={sending}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] text-[13px] font-medium text-[#6B7280] transition-all cursor-pointer whitespace-nowrap hover:bg-[#F3F4F6] disabled:opacity-50 border border-transparent hover:border-black/[0.04]"
              >
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className={`${sending ? 'ri-loader-4-line animate-spin' : 'ri-refresh-line'} text-[14px]`}></i>
                </span>
                {sending ? 'Resending...' : 'Resend'}
              </button>

              <button
                onClick={onGoToDesign}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] text-[13px] font-medium text-[#3B82F6] transition-all cursor-pointer whitespace-nowrap hover:bg-blue-50 border border-transparent hover:border-blue-100"
              >
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-pencil-line text-[14px]"></i>
                </span>
                Update Design
              </button>

              <div className="flex-1" />


            </div>
          </div>

          <div className="w-[260px] flex-shrink-0">
            <div
              className="rounded-[20px] p-5"
              style={{
                background: '#FAFAF8',
                boxShadow: '0px 2px 12px rgba(0,0,0,0.04), 0px 0px 1px rgba(0,0,0,0.06)',
                border: '1px solid rgba(0,0,0,0.04)',
              }}
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-3">
                Simulate Customer
              </p>
              <p className="text-[12px] text-[#9CA3AF] mb-4 leading-relaxed">
                Preview how the customer sees the approval request.
              </p>

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    setShared({ ...shared, status: 'Approved' });
                    const target = ALL_REQUESTS.find((r) => r.id === request.id);
                    if (target) target.status = 'Approved';
                    onStatusChange?.();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] text-[13px] font-semibold text-white transition-all cursor-pointer whitespace-nowrap hover:opacity-90"
                  style={{ backgroundColor: '#16A34A' }}
                >
                  <i className="ri-checkbox-circle-line text-[15px]"></i>
                  Approve
                </button>
                <button
                  onClick={() => setShared({ ...shared, status: 'Rejected' })}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] text-[13px] font-medium text-[#DC2626] transition-all cursor-pointer whitespace-nowrap hover:bg-[#FEF2F2] border border-[#FECACA]"
                >
                  <i className="ri-close-circle-line text-[15px]"></i>
                  Reject
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showShareModal && (
        <ShareCustomerModal
          request={request}
          onClose={() => setShowShareModal(false)}
          onStatusChange={() => {
            setShowShareModal(false);
            onStatusChange?.();
          }}
        />
      )}
    </div>
  );
}