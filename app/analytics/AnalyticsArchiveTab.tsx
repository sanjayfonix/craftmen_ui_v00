'use client';

import { useState, useEffect } from 'react';

const defaultArchivedRequests = [
  { id: 'JCJ-120', type: 'Ring', customer: 'Amara Osei', date: 'Mar 15, 2026', reason: 'Client cancelled' },
  { id: 'JCJ-118', type: 'Necklace', customer: 'Priya Sharma', date: 'Mar 8, 2026', reason: 'Design superseded' },
  { id: 'JCJ-115', type: 'Bracelet', customer: 'Nadia Al-Rashid', date: 'Feb 28, 2026', reason: 'Budget revision' },
  { id: 'JCJ-112', type: 'Earring', customer: 'Zara Fontaine', date: 'Feb 20, 2026', reason: 'Completed & archived' },
  { id: 'JCJ-109', type: 'Pendant', customer: 'Jennifer Park', date: 'Feb 10, 2026', reason: 'Completed & archived' },
];

const defaultArchivedVersions = [
  { id: 'JCJ-120-V2', label: 'Ring V2', date: 'Mar 14, 2026', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20diamond%20ring%20archived%20version%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20small%20thumbnail&width=160&height=160&seq=arch1&orientation=squarish' },
  { id: 'JCJ-118-V1', label: 'Necklace V1', date: 'Mar 6, 2026', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20chain%20necklace%20archived%20version%20soft%20cream%20background%20minimal%20elegant%20jewelry%20photography%20small%20thumbnail&width=160&height=160&seq=arch2&orientation=squarish' },
  { id: 'JCJ-115-V3', label: 'Bracelet V3', date: 'Feb 26, 2026', image: 'https://readdy.ai/api/search-image?query=luxury%20diamond%20tennis%20bracelet%20archived%20version%20soft%20white%20background%20minimal%20elegant%20jewelry%20photography%20small%20thumbnail&width=160&height=160&seq=arch3&orientation=squarish' },
  { id: 'JCJ-112-V2', label: 'Earring V2', date: 'Feb 18, 2026', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20drop%20earrings%20archived%20version%20soft%20ivory%20background%20minimal%20elegant%20jewelry%20photography%20small%20thumbnail&width=160&height=160&seq=arch4&orientation=squarish' },
  { id: 'JCJ-109-V1', label: 'Pendant V1', date: 'Feb 8, 2026', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20pendant%20necklace%20archived%20version%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20small%20thumbnail&width=160&height=160&seq=arch5&orientation=squarish' },
  { id: 'JCJ-109-V2', label: 'Pendant V2', date: 'Feb 9, 2026', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20diamond%20pendant%20necklace%20archived%20refined%20version%20soft%20warm%20background%20minimal%20elegant%20jewelry%20photography%20small%20thumbnail&width=160&height=160&seq=arch6&orientation=squarish' },
];

export default function AnalyticsArchiveTab() {
  const [archivedRequests, setArchivedRequests] = useState(defaultArchivedRequests);
  const [archivedVersions, setArchivedVersions] = useState(defaultArchivedVersions);
  const [restoredIds, setRestoredIds] = useState<string[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedReqs = JSON.parse(localStorage.getItem('archivedRequests') || '[]');
      const storedVers = JSON.parse(localStorage.getItem('archivedVersions') || '[]');
      setArchivedRequests((prev) => {
        const merged = [...prev];
        storedReqs.forEach((r: any) => {
          if (!merged.find((m) => m.id === r.id)) merged.unshift(r);
        });
        return merged;
      });
      setArchivedVersions((prev) => {
        const merged = [...prev];
        storedVers.forEach((v: any) => {
          if (!merged.find((m) => m.id === v.id)) merged.unshift(v);
        });
        return merged;
      });
    }
  }, []);

  const handleRestore = (id: string) => {
    setRestoredIds((prev) => [...prev, id]);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl p-6 border border-white/60"
        style={{ background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(16px)', boxShadow: '0 2px 16px rgba(99,102,241,0.07)' }}>
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 flex items-center justify-center rounded-xl" style={{ background: 'rgba(107,114,128,0.10)' }}>
            <span className="ri-archive-line text-[16px]" style={{ color: '#6B7280' }}></span>
          </div>
          <div>
            <div className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Archived Requests</div>
            <div className="text-[11px] text-[#9CA3AF]">{archivedRequests.length} archived items</div>
          </div>
        </div>
        <div className="rounded-xl overflow-hidden border border-[#F3F4F6]">
          <table className="w-full">
            <thead>
              <tr style={{ background: 'rgba(107,114,128,0.04)' }}>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider">Request ID</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider">Type</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider">Customer</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider">Archived On</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider">Reason</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {archivedRequests.map((req) => {
                const restored = restoredIds.includes(req.id);
                return (
                  <tr key={req.id} className="border-t border-[#F3F4F6] hover:bg-[#FAFAFA] transition-colors">
                    <td className="px-4 py-3.5 text-[12.5px] font-semibold text-[#9CA3AF]">{req.id}</td>
                    <td className="px-4 py-3.5 text-[12.5px] text-[#374151]">{req.type}</td>
                    <td className="px-4 py-3.5 text-[12.5px] text-[#374151]">{req.customer}</td>
                    <td className="px-4 py-3.5 text-[12px] text-[#9CA3AF]">{req.date}</td>
                    <td className="px-4 py-3.5 text-[12px] text-[#9CA3AF]">{req.reason}</td>
                    <td className="px-4 py-3.5">
                      {restored ? (
                        <span className="text-[11px] font-medium text-[#10B981]">Restored</span>
                      ) : (
                        <button
                          onClick={() => handleRestore(req.id)}
                          className="px-3 py-1.5 rounded-lg text-[11.5px] font-medium cursor-pointer whitespace-nowrap transition-all hover:opacity-80"
                          style={{ background: 'rgba(99,102,241,0.10)', color: '#6366F1' }}
                        >
                          Restore
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-2xl p-6 border border-white/60"
        style={{ background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(16px)', boxShadow: '0 2px 16px rgba(99,102,241,0.07)' }}>
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 flex items-center justify-center rounded-xl" style={{ background: 'rgba(99,102,241,0.10)' }}>
            <span className="ri-image-2-line text-[16px]" style={{ color: '#6366F1' }}></span>
          </div>
          <div>
            <div className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Archived Versions</div>
            <div className="text-[11px] text-[#9CA3AF]">Previous design iterations</div>
          </div>
        </div>
        <div className="grid grid-cols-6 gap-4">
          {archivedVersions.map((ver) => {
            const restored = restoredIds.includes(ver.id);
            return (
              <div key={ver.id} className="rounded-xl overflow-hidden border border-[#F3F4F6] group cursor-pointer"
                style={{ background: 'rgba(0,0,0,0.02)' }}>
                <div className="aspect-square overflow-hidden">
                  <img src={ver.image} alt={ver.label} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-2.5">
                  <div className="text-[11.5px] font-semibold text-[#374151] truncate">{ver.label}</div>
                  <div className="text-[10.5px] text-[#9CA3AF] mt-0.5">{ver.date}</div>
                  {restored ? (
                    <div className="mt-2 text-[10.5px] font-medium text-[#10B981]">Restored</div>
                  ) : (
                    <button
                      onClick={() => handleRestore(ver.id)}
                      className="mt-2 w-full py-1 rounded-lg text-[10.5px] font-medium cursor-pointer whitespace-nowrap transition-all hover:opacity-80"
                      style={{ background: 'rgba(99,102,241,0.10)', color: '#6366F1' }}
                    >
                      Restore
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}