'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import TopBar from '@/components/TopBar';
import RequestListPanel from '@/components/workspace/RequestListPanel';
import RequestContextBar from '@/components/workspace/RequestContextBar';
import WorkspaceTabs from '@/components/workspace/WorkspaceTabs';
import RenderCard from '@/components/workspace/RenderCard';
import ActionBar from '@/components/workspace/ActionBar';
import DraftHistory from '@/components/workspace/DraftHistory';
import CustomerApprovalPanel from '@/components/workspace/CustomerApprovalPanel';
import ManufacturerHandoffPanel from '@/components/workspace/ManufacturerHandoffPanel';
import RefinePromptModal from '@/components/workspace/RefinePromptModal';
import PromptSection from '@/components/workspace/PromptSection';
import DetailSheetModal from '@/components/workspace/DetailSheetModal';
import DetailSheetForm from '@/components/workspace/DetailSheetForm';
import ShareCustomerModal from '@/components/workspace/ShareCustomerModal';

import { ALL_REQUESTS, Draft } from '@/lib/requestsData';
import { MANUFACTURERS } from '@/lib/manufacturersData';

const extraDraftImages = [
  'https://readdy.ai/api/search-image?query=luxury%20jewelry%20refined%20version%20updated%20design%20on%20soft%20warm%20beige%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=extra_d1&orientation=squarish',
  'https://readdy.ai/api/search-image?query=luxury%20jewelry%20enhanced%20version%20with%20extra%20detail%20on%20soft%20warm%20beige%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=extra_d2&orientation=squarish',
  'https://readdy.ai/api/search-image?query=luxury%20jewelry%20latest%20iteration%20polished%20design%20on%20soft%20warm%20beige%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=extra_d3&orientation=squarish',
];

function RequestsWorkspaceInner() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState('Design');
  const [activeRequestId, setActiveRequestId] = useState('JCJ-136');
  const [refreshTick, setRefreshTick] = useState(0);
  const [listCollapsed, setListCollapsed] = useState(false);

  useEffect(() => {
    const id = searchParams.get('id');
    const tab = searchParams.get('tab');
    if (id && ALL_REQUESTS.find((r) => r.id === id)) {
      setActiveRequestId(id);
    }
    if (tab && ['Design', 'Customer', 'Manufacturer'].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);
  const [showRefine, setShowRefine] = useState(false);
  const [showDetailSheet, setShowDetailSheet] = useState(false);
  const [showDetailSheetForm, setShowDetailSheetForm] = useState(false);
  const [showShareCustomer, setShowShareCustomer] = useState(false);
  const [showMfgToast, setShowMfgToast] = useState(false);
  const [sentManufacturerIds, setSentManufacturerIds] = useState<string[]>([]);
  const [archiveConfirm, setArchiveConfirm] = useState<{ type: 'request' | 'version'; draft?: Draft } | null>(null);

  const [draftOverrides, setDraftOverrides] = useState<Record<string, Draft[]>>();

  const activeRequest = useMemo(
    () => ALL_REQUESTS.find((r) => r.id === activeRequestId) ?? ALL_REQUESTS[0],
    [activeRequestId, refreshTick]
  );

  const activeDrafts = draftOverrides?.[activeRequestId] ?? activeRequest.drafts;

  const handleSelectRequest = (id: string) => {
    setActiveRequestId(id);
    setActiveTab('Design');
  };

  const handleRefineSubmit = (prompt: string) => {
    const current = draftOverrides?.[activeRequestId] ?? activeRequest.drafts;
    const nextVersion = current.length + 1;
    const imgIndex = (current.length - activeRequest.drafts.length) % extraDraftImages.length;
    const newDraft: Draft = {
      version: `V${nextVersion}`,
      label: prompt.length > 20 ? prompt.slice(0, 20) + '…' : prompt,
      image: extraDraftImages[Math.max(0, imgIndex)],
      timestamp: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }),
      isCurrent: true,
    };
    setDraftOverrides((prev) => ({
      ...prev,
      [activeRequestId]: current.map((d) => ({ ...d, isCurrent: false })).concat(newDraft),
    }));
  };

  const handleSwitchVersion = (version: string) => {
    const current = draftOverrides?.[activeRequestId] ?? activeRequest.drafts;
    setDraftOverrides((prev) => ({
      ...prev,
      [activeRequestId]: current.map((d) => ({ ...d, isCurrent: d.version === version })),
    }));
  };

  const handleRenderingComplete = () => {
    const target = ALL_REQUESTS.find((r) => r.id === activeRequestId);
    if (target) {
      target.status = 'Ready for Review';
    }
    setRefreshTick((t) => t + 1);
  };

  const handleArchiveRequest = () => {
    setArchiveConfirm({ type: 'request' });
  };

  const executeArchiveRequest = () => {
    const entry = {
      id: activeRequest.id,
      type: activeRequest.type,
      customer: activeRequest.customer.name,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      reason: 'Manually archived',
    };
    const existing = JSON.parse(localStorage.getItem('archivedRequests') || '[]');
    if (!existing.find((r: any) => r.id === entry.id)) {
      localStorage.setItem('archivedRequests', JSON.stringify([entry, ...existing]));
    }
    const target = ALL_REQUESTS.find((r) => r.id === activeRequestId);
    if (target) {
      target.status = 'Completed';
    }
    setRefreshTick((t) => t + 1);
    setArchiveConfirm(null);
  };

  const handleArchiveVersion = (draft: Draft) => {
    setArchiveConfirm({ type: 'version', draft });
  };

  const executeArchiveVersion = () => {
    if (archiveConfirm?.type !== 'version' || !archiveConfirm.draft) return;
    const draft = archiveConfirm.draft;
    const entry = {
      id: `${activeRequestId}-${draft.version}`,
      label: `${activeRequest.type} ${draft.version}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      image: draft.image,
    };
    const existing = JSON.parse(localStorage.getItem('archivedVersions') || '[]');
    if (!existing.find((v: any) => v.id === entry.id)) {
      localStorage.setItem('archivedVersions', JSON.stringify([entry, ...existing]));
    }
    setArchiveConfirm(null);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F0F2F4' }}>
      <TopBar />

      {showDetailSheet && (
        <DetailSheetModal
          request={activeRequest}
          onClose={() => setShowDetailSheet(false)}
        />
      )}
      {showDetailSheetForm && (
        <DetailSheetForm
          request={activeRequest}
          onClose={() => setShowDetailSheetForm(false)}
          onSubmit={(data, manufacturerIds) => {
            setShowDetailSheetForm(false);
            setSentManufacturerIds(manufacturerIds);
            const target = ALL_REQUESTS.find((r) => r.id === activeRequestId);
            const selectedMfg = MANUFACTURERS.find((m) => m.id === manufacturerIds[0]);
            if (target) {
              target.status = 'Sent to Manufacturer';
              target.manufacturer = {
                ...target.manufacturer,
                name: selectedMfg?.name || target.manufacturer?.name || 'Selected Manufacturer',
              };
            }
            setRefreshTick((t) => t + 1);
            setShowMfgToast(true);
            setTimeout(() => {
              setShowMfgToast(false);
            }, 2200);
          }}
          onSaveDraft={() => {
            // draft saved — no status change
          }}
        />
      )}
      {showShareCustomer && (
        <ShareCustomerModal
          request={activeRequest}
          onClose={() => setShowShareCustomer(false)}
          onStatusChange={() => setRefreshTick(t => t + 1)}
        />
      )}

      {archiveConfirm && (
        <div className="fixed inset-0 z-[99] flex items-center justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.30)' }}
          onClick={() => setArchiveConfirm(null)}
        >
          <div
            className="rounded-[18px] p-6 w-[360px]"
            style={{
              backgroundColor: '#FFFFFF',
              boxShadow: '0px 16px 48px rgba(0,0,0,0.18), 0px 4px 12px rgba(0,0,0,0.08)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-9 h-9 flex items-center justify-center rounded-xl flex-shrink-0" style={{ background: 'rgba(245,158,11,0.10)' }}>
                <i className="ri-archive-line text-[16px]" style={{ color: '#F59E0B' }}></i>
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
                  {archiveConfirm.type === 'request' ? 'Archive this request?' : 'Archive this version?'}
                </h3>
                <p className="text-[12.5px] text-[#9CA3AF] mt-1">
                  {archiveConfirm.type === 'request'
                    ? `Request ${activeRequest.id} will be moved to the Analytics archive.`
                    : `${activeRequest.type} ${archiveConfirm.draft?.version} will be moved to the Analytics archive.`}
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2.5">
              <button
                onClick={() => setArchiveConfirm(null)}
                className="px-4 py-2 rounded-[10px] text-[12.5px] font-medium text-[#6B7280] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={archiveConfirm.type === 'request' ? executeArchiveRequest : executeArchiveVersion}
                className="px-4 py-2 rounded-[10px] text-[12.5px] font-medium text-white transition-all duration-150 cursor-pointer hover:opacity-90"
                style={{ backgroundColor: '#F59E0B', boxShadow: '0px 4px 12px rgba(245,158,11,0.25)' }}
              >
                Archive
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="px-6 pb-8 pt-5">
        <div className="flex gap-5">
          <div
            className={`flex-shrink-0 rounded-[20px] p-4 flex flex-col transition-all duration-500 ${
              listCollapsed ? 'w-[56px] items-center' : 'w-[300px]'
            }`}
            style={{
              backgroundColor: '#FFFFFF',
              boxShadow: '0px 4px 20px rgba(0,0,0,0.04), 0px 1px 4px rgba(0,0,0,0.03)',
              height: 'calc(100vh - 120px)',
            }}
          >
            <div className={`flex items-center justify-between mb-3 ${listCollapsed ? 'w-full flex-col gap-2' : ''}`}>
              {!listCollapsed && (
                <h3
                  className="text-[14px] font-semibold text-[#1A1A1A]"
                  style={{ fontFamily: 'Satoshi, sans-serif' }}
                >
                  All Requests
                </h3>
              )}
              <button
                onClick={() => setListCollapsed((s) => !s)}
                className="w-8 h-8 flex items-center justify-center rounded-[10px] hover:bg-black/[0.04] transition-colors cursor-pointer flex-shrink-0"
                title={listCollapsed ? 'Expand list' : 'Collapse list'}
              >
                <i
                  className={`${
                    listCollapsed ? 'ri-arrow-right-s-line' : 'ri-arrow-left-s-line'
                  } text-[18px] text-[#9CA3AF]`}
                />
              </button>
            </div>
            {!listCollapsed && (
              <RequestListPanel activeId={activeRequestId} onSelect={handleSelectRequest} />
            )}
          </div>

          <div
            className="flex-1 min-w-0 rounded-[20px] flex flex-col"
            style={{
              backgroundColor: '#FFFFFF',
              boxShadow: '0px 4px 20px rgba(0,0,0,0.04), 0px 1px 4px rgba(0,0,0,0.03)',
              height: 'calc(100vh - 120px)',
              overflow: 'hidden',
            }}
          >
            <div className="px-6 pt-6 flex-shrink-0">
              <RequestContextBar request={activeRequest} onStatusChange={() => setRefreshTick(t => t + 1)} />
              <WorkspaceTabs active={activeTab} onChange={setActiveTab} />
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-6">
              {activeTab === 'Design' && (
                <div className="flex flex-col gap-0">
                  <RenderCard request={activeRequest} onRenderingComplete={handleRenderingComplete} />
                  <ActionBar
                    onRefineDesign={() => setShowRefine((s) => !s)}
                    onDownload={() => { window.open(activeRequest.mainImage, '_blank'); }}
                    onShareWithCustomer={() => setShowShareCustomer(true)}
                    onShareWithManufacturer={() => setShowDetailSheetForm(true)}
                    onArchive={handleArchiveRequest}
                  />
                  <PromptSection request={activeRequest} />
                  {showRefine && (
                    <RefinePromptModal
                      originalPrompt={activeRequest.prompt}
                      onClose={() => setShowRefine(false)}
                      onSubmit={handleRefineSubmit}
                    />
                  )}
                  <DraftHistory
                    drafts={activeDrafts}
                    onSwitchVersion={handleSwitchVersion}
                    onArchiveVersion={handleArchiveVersion}
                  />
                </div>
              )}

              {activeTab === 'Customer' && (
                <CustomerApprovalPanel request={activeRequest} onGoToDesign={() => setActiveTab('Design')} onStatusChange={() => setRefreshTick(t => t + 1)} />
              )}

              {activeTab === 'Manufacturer' && (
                <ManufacturerHandoffPanel 
                  request={activeRequest} 
                  onGoToDesign={() => setActiveTab('Design')} 
                  onStatusChange={() => setRefreshTick(t => t + 1)} 
                  onGenerateDetailSheet={() => setShowDetailSheetForm(true)}
                  sentManufacturerIds={sentManufacturerIds}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Manufacturer Success Toast */}
      {showMfgToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[98]">
          <div
            className="flex items-center gap-2.5 px-5 py-3 rounded-[14px] text-[13.5px] font-medium text-white toast-fade-up"
            style={{
              backgroundColor: '#16A34A',
              boxShadow: '0px 6px 24px rgba(22,163,74,0.30)',
            }}
          >
            <span className="w-5 h-5 flex items-center justify-center rounded-full bg-white/20">
              <i className="ri-check-line text-[14px] text-white" />
            </span>
            Detail sheet sent to manufacturer
          </div>
        </div>
      )}

      <style>{`
        .toast-fade-up {
          animation: fadeUp 180ms ease forwards;
        }
        @keyframes fadeUp {
          from { transform: translateY(8px); opacity: 0.7; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default function RequestsWorkspace() {
  return (
    <Suspense fallback={<div className="min-h-screen" style={{ backgroundColor: '#F0F2F4' }} />}>
      <RequestsWorkspaceInner />
    </Suspense>
  );
}