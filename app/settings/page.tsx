'use client';

import { useState, useEffect } from 'react';
import TopBar from '@/components/TopBar';
import SettingsNav from './SettingsNav';
import ProfileCard from './ProfileCard';
import TeamCard from './TeamCard';
import NotificationsCard from './NotificationsCard';
import BrandCard from './BrandCard';
import SecurityCard from './SecurityCard';
import UsagePlanCard from './UsagePlanCard';
import AppearanceCard from './AppearanceCard';

export default function Settings() {
  const [activeSection, setActiveSection] = useState('profile');

  useEffect(() => {
    const checkHash = () => {
      if (typeof window !== 'undefined' && window.location.hash === '#usage-plan') {
        setActiveSection('usage-plan');
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: '#F0F2F4' }}
    >
      <TopBar />
      <div className="px-8 pb-12 pt-7">
        <div className="flex gap-6 items-start">
          <SettingsNav active={activeSection} onChange={setActiveSection} />

          <div className="flex-1 min-w-0">
            {activeSection === 'profile' && <ProfileCard />}
            {activeSection === 'team' && <TeamCard />}
            {activeSection === 'notifications' && <NotificationsCard />}
            {activeSection === 'brand' && <BrandCard />}
            {activeSection === 'security' && <SecurityCard />}
            {activeSection === 'usage-plan' && (
              <div className="rounded-[24px] p-6" style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(20px)', boxShadow: '0 4px 24px rgba(0,0,0,0.05), 0 1px 4px rgba(0,0,0,0.03)', border: '1px solid rgba(255,255,255,0.90)' }}>
                <UsagePlanCard />
              </div>
            )}
            {activeSection === 'appearance' && <AppearanceCard />}
          </div>
        </div>
      </div>
    </div>
  );
}

function PlaceholderCard({ title, icon, desc }: { title: string; icon: string; desc: string }) {
  return (
    <div
      className="rounded-[20px] p-10 flex flex-col items-center justify-center min-h-[320px] gap-4"
      style={{
        background: 'rgba(255,255,255,0.72)',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 4px 32px rgba(99,102,241,0.09), 0 1px 4px rgba(0,0,0,0.04)',
        border: '1px solid rgba(255,255,255,0.85)',
      }}
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(59,130,246,0.10))' }}
      >
        <span className={`w-7 h-7 flex items-center justify-center ${icon} text-[26px] text-[#6366F1]`}></span>
      </div>
      <div className="text-center">
        <p className="text-[15px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>{title}</p>
        <p className="text-[13px] text-[#9CA3AF] mt-1">{desc}</p>
      </div>
      <span
        className="px-4 py-1.5 rounded-full text-[12px] font-medium"
        style={{ background: 'rgba(99,102,241,0.08)', color: '#6366F1' }}
      >
        Coming soon
      </span>
    </div>
  );
}
