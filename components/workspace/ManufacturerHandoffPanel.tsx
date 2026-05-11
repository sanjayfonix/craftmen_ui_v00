'use client';

import { useState, useEffect, useMemo } from 'react';
import { RequestData, ALL_REQUESTS } from '@/lib/requestsData';

const statusBadgeMap: Record<string, { bg: string; text: string; dot: string }> = {
  'Available': { bg: 'rgba(34,197,94,0.12)', text: '#16A34A', dot: '#22C55E' },
  'Busy': { bg: 'rgba(139,92,246,0.12)', text: '#7C3AED', dot: '#8B5CF6' },
  'Delayed': { bg: 'rgba(239,68,68,0.10)', text: '#DC2626', dot: '#EF4444' },
};

const MANUFACTURERS = [
  { id: 'm1', name: 'ArtisanGold Co.', initials: 'AG', avatarColor: '#BFDBFE', specialty: 'Gold Specialist', location: 'Milan, Italy', verified: true, status: 'Busy' as const, avgResponseTime: '18 hrs', totalRequests: 6, completedRequests: 2, emails: [{ label: 'Production', value: 'production@artisangold.it' }, { label: 'Orders', value: 'orders@artisangold.it' }, { label: 'Quotes', value: 'quotes@artisangold.it' }] },
  { id: 'm2', name: 'PlatinumCraft Ltd.', initials: 'PC', avatarColor: '#BFDBFE', specialty: 'Platinum Specialist', location: 'Zurich, Switzerland', verified: true, status: 'Available' as const, avgResponseTime: '8 hrs', totalRequests: 4, completedRequests: 1, emails: [{ label: 'Production', value: 'production@platinumcraft.ch' }, { label: 'Sales', value: 'sales@platinumcraft.ch' }] },
  { id: 'm3', name: 'GemCraft Paris', initials: 'GP', avatarColor: '#BFDBFE', specialty: 'Gemstone Specialist', location: 'Paris, France', verified: true, status: 'Busy' as const, avgResponseTime: '12 hrs', totalRequests: 5, completedRequests: 0, emails: [{ label: 'Studio', value: 'studio@gemcraftparis.fr' }, { label: 'Orders', value: 'orders@gemcraftparis.fr' }] },
  { id: 'm4', name: 'DiamondSet Inc.', initials: 'DS', avatarColor: '#BFDBFE', specialty: 'Diamond Setting', location: 'Antwerp, Belgium', verified: false, status: 'Delayed' as const, avgResponseTime: '32 hrs', totalRequests: 3, completedRequests: 0, emails: [{ label: 'General', value: 'info@diamondset.be' }, { label: 'Production', value: 'production@diamondset.be' }] },
  { id: 'm5', name: 'PearlHouse Tokyo', initials: 'PT', avatarColor: '#BFDBFE', specialty: 'Pearl Jewelry', location: 'Tokyo, Japan', verified: true, status: 'Available' as const, avgResponseTime: '10 hrs', totalRequests: 2, completedRequests: 0, emails: [{ label: 'Orders', value: 'orders@pearlhouse.jp' }, { label: 'Production', value: 'production@pearlhouse.jp' }] },
];

const PRODUCTION_STAGES = [
  { key: 'Sent', label: 'Sent' },
  { key: 'Viewed', label: 'Viewed' },
  { key: 'QuoteReceived', label: 'Quote Received' },
  { key: 'Approved', label: 'Approved for Production' },
  { key: 'InProduction', label: 'In Production' },
  { key: 'Completed', label: 'Completed' },
];

type MfgResponseStatus = 'Pending' | 'Viewed' | 'QuoteReceived' | 'Declined' | 'Approved' | 'InProduction' | 'Completed';

interface QuoteDetails {
  amount: string;
  currency: string;
  deliveryDays: number;
  notes: string;
  receivedAt: string;
}

interface HandoffRecord {
  manufacturer: (typeof MANUFACTURERS)[number] & { specialty?: string; location?: string; verified?: boolean };
  dateSent: string;
  stageIndex: number;
  responseStatus: MfgResponseStatus;
  quote?: QuoteDetails;
  approvedAt?: string;
  note?: string;
}

interface ManufacturerHandoffPanelProps {
  request: RequestData;
  onGoToDesign: () => void;
  onStatusChange?: () => void;
  onGenerateDetailSheet?: () => void;
  sentManufacturerIds?: string[];
}

const MOCK_QUOTES: Record<string, QuoteDetails> = {
  'm1': { amount: '4,850', currency: 'USD', deliveryDays: 18, notes: 'Includes premium 18k gold sourcing and hand-finishing. Delivery estimate based on current workload.', receivedAt: 'May 1, 2026 · 10:32 AM' },
  'm2': { amount: '5,200', currency: 'USD', deliveryDays: 14, notes: 'Platinum sourced from certified Swiss suppliers. Rush delivery available at +$400.', receivedAt: 'May 1, 2026 · 2:15 PM' },
  'm3': { amount: '4,400', currency: 'USD', deliveryDays: 22, notes: 'Gemstone setting requires additional lead time. Price includes all stones.', receivedAt: 'May 2, 2026 · 9:00 AM' },
};

function getInitials(name: string) {
  return name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
}

export default function ManufacturerHandoffPanel({ request, onGoToDesign, onStatusChange, onGenerateDetailSheet, sentManufacturerIds }: ManufacturerHandoffPanelProps) {
  const [showSendModal, setShowSendModal] = useState(false);
  const [records, setRecords] = useState<HandoffRecord[]>(() => {
    if (request.status === 'Sent to Manufacturer' || request.status === 'Completed') {
      return [
        {
          manufacturer: {
            id: 'm1',
            name: request.manufacturer.name,
            initials: getInitials(request.manufacturer.name),
            avatarColor: '#BFDBFE',
            specialty: request.manufacturer.specialty,
            location: request.manufacturer.location,
            verified: request.manufacturer.verified,
            status: 'Available' as const,
            avgResponseTime: '—',
            totalRequests: 0,
            completedRequests: 0,
            emails: [],
          },
          dateSent: request.date,
          stageIndex: request.status === 'Completed' ? PRODUCTION_STAGES.length - 1 : 0,
          responseStatus: request.status === 'Completed' ? 'Completed' : 'Pending',
          note: undefined,
        },
      ];
    }
    return [];
  });
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [sendNote, setSendNote] = useState('');
  const [sending, setSending] = useState(false);
  const [resendingIndex, setResendingIndex] = useState<number | null>(null);
  const [sendError, setSendError] = useState(false);
  const [manufacturers, setManufacturers] = useState(MANUFACTURERS);
  const [selectedEmailMap, setSelectedEmailMap] = useState<Record<string, string[]>>({});
  const [approvingIdx, setApprovingIdx] = useState<number | null>(null);

  useEffect(() => {
    if (request.status === 'Sent to Manufacturer' || request.status === 'Completed') {
      setRecords([
        {
          manufacturer: {
            id: 'm1',
            name: request.manufacturer.name,
            initials: getInitials(request.manufacturer.name),
            avatarColor: '#BFDBFE',
            specialty: request.manufacturer.specialty,
            location: request.manufacturer.location,
            verified: request.manufacturer.verified,
            status: 'Available' as const,
            avgResponseTime: '—',
            totalRequests: 0,
            completedRequests: 0,
            emails: [],
          },
          dateSent: request.date,
          stageIndex: request.status === 'Completed' ? PRODUCTION_STAGES.length - 1 : 0,
          responseStatus: request.status === 'Completed' ? 'Completed' : 'Pending',
          note: undefined,
        },
      ]);
    } else {
      setRecords([]);
    }
    setManufacturers(MANUFACTURERS);
  }, [request.id]);

  useEffect(() => {
    if (sentManufacturerIds && sentManufacturerIds.length > 0) {
      const newRecords: HandoffRecord[] = sentManufacturerIds.map((id) => {
        const mfg = MANUFACTURERS.find((m) => m.id === id);
        const hasQuote = MOCK_QUOTES[id];
        return {
          manufacturer: {
            id: mfg?.id || id,
            name: mfg?.name || 'Unknown Manufacturer',
            initials: getInitials(mfg?.name || 'Unknown'),
            avatarColor: mfg?.avatarColor || '#BFDBFE',
            specialty: mfg?.specialty || 'Custom Manufacturer',
            location: mfg?.location || '—',
            verified: mfg?.verified ?? false,
            status: (mfg?.status || 'Available'),
            avgResponseTime: mfg?.avgResponseTime || '—',
            totalRequests: mfg?.totalRequests || 0,
            completedRequests: mfg?.completedRequests || 0,
            emails: mfg?.emails || [],
          },
          dateSent: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          stageIndex: hasQuote ? 2 : 0,
          responseStatus: hasQuote ? 'QuoteReceived' : 'Pending',
          quote: hasQuote ? MOCK_QUOTES[id] : undefined,
          note: undefined,
        };
      });
      setRecords(newRecords);
    }
  }, [sentManufacturerIds?.join(',')]);

  const handleSend = () => {
    if (selectedIndices.length === 0) return;
    setSending(true);
    setSendError(false);

    setTimeout(() => {
      if (Math.random() > 0.97) {
        setSendError(true);
        setSending(false);
        return;
      }
      const newRecords: HandoffRecord[] = selectedIndices.map((idx) => {
        const mfg = manufacturers[idx];
        const hasQuote = MOCK_QUOTES[mfg.id];
        return {
          manufacturer: mfg,
          dateSent: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          stageIndex: hasQuote ? 2 : 0,
          responseStatus: hasQuote ? 'QuoteReceived' : 'Pending',
          quote: hasQuote ? MOCK_QUOTES[mfg.id] : undefined,
          note: sendNote.trim() || undefined,
        };
      });
      setRecords(newRecords);
      const target = ALL_REQUESTS.find((r) => r.id === request.id);
      if (target) {
        target.status = 'Sent to Manufacturer';
        target.manufacturer = {
          ...target.manufacturer,
          name: manufacturers[selectedIndices[0]].name,
          specialty: manufacturers[selectedIndices[0]].specialty,
          location: manufacturers[selectedIndices[0]].location,
          verified: manufacturers[selectedIndices[0]].verified,
        };
      }
      onStatusChange?.();
      setShowSendModal(false);
      setSending(false);
    }, 800);
  };

  const handleResend = (index: number) => {
    setResendingIndex(index);
    setTimeout(() => {
      setRecords((prev) => {
        const next = [...prev];
        next[index] = {
          ...next[index],
          dateSent: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        };
        return next;
      });
      setResendingIndex(null);
    }, 600);
  };

  const handleApproveQuote = (idx: number) => {
    setApprovingIdx(idx);
    setTimeout(() => {
      setRecords((prev) => {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          responseStatus: 'Approved',
          stageIndex: 3,
          approvedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        };
        return next;
      });
      setApprovingIdx(null);
    }, 700);
  };

  const handleRejectQuote = (idx: number) => {
    setRecords((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], responseStatus: 'Declined' };
      return next;
    });
  };

  const handleToggleManufacturer = (idx: number) => {
    const mfg = manufacturers[idx];
    setSelectedIndices((prev) => {
      const isNowSelected = !prev.includes(idx);
      if (isNowSelected) {
        setSelectedEmailMap((map) => ({
          ...map,
          [mfg.id]: mfg.emails?.map((e) => e.value) || [],
        }));
        return [...prev, idx];
      } else {
        setSelectedEmailMap((map) => {
          const next = { ...map };
          delete next[mfg.id];
          return next;
        });
        return prev.filter((i) => i !== idx);
      }
    });
  };

  const handleToggleManufacturerEmail = (mfgId: string, emailValue: string) => {
    setSelectedEmailMap((prev) => {
      const current = prev[mfgId] || [];
      const next = current.includes(emailValue)
        ? current.filter((e) => e !== emailValue)
        : [...current, emailValue];
      return { ...prev, [mfgId]: next };
    });
  };

  if (records.length === 0) {
    return (
      <>
        <div className="w-full flex flex-col items-center py-16 px-8">
          <div
            className="flex flex-col items-center text-center max-w-[400px] w-full rounded-[24px] px-10 py-12"
            style={{
              background: '#FFFFFF',
              boxShadow: '0 4px 24px rgba(0,0,0,0.04), 0 1px 4px rgba(0,0,0,0.03)',
              border: '1px solid rgba(0,0,0,0.05)',
            }}
          >
            <div
              className="w-14 h-14 flex items-center justify-center rounded-[14px] mb-5"
              style={{ backgroundColor: 'rgba(139,92,246,0.08)' }}
            >
              <i className="ri-building-4-line text-[24px] text-[#8B5CF6]"></i>
            </div>
            <h3 className="text-[17px] font-semibold text-[#1A1A1A] mb-2" style={{ fontFamily: 'Satoshi, sans-serif' }}>
              No design sent to manufacturer yet
            </h3>
            <p className="text-[13px] text-[#9CA3AF] leading-relaxed mb-6">
              Once a design is approved, send it to a manufacturer to begin production.
            </p>
            <button
              onClick={() => onGenerateDetailSheet?.()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-[10px] text-[13px] font-semibold text-white transition-all duration-150 cursor-pointer whitespace-nowrap hover:opacity-90 active:scale-[0.98]"
              style={{ backgroundColor: '#3B82F6', boxShadow: '0px 4px 14px rgba(59,130,246,0.28)' }}
            >
              <i className="ri-file-list-3-line text-[15px]"></i>
              Generate Detail Sheet
            </button>
            <p className="text-[11.5px] text-[#C4C4C4] mt-4">Review specifications before sending to manufacturers</p>
          </div>
        </div>
      </>
    );
  }

  const approvedRecord = records.find((r) => r.responseStatus === 'Approved' || r.responseStatus === 'InProduction' || r.responseStatus === 'Completed');

  return (
    <div className="flex gap-5">
      <div className="flex-1 min-w-0 flex flex-col gap-5">

        {/* Sent Manufacturers List */}
        <div
          className="rounded-[20px] p-6"
          style={{
            background: '#FFFFFF',
            boxShadow: '0px 2px 12px rgba(0,0,0,0.04), 0px 0px 1px rgba(0,0,0,0.06)',
            border: '1px solid rgba(0,0,0,0.04)',
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Manufacturers Contacted
            </h3>
            <span className="text-[11.5px] font-medium text-[#9CA3AF] px-2.5 py-1 rounded-full bg-[#F3F4F6]">
              {records.length} sent
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {records.map((record, idx) => {
              const rs = record.responseStatus;
              const isApproved = rs === 'Approved' || rs === 'InProduction' || rs === 'Completed';
              const hasQuote = !!record.quote;
              const isPending = rs === 'Pending' || rs === 'Viewed';
              const isDeclined = rs === 'Declined';

              const statusConfig = isApproved
                ? { bg: 'rgba(34,197,94,0.12)', text: '#16A34A', dot: '#22C55E', label: rs === 'Completed' ? 'Completed' : 'Approved' }
                : hasQuote
                  ? { bg: 'rgba(59,130,246,0.12)', text: '#2563EB', dot: '#3B82F6', label: 'Quote Received' }
                  : isDeclined
                    ? { bg: 'rgba(239,68,68,0.10)', text: '#DC2626', dot: '#EF4444', label: 'Declined' }
                    : { bg: 'rgba(245,158,11,0.12)', text: '#D97706', dot: '#F59E0B', label: rs === 'Viewed' ? 'Viewed' : 'Pending Response' };

              return (
                <div
                  key={record.manufacturer.name + idx}
                  className="rounded-[14px] border transition-all"
                  style={{
                    border: isApproved ? '1.5px solid rgba(34,197,94,0.25)' : hasQuote ? '1.5px solid rgba(59,130,246,0.20)' : '1px solid rgba(0,0,0,0.05)',
                    backgroundColor: isApproved ? 'rgba(240,253,244,0.6)' : hasQuote ? 'rgba(239,246,255,0.6)' : '#FAFAF8',
                  }}
                >
                  {/* Manufacturer Row */}
                  <div className="flex items-center gap-3.5 p-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-[12px] font-bold text-white flex-shrink-0"
                      style={{ backgroundColor: record.manufacturer.avatarColor || '#8B5CF6' }}
                    >
                      {record.manufacturer.initials || getInitials(record.manufacturer.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-[13.5px] font-semibold text-[#1A1A1A]">{record.manufacturer.name}</p>
                        {record.manufacturer.verified && (
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-[rgba(34,197,94,0.10)] text-[#16A34A]">Verified</span>
                        )}
                      </div>
                      <p className="text-[11.5px] text-[#9CA3AF] mt-0.5">
                        {record.manufacturer.specialty} · {record.manufacturer.location}
                      </p>
                      <p className="text-[11px] text-[#C4C4C4] mt-0.5">Sent {record.dateSent}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <div
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold"
                        style={{ backgroundColor: statusConfig.bg, color: statusConfig.text }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: statusConfig.dot }} />
                        {statusConfig.label}
                      </div>
                      {isApproved && (
                        <div className="flex items-center gap-1 px-2.5 py-1 rounded-[8px] text-[11px] font-medium text-[#16A34A] bg-green-50">
                          <span className="w-3.5 h-3.5 flex items-center justify-center">
                            <i className="ri-checkbox-circle-line text-[12px]"></i>
                          </span>
                          In Production
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Inline Quote Section */}
                  {hasQuote && record.quote && (
                    <div
                      className="mx-4 mb-4 rounded-[12px] overflow-hidden"
                      style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(59,130,246,0.12)', borderLeft: '3px solid #3B82F6' }}
                    >
                      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-4 h-4 flex items-center justify-center">
                            <i className="ri-file-list-3-line text-[14px] text-[#3B82F6]"></i>
                          </span>
                          <p className="text-[12px] font-semibold text-[#1A1A1A]">Quotation</p>
                        </div>
                        <p className="text-[11px] text-[#9CA3AF]">{record.quote.receivedAt}</p>
                      </div>

                      <div className="px-4 pb-3 flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 rounded-[10px] px-3 py-2" style={{ backgroundColor: '#F0F9FF', border: '1px solid rgba(59,130,246,0.10)' }}>
                            <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-0.5">Quoted Price</p>
                            <p className="text-[16px] font-bold text-[#1A1A1A]">${record.quote.amount} <span className="text-[11px] font-medium text-[#9CA3AF]">{record.quote.currency}</span></p>
                          </div>
                          <div className="flex-1 rounded-[10px] px-3 py-2" style={{ backgroundColor: '#F0FDF4', border: '1px solid rgba(34,197,94,0.10)' }}>
                            <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-0.5">Est. Delivery</p>
                            <p className="text-[16px] font-bold text-[#1A1A1A]">{record.quote.deliveryDays} <span className="text-[11px] font-medium text-[#9CA3AF]">days</span></p>
                          </div>
                        </div>

                        {record.quote.notes && (
                          <div className="rounded-[10px] px-3 py-2.5" style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.04)' }}>
                            <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1">Manufacturer Notes</p>
                            <p className="text-[12.5px] text-[#374151] leading-relaxed">{record.quote.notes}</p>
                          </div>
                        )}

                        {rs === 'QuoteReceived' && (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleApproveQuote(idx)}
                              disabled={approvingIdx === idx}
                              className="flex-1 flex items-center justify-center gap-2 py-2 rounded-[10px] text-[12.5px] font-semibold text-white transition-all cursor-pointer hover:opacity-90 disabled:opacity-60"
                              style={{ background: 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)', boxShadow: '0 4px 14px rgba(22,163,74,0.25)' }}
                            >
                              {approvingIdx === idx ? (
                                <>
                                  <span className="w-4 h-4 flex items-center justify-center">
                                    <i className="ri-loader-4-line text-[14px] animate-spin"></i>
                                  </span>
                                  Approving...
                                </>
                              ) : (
                                <>
                                  <span className="w-4 h-4 flex items-center justify-center">
                                    <i className="ri-checkbox-circle-line text-[14px]"></i>
                                  </span>
                                  Approve Quote
                                </>
                              )}
                            </button>
                            <button
                              onClick={() => handleRejectQuote(idx)}
                              disabled={approvingIdx === idx}
                              className="flex items-center justify-center gap-2 px-4 py-2 rounded-[10px] text-[12.5px] font-semibold text-[#DC2626] transition-all cursor-pointer hover:bg-red-50 border border-red-200 disabled:opacity-40 whitespace-nowrap"
                            >
                              <span className="w-4 h-4 flex items-center justify-center">
                                <i className="ri-close-circle-line text-[14px]"></i>
                              </span>
                              Reject Quote
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Resend / Update actions */}
          <div className="flex items-center gap-2 mt-4 pt-4" style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}>
            <button
              onClick={() => handleResend(0)}
              disabled={resendingIndex !== null}
              className="flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-[12.5px] font-medium text-[#6B7280] transition-all cursor-pointer whitespace-nowrap hover:bg-[#F3F4F6] disabled:opacity-50 border border-transparent hover:border-black/[0.04]"
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <i className={`${resendingIndex === 0 ? 'ri-loader-4-line animate-spin' : 'ri-refresh-line'} text-[13px]`}></i>
              </span>
              {resendingIndex === 0 ? 'Resending...' : 'Resend All'}
            </button>
            <button
              onClick={onGoToDesign}
              className="flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-[12.5px] font-medium text-[#8B5CF6] transition-all cursor-pointer whitespace-nowrap hover:bg-purple-50 border border-transparent hover:border-purple-100"
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-pencil-line text-[13px]"></i>
              </span>
              Update Design
            </button>
          </div>
        </div>

        {/* Approved Manufacturer Details + Timeline — only shown after approval */}
        {approvedRecord && (
          <>
            {/* Manufacturer Detail Card */}
            <div
              className="rounded-[20px] p-6"
              style={{
                background: '#FFFFFF',
                boxShadow: '0px 2px 12px rgba(0,0,0,0.04), 0px 0px 1px rgba(0,0,0,0.06)',
                border: '1px solid rgba(0,0,0,0.04)',
              }}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-[15px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
                  Approved Manufacturer
                </h3>
                <div
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold"
                  style={{
                    backgroundColor: approvedRecord.responseStatus === 'Completed' ? 'rgba(34,197,94,0.12)' : 'rgba(59,130,246,0.12)',
                    color: approvedRecord.responseStatus === 'Completed' ? '#16A34A' : '#2563EB',
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: approvedRecord.responseStatus === 'Completed' ? '#22C55E' : '#3B82F6' }}
                  />
                  {approvedRecord.responseStatus === 'Completed' ? 'Completed' : PRODUCTION_STAGES[approvedRecord.stageIndex]?.label}
                </div>
              </div>

              <div className="flex items-start gap-4 mb-5">
                <div
                  className="w-12 h-12 rounded-[12px] flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: 'rgba(139,92,246,0.08)' }}
                >
                  <i className="ri-hammer-line text-[20px] text-[#8B5CF6]"></i>
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-[#1A1A1A]">{approvedRecord.manufacturer.name}</p>
                  <p className="text-[12.5px] text-[#9CA3AF] mt-0.5">{approvedRecord.manufacturer.specialty}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[11.5px] text-[#C4C4C4]">{approvedRecord.manufacturer.location}</span>
                    <span className="w-1 h-1 rounded-full bg-[#D1D5DB]" />
                    <span
                      className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                      style={
                        approvedRecord.manufacturer.verified
                          ? { backgroundColor: 'rgba(34,197,94,0.10)', color: '#16A34A' }
                          : { backgroundColor: 'rgba(239,68,68,0.10)', color: '#DC2626' }
                      }
                    >
                      {approvedRecord.manufacturer.verified ? 'Verified' : 'Unverified'}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#C4C4C4] mt-1">Sent on {approvedRecord.dateSent}</p>
                  {approvedRecord.approvedAt && (
                    <p className="text-[11.5px] text-[#16A34A] mt-0.5">Approved on {approvedRecord.approvedAt}</p>
                  )}
                </div>
              </div>

              {approvedRecord.quote && (
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="rounded-[12px] px-4 py-3" style={{ backgroundColor: '#F0FDF4', border: '1px solid rgba(34,197,94,0.12)' }}>
                    <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-0.5">Approved Quote</p>
                    <p className="text-[16px] font-bold text-[#1A1A1A]">${approvedRecord.quote.amount}</p>
                    <p className="text-[10.5px] text-[#9CA3AF]">{approvedRecord.quote.currency}</p>
                  </div>
                  <div className="rounded-[12px] px-4 py-3" style={{ backgroundColor: '#F0F9FF', border: '1px solid rgba(59,130,246,0.10)' }}>
                    <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-0.5">Est. Delivery</p>
                    <p className="text-[16px] font-bold text-[#1A1A1A]">{approvedRecord.quote.deliveryDays} days</p>
                    <p className="text-[10.5px] text-[#9CA3AF]">business days</p>
                  </div>
                </div>
              )}

              {approvedRecord.note && (
                <div
                  className="rounded-[12px] px-4 py-3 mb-5"
                  style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.04)' }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1">Your Note</p>
                  <p className="text-[13px] text-[#374151] leading-relaxed">{approvedRecord.note}</p>
                </div>
              )}

              <div className="flex items-center gap-2 px-4 py-3 rounded-[12px] bg-[#F0FDF4] border border-[#BBF7D0]">
                <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                  <i className="ri-checkbox-circle-line text-[14px] text-[#16A34A]"></i>
                </span>
                <p className="text-[12.5px] text-[#15803D]">
                  Quotation approved. Production has been initiated with this manufacturer.
                </p>
              </div>
            </div>

            {/* Production Timeline */}
            <div
              className="rounded-[20px] p-6"
              style={{
                background: '#FFFFFF',
                boxShadow: '0px 2px 12px rgba(0,0,0,0.04), 0px 0px 1px rgba(0,0,0,0.06)',
                border: '1px solid rgba(0,0,0,0.04)',
              }}
            >
              <h3 className="text-[14px] font-semibold text-[#1A1A1A] mb-4" style={{ fontFamily: 'Satoshi, sans-serif' }}>
                Production Timeline
              </h3>
              <div className="flex flex-col gap-0">
                {PRODUCTION_STAGES.map((stage, sIdx) => {
                  const isDone = sIdx <= approvedRecord.stageIndex;
                  const isCurrent = sIdx === approvedRecord.stageIndex;
                  const isLast = sIdx === PRODUCTION_STAGES.length - 1;
                  return (
                    <div key={stage.key} className="flex items-start gap-3">
                      <div className="flex flex-col items-center flex-shrink-0">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-300 ${isDone ? 'bg-[#6366F1]' : 'bg-[#E5E7EB]'}`}
                        >
                          {isDone ? (
                            <i className="ri-check-line text-[12px] text-white"></i>
                          ) : (
                            <span className="w-2 h-2 rounded-full bg-[#D1D5DB]" />
                          )}
                        </div>
                        {!isLast && (
                          <div
                            className={`w-px flex-1 min-h-[28px] transition-colors duration-300 ${sIdx < approvedRecord.stageIndex ? 'bg-[#6366F1]' : 'bg-[#E5E7EB]'}`}
                          />
                        )}
                      </div>
                      <div className="pb-4 pt-0.5">
                        <p className={`text-[13px] font-medium transition-colors duration-300 ${isCurrent ? 'text-[#1A1A1A]' : isDone ? 'text-[#6B7280]' : 'text-[#C4C4C4]'}`}>
                          {stage.label}
                        </p>
                        {isCurrent && <p className="text-[11px] text-[#9CA3AF] mt-0.5">Current stage</p>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Simulation Panel */}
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
            Simulate Manufacturer
          </p>
          <p className="text-[12px] text-[#9CA3AF] mb-4 leading-relaxed">
            Simulate manufacturer responses to preview each status.
          </p>

          <div className="flex flex-col gap-1.5">
            {(['Pending', 'Viewed', 'QuoteReceived', 'Declined'] as MfgResponseStatus[]).map((rs) => {
              const active = records[0]?.responseStatus === rs && !['Approved','InProduction','Completed'].includes(records[0]?.responseStatus);
              const labels: Record<string, string> = { Pending: 'Pending Response', Viewed: 'Viewed', QuoteReceived: 'Quote Received', Declined: 'Declined' };
              return (
                <button
                  key={rs}
                  onClick={() => {
                    setRecords((prev) => {
                      const next = [...prev];
                      if (next[0]) {
                        next[0] = {
                          ...next[0],
                          responseStatus: rs,
                          stageIndex: rs === 'QuoteReceived' ? 2 : rs === 'Viewed' ? 1 : 0,
                          quote: rs === 'QuoteReceived' ? (MOCK_QUOTES[next[0].manufacturer.id] ?? MOCK_QUOTES['m1']) : undefined,
                        };
                      }
                      return next;
                    });

                  }}
                  className={`w-full text-left px-3 py-2 rounded-[10px] text-[12px] font-medium transition-all cursor-pointer ${active ? 'bg-[#6366F1] text-white' : 'text-[#6B7280] hover:bg-[#F3F4F6]'}`}
                >
                  <span className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-white' : 'bg-[#D1D5DB]'}`} />
                    {labels[rs]}
                  </span>
                </button>
              );
            })}

            {approvedRecord && (
              <>
                <div className="my-1 border-t border-[#E5E7EB]" />
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#C4C4C4] px-1 mb-0.5">Production Stages</p>
                {PRODUCTION_STAGES.slice(3).map((stage, i) => {
                  const sIdx = i + 3;
                  const active = approvedRecord.stageIndex === sIdx;
                  return (
                    <button
                      key={stage.key}
                      onClick={() => {
                        setRecords((prev) => {
                          const next = [...prev];
                          const aIdx = next.findIndex((r) => r.responseStatus === 'Approved' || r.responseStatus === 'InProduction' || r.responseStatus === 'Completed');
                          if (aIdx !== -1) {
                            next[aIdx] = {
                              ...next[aIdx],
                              stageIndex: sIdx,
                              responseStatus: sIdx === PRODUCTION_STAGES.length - 1 ? 'Completed' : 'Approved',
                            };
                          }
                          return next;
                        });
                        const target = ALL_REQUESTS.find((r) => r.id === request.id);
                        if (target) {
                          target.status = sIdx === PRODUCTION_STAGES.length - 1 ? 'Completed' : 'Sent to Manufacturer';
                        }
                        onStatusChange?.();
                      }}
                      className={`w-full text-left px-3 py-2 rounded-[10px] text-[12px] font-medium transition-all cursor-pointer ${active ? 'bg-[#6366F1] text-white' : 'text-[#6B7280] hover:bg-[#F3F4F6]'}`}
                    >
                      <span className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-white' : 'bg-[#D1D5DB]'}`} />
                        {stage.label}
                      </span>
                    </button>
                  );
                })}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface NewMfgForm {
  name: string;
  emails: { label: string; value: string }[];
  phone: string;
  location: string;
}

function SendToManufacturerModal({
  selectedIndices,
  onToggle,
  selectedEmailMap,
  onToggleEmail,
  note,
  onNoteChange,
  onClose,
  onSend,
  sending,
  error,
  manufacturers,
  onAddManufacturer,
}: {
  selectedIndices: number[];
  onToggle: (index: number) => void;
  selectedEmailMap: Record<string, string[]>;
  onToggleEmail: (mfgId: string, emailValue: string) => void;
  note: string;
  onNoteChange: (v: string) => void;
  onClose: () => void;
  onSend: () => void;
  sending: boolean;
  error: boolean;
  manufacturers: typeof MANUFACTURERS;
  onAddManufacturer: (m: typeof MANUFACTURERS[number]) => void;
}) {
  const [search, setSearch] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMfg, setNewMfg] = useState<NewMfgForm>({ name: '', emails: [{ label: '', value: '' }], phone: '', location: '' });
  const [addError, setAddError] = useState(false);

  const filtered = useMemo(() => {
    if (!search.trim()) return manufacturers;
    const q = search.toLowerCase();
    return manufacturers.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.specialty.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q) ||
        m.emails?.some(
          (e) =>
            e.value.toLowerCase().includes(q) ||
            e.label.toLowerCase().includes(q)
        )
    );
  }, [search, manufacturers]);

  const handleAddAndSelect = () => {
    if (!newMfg.name.trim()) { setAddError(true); return; }
    const initials = newMfg.name.trim().split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
    const validEmails = newMfg.emails.filter((em) => em.value.trim());
    const newEntry = {
      id: `custom-${Date.now()}`,
      name: newMfg.name.trim(),
      initials,
      avatarColor: '#C7D2FE',
      specialty: 'Custom Manufacturer',
      location: newMfg.location.trim() || '—',
      verified: false,
      status: 'Available' as const,
      avgResponseTime: '—',
      totalRequests: 0,
      completedRequests: 0,
      emails: validEmails,
    };
    onAddManufacturer(newEntry);
    setNewMfg({ name: '', emails: [{ label: '', value: '' }], phone: '', location: '' });
    setShowAddForm(false);
    setAddError(false);
    setSearch('');
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/25 backdrop-blur-[2px]" onClick={onClose} />
      <div
        className="relative w-full max-w-[480px] mx-4 rounded-[20px] overflow-hidden flex flex-col max-h-[85vh]"
        style={{
          backgroundColor: '#FFFFFF',
          boxShadow: '0px 24px 64px rgba(0,0,0,0.14), 0px 4px 16px rgba(0,0,0,0.06)',
          border: '1px solid rgba(0,0,0,0.06)',
          animation: 'fadeUp 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 pt-6 pb-4 flex-shrink-0">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 flex items-center justify-center rounded-[10px]" style={{ backgroundColor: 'rgba(139,92,246,0.10)' }}>
                <i className="ri-send-plane-line text-[15px] text-[#8B5CF6]"></i>
              </div>
              <h3 className="text-[15px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
                Send to Manufacturer
              </h3>
            </div>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#F3F4F6] transition-colors cursor-pointer">
              <i className="ri-close-line text-[18px] text-[#9CA3AF]"></i>
            </button>
          </div>
        </div>

        <div className="px-6 pb-3 flex-shrink-0">
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
              <i className="ri-search-line text-[14px] text-[#BDBDBD]"></i>
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, specialty, or location..."
              className="w-full pl-10 pr-4 py-2.5 rounded-[12px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none"
              style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-2">
          <div className="flex flex-col gap-2.5">
            {filtered.length === 0 && (
              <div className="py-8 text-center">
                <p className="text-[13px] text-[#9CA3AF]">No manufacturers found</p>
              </div>
            )}
            {filtered.map((m, i) => {
              const isSelected = selectedIndices.includes(i);
              const badge = statusBadgeMap[m.status] ?? statusBadgeMap['Available'];
              const hasMultipleEmails = (m.emails?.length ?? 0) > 1;
              const selectedEmails = selectedEmailMap?.[m.id] || [];
              return (
                <div key={m.id} className="flex flex-col">
                  <button
                    onClick={() => onToggle(i)}
                    className={`w-full text-left rounded-[14px] p-4 transition-all cursor-pointer ${isSelected ? 'bg-blue-50 border border-blue-200' : 'bg-[#FAFAF8] border border-transparent hover:border-black/[0.06]'}`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className="w-11 h-11 rounded-full flex items-center justify-center text-[13px] font-bold text-white flex-shrink-0"
                        style={{ backgroundColor: m.avatarColor || '#8B5CF6' }}
                      >
                        {m.initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                          <p className="text-[13.5px] font-semibold text-[#1A1A1A]">{m.name}</p>
                          <div
                            className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10.5px] font-semibold"
                            style={{ backgroundColor: badge.bg, color: badge.text }}
                          >
                            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: badge.dot }} />
                            {m.status}
                          </div>
                        </div>
                        <p className="text-[11.5px] text-[#9CA3AF] mb-1.5">{m.specialty} · {m.location}</p>
                        <div className="flex items-center gap-3 text-[11px] text-[#9CA3AF]">
                          <span className="flex items-center gap-1"><i className="ri-time-line text-[11px]"></i>{m.avgResponseTime}</span>
                          <span className="flex items-center gap-1"><i className="ri-briefcase-line text-[11px]"></i>{m.totalRequests} requests</span>
                          <span className="flex items-center gap-1"><i className="ri-check-double-line text-[11px]"></i>{m.completedRequests} completed</span>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${isSelected ? 'border-[#8B5CF6] bg-[#8B5CF6]' : 'border-[#D1D5DB]'}`}>
                        {isSelected && <i className="ri-check-line text-[12px] text-white"></i>}
                      </div>
                    </div>
                  </button>

                  {isSelected && hasMultipleEmails && (
                    <div className="ml-[54px] mt-1.5 mb-1 flex flex-col gap-1.5">
                      {m.emails && m.emails.map((em) => {
                        const emailSelected = selectedEmails.includes(em.value);
                        return (
                          <label
                            key={em.value}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-[10px] cursor-pointer select-none transition-colors"
                            style={{
                              backgroundColor: emailSelected
                                ? 'rgba(139,92,246,0.06)'
                                : 'transparent',
                              border: emailSelected
                                ? '1px solid rgba(139,92,246,0.12)'
                                : '1px solid transparent',
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleEmail(m.id, em.value);
                            }}
                          >
                            <div
                              className={`w-[16px] h-[16px] rounded-[5px] flex items-center justify-center flex-shrink-0 transition-colors ${
                                emailSelected
                                  ? 'bg-[#8B5CF6]'
                                  : 'bg-white border border-[#D1D5DB]'
                              }`}
                            >
                              {emailSelected && (
                                <i className="ri-check-line text-[11px] text-white" />
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 min-w-0">
                              {em.label && (
                                <span
                                  className="text-[10px] font-medium px-1.5 py-0.5 rounded-md flex-shrink-0"
                                  style={{
                                    backgroundColor: 'rgba(107,114,128,0.08)',
                                    color: '#6B7280',
                                  }}
                                >
                                  {em.label}
                                </span>
                              )}
                              <span className="text-[12px] text-[#374151] truncate">
                                {em.value}
                              </span>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="px-6 pb-3 flex-shrink-0">
          <button
            onClick={() => { setShowAddForm((v) => !v); setAddError(false); }}
            className="flex items-center gap-1.5 w-full justify-center py-2.5 rounded-[10px] text-[12.5px] font-medium text-[#8B5CF6] hover:bg-purple-50 transition-colors cursor-pointer border border-dashed border-purple-200"
          >
            <span className="w-4 h-4 flex items-center justify-center">
              <i className={`${showAddForm ? 'ri-subtract-line' : 'ri-add-line'} text-[14px]`}></i>
            </span>
            {showAddForm ? 'Cancel' : 'Add New Manufacturer'}
          </button>

          {showAddForm && (
            <div className="mt-3 rounded-[14px] p-4 flex flex-col gap-3" style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(139,92,246,0.12)' }}>
              <div className="flex flex-col gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">
                    Manufacturer Name <span className="text-[#EF4444]">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. ArtisanGold Co."
                    value={newMfg.name}
                    onChange={(e) => { setNewMfg({ ...newMfg, name: e.target.value }); setAddError(false); }}
                    className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none"
                    style={{ backgroundColor: '#FFFFFF', border: `1px solid ${addError && !newMfg.name.trim() ? '#EF4444' : 'rgba(0,0,0,0.06)'}` }}
                  />
                  {addError && !newMfg.name.trim() && <p className="text-[11px] text-[#EF4444] mt-0.5">Name is required</p>}
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Email Addresses</label>
                    <button
                      type="button"
                      onClick={() =>
                        setNewMfg({
                          ...newMfg,
                          emails: [...newMfg.emails, { label: '', value: '' }],
                        })
                      }
                      className="text-[11px] font-medium text-[#8B5CF6] hover:text-purple-600 transition-colors cursor-pointer"
                    >
                      + Add another
                    </button>
                  </div>
                  {newMfg.emails.map((em, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={em.label}
                        onChange={(e) => {
                          const next = [...newMfg.emails];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setNewMfg({ ...newMfg, emails: next });
                        }}
                        placeholder="Label (e.g. Work)"
                        className="w-[140px] flex-shrink-0 px-3 py-2.5 rounded-[10px] text-[12px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none"
                        style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.06)' }}
                      />
                      <input
                        type="email"
                        value={em.value}
                        onChange={(e) => {
                          const next = [...newMfg.emails];
                          next[idx] = { ...next[idx], value: e.target.value };
                          setNewMfg({ ...newMfg, emails: next });
                        }}
                        placeholder="Email address *"
                        className="flex-1 px-4 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none"
                        style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.06)' }}
                      />
                      {newMfg.emails.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const next = newMfg.emails.filter((_, i) => i !== idx);
                            setNewMfg({ ...newMfg, emails: next });
                          }}
                          className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-red-50 transition-colors cursor-pointer flex-shrink-0"
                        >
                          <i className="ri-close-line text-[14px] text-[#9CA3AF] hover:text-red-500" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Contact Number</label>
                  <input type="tel" placeholder="e.g. +39 02 1234 5678" value={newMfg.phone} onChange={(e) => setNewMfg({ ...newMfg, phone: e.target.value })} className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none" style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.06)' }} />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">
                    Location <span className="normal-case font-normal text-[#C4BDB6]">(optional)</span>
                  </label>
                  <input type="text" placeholder="e.g. Milan, Italy" value={newMfg.location} onChange={(e) => setNewMfg({ ...newMfg, location: e.target.value })} className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none" style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.06)' }} />
                </div>
              </div>
              <button
                onClick={handleAddAndSelect}
                className="w-full py-3 rounded-[12px] text-[13px] font-semibold text-white cursor-pointer hover:opacity-90 transition-opacity"
                style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%)', boxShadow: '0 4px 16px rgba(139,92,246,0.28)' }}
              >
                Add & Select Manufacturer
              </button>
            </div>
          )}
        </div>

        <div className="px-6 pb-3 flex-shrink-0">
          <label className="block text-[12px] font-semibold text-[#6B7280] mb-1.5">
            Note <span className="text-[#C4C4C4] font-normal">(optional)</span>
          </label>
          <textarea
            value={note}
            onChange={(e) => onNoteChange(e.target.value)}
            placeholder="Add production instructions..."
            rows={2}
            className="w-full px-4 py-2.5 rounded-[12px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none resize-none"
            style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
          />
        </div>

        {error && (
          <div className="flex items-start gap-2 p-3 rounded-[10px] bg-[#FEF2F2] border border-[#FECACA] mb-2 mx-6 flex-shrink-0">
            <span className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
              <i className="ri-error-warning-line text-[14px] text-[#EF4444]"></i>
            </span>
            <div>
              <p className="text-[12.5px] font-medium text-[#B91C1C]">Failed to send request.</p>
              <p className="text-[11.5px] text-[#DC2626] mt-0.5">Please try again.</p>
            </div>
          </div>
        )}

        <div className="px-6 py-4 flex-shrink-0 flex items-center justify-between" style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}>
          <span className="text-[12.5px] text-[#9CA3AF]">
            {selectedIndices.length} manufacturer{selectedIndices.length !== 1 ? 's' : ''} selected
          </span>
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="px-4 py-2.5 rounded-[10px] text-[13px] font-medium text-[#6B7280] hover:bg-[#F3F4F6] transition-colors cursor-pointer whitespace-nowrap">
              Cancel
            </button>
            <button
              onClick={onSend}
              disabled={sending || selectedIndices.length === 0 || selectedIndices.some((idx) => {
                const mfg = manufacturers[idx];
                return ((selectedEmailMap[mfg.id])?.length ?? 0) === 0;
              })}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-[10px] text-[13px] font-semibold text-white transition-all cursor-pointer whitespace-nowrap disabled:opacity-40"
              style={{ backgroundColor: '#8B5CF6' }}
            >
              {sending ? (
                <span className="w-4 h-4 flex items-center justify-center"><i className="ri-loader-4-line text-[14px] animate-spin"></i></span>
              ) : (
                <span className="w-4 h-4 flex items-center justify-center"><i className="ri-send-plane-line text-[13px]"></i></span>
              )}
              {sending ? 'Sending...' : 'Send Design'}
            </button>
          </div>
        </div>

        <style jsx>{`
          @keyframes fadeUp {
            from { transform: translateY(12px); opacity: 0.8; }
            to { transform: translateY(0); opacity: 1; }
          }
        `}</style>
      </div>
    </div>
  );
}