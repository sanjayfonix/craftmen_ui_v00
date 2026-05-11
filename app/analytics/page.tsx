'use client';

import { useState, useEffect } from 'react';
import TopBar from '@/components/TopBar';
import AnalyticsKPISection from './AnalyticsKPISection';
import AnalyticsCharts from './AnalyticsCharts';
import AnalyticsFunnel from './AnalyticsFunnel';
import AnalyticsProductMix from './AnalyticsProductMix';
import AnalyticsHistoryReport from './AnalyticsHistoryReport';
import AnalyticsArchiveTab from './AnalyticsArchiveTab';

export default function Analytics() {
  const [activeTab, setActiveTab] = useState<'overview' | 'archive'>('overview');
  const [archiveCount, setArchiveCount] = useState(52);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedReqs = JSON.parse(localStorage.getItem('archivedRequests') || '[]');
      const storedVers = JSON.parse(localStorage.getItem('archivedVersions') || '[]');
      setArchiveCount(52 + storedReqs.length + storedVers.length);
    }
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F0F2F4' }}>
      <TopBar />
      <div className="px-8 pb-12 pt-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-[24px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Analytics</h1>
            <p className="text-[13px] text-[#9CA3AF] mt-0.5">Platform performance & design insights</p>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-full border border-white/60"
            style={{ background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(16px)', boxShadow: '0 2px 12px rgba(99,102,241,0.08)' }}>
            <button
              onClick={() => setActiveTab('overview')}
              className="px-5 py-2 rounded-full text-[13px] font-medium transition-all duration-200 cursor-pointer whitespace-nowrap"
              style={activeTab === 'overview'
                ? { background: 'linear-gradient(135deg, #6366F1, #3B82F6)', color: '#fff', boxShadow: '0 2px 10px rgba(99,102,241,0.30)' }
                : { color: '#6B7280' }}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('archive')}
              className="px-5 py-2 rounded-full text-[13px] font-medium transition-all duration-200 cursor-pointer whitespace-nowrap flex items-center gap-2"
              style={activeTab === 'archive'
                ? { background: 'linear-gradient(135deg, #6366F1, #3B82F6)', color: '#fff', boxShadow: '0 2px 10px rgba(99,102,241,0.30)' }
                : { color: '#6B7280' }}
            >
              Archive
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-semibold"
                style={activeTab === 'archive'
                  ? { background: 'rgba(255,255,255,0.25)', color: '#fff' }
                  : { background: 'rgba(99,102,241,0.12)', color: '#6366F1' }}>
                {archiveCount}
              </span>
            </button>
          </div>
        </div>

        {activeTab === 'overview' ? (
          <>
            <AnalyticsKPISection />
            <AnalyticsCharts />
            <AnalyticsFunnel />
            <AnalyticsProductMix />
            <AnalyticsHistoryReport />
          </>
        ) : (
          <AnalyticsArchiveTab />
        )}
      </div>
    </div>
  );
}