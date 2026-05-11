'use client';

import { useEffect, useState } from 'react';

const navItems = [
  { label: 'Profile', icon: 'ri-user-3-line', id: 'profile', desc: 'Manage your personal information.' },
  { label: 'Team', icon: 'ri-team-line', id: 'team', desc: 'Manage your team members and roles.' },
  { label: 'Notifications', icon: 'ri-notification-3-line', id: 'notifications', desc: 'Control your notification preferences.' },
  { label: 'Brand', icon: 'ri-store-3-line', id: 'brand', desc: 'Customize how your brand appears.' },
  { label: 'Security', icon: 'ri-shield-keyhole-line', id: 'security', desc: 'Manage your account security settings.' },
  { label: 'Usage & Plan', icon: 'ri-pie-chart-2-line', id: 'usage-plan', desc: 'Monitor your render usage and plan details.' },
  { label: 'Appearance', icon: 'ri-palette-line', id: 'appearance', desc: 'Customize how the app looks and feels.' },
];

interface Props {
  active: string;
  onChange: (id: string) => void;
}

export default function SettingsNav({ active, onChange }: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeItem = navItems.find((i) => i.id === active);

  return (
    <div
      className="w-[220px] flex-shrink-0 rounded-[20px] flex flex-col"
      style={{
        background: 'rgba(255,255,255,0.72)',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 4px 24px rgba(99,102,241,0.07), 0 1px 4px rgba(0,0,0,0.04)',
        border: '1px solid rgba(255,255,255,0.85)',
      }}
    >
      <div className="px-5 pt-5 pb-4 border-b border-black/[0.05]">
        <h2
          className="text-[17px] font-bold text-[#1A1A2E] leading-tight transition-all duration-200"
          style={{ fontFamily: 'Satoshi, sans-serif' }}
        >
          {mounted && activeItem ? activeItem.label : 'Settings'}
        </h2>
        <p className="text-[11.5px] text-[#9CA3AF] mt-0.5 leading-snug transition-all duration-200">
          {mounted && activeItem ? activeItem.desc : 'Manage your account and preferences.'}
        </p>
      </div>

      <div className="p-3 flex flex-col gap-1">
        <p className="text-[10.5px] font-semibold text-[#9CA3AF] uppercase tracking-widest px-3 pt-1 pb-1">
          Account
        </p>
        {navItems.map((item) => {
          const isActive = mounted && active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap w-full text-left"
              style={
                isActive
                  ? {
                      background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(59,130,246,0.10))',
                      color: '#3B82F6',
                    }
                  : { color: '#6B7280' }
              }
            >
              <span className={`w-[18px] h-[18px] flex items-center justify-center ${item.icon} text-[17px]`}></span>
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
