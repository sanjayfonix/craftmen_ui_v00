'use client';

import { useState } from 'react';

interface NotifSetting {
  id: string;
  label: string;
  helper: string;
  icon: string;
  iconColor: string;
  iconBg: string;
}

const SETTINGS: NotifSetting[] = [
  {
    id: 'email',
    label: 'Email Notifications',
    helper: 'Receive updates via email.',
    icon: 'ri-mail-line',
    iconColor: '#6366F1',
    iconBg: 'rgba(99,102,241,0.10)',
  },
  {
    id: 'push',
    label: 'Push Notifications',
    helper: 'Get real-time alerts in the platform.',
    icon: 'ri-notification-3-line',
    iconColor: '#3B82F6',
    iconBg: 'rgba(59,130,246,0.10)',
  },
  {
    id: 'design',
    label: 'Design Approval Alerts',
    helper: 'Notify when a customer approves or rejects a design.',
    icon: 'ri-checkbox-circle-line',
    iconColor: '#10B981',
    iconBg: 'rgba(16,185,129,0.10)',
  },
  {
    id: 'manufacturer',
    label: 'Manufacturer Updates',
    helper: 'Get updates when manufacturers respond or progress changes.',
    icon: 'ri-building-4-line',
    iconColor: '#F59E0B',
    iconBg: 'rgba(245,158,11,0.10)',
  },
  {
    id: 'quote',
    label: 'Quote Reminders',
    helper: 'Reminders for pending approvals or quotes.',
    icon: 'ri-price-tag-3-line',
    iconColor: '#8B5CF6',
    iconBg: 'rgba(139,92,246,0.10)',
  },
];

export default function NotificationsCard() {
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    email: true,
    push: true,
    design: true,
    manufacturer: true,
    quote: false,
  });
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setToggles((prev) => ({ ...prev, [id]: !prev[id] }));
    setFeedback('Preferences updated');
    setTimeout(() => setFeedback(null), 2200);
  };

  return (
    <div
      className="rounded-[20px] p-8"
      style={{
        background: 'rgba(255,255,255,0.72)',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 4px 32px rgba(99,102,241,0.09), 0 1px 4px rgba(0,0,0,0.04)',
        border: '1px solid rgba(255,255,255,0.85)',
      }}
    >
      <div className="flex items-start justify-between mb-8">
        <div>
          <h2 className="text-[20px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Notifications
          </h2>
          <p className="text-[13px] text-[#9CA3AF] mt-1">Control how and when you receive important updates.</p>
        </div>
        {feedback && (
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-[12.5px] font-medium transition-all duration-300"
            style={{ background: 'rgba(16,185,129,0.10)', color: '#10B981' }}
          >
            <span className="w-4 h-4 flex items-center justify-center ri-checkbox-circle-line text-[15px]"></span>
            {feedback}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3">
        {SETTINGS.map((s, i) => (
          <div key={s.id}>
            <div className="flex items-center justify-between py-4 px-5 rounded-2xl transition-all duration-150 group"
              style={{ background: 'rgba(249,250,251,0.85)', border: '1px solid rgba(229,231,235,0.55)' }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: s.iconBg }}
                >
                  <span className={`w-5 h-5 flex items-center justify-center ${s.icon} text-[18px]`} style={{ color: s.iconColor }}></span>
                </div>
                <div>
                  <p className="text-[13.5px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
                    {s.label}
                  </p>
                  <p className="text-[12px] text-[#9CA3AF] mt-0.5">{s.helper}</p>
                </div>
              </div>

              <button
                onClick={() => handleToggle(s.id)}
                className="relative flex-shrink-0 cursor-pointer transition-all duration-200"
                style={{ width: 44, height: 24 }}
                aria-label={`Toggle ${s.label}`}
              >
                <div
                  className="absolute inset-0 rounded-full transition-all duration-300"
                  style={{
                    background: toggles[s.id]
                      ? 'linear-gradient(135deg, #6366F1, #3B82F6)'
                      : 'rgba(209,213,219,0.8)',
                    boxShadow: toggles[s.id] ? '0 2px 8px rgba(99,102,241,0.30)' : 'none',
                  }}
                />
                <div
                  className="absolute top-[3px] rounded-full bg-white shadow-sm transition-all duration-300"
                  style={{
                    width: 18,
                    height: 18,
                    left: toggles[s.id] ? 23 : 3,
                    boxShadow: '0 1px 4px rgba(0,0,0,0.15)',
                  }}
                />
              </button>
            </div>
            {i < SETTINGS.length - 1 && (
              <div className="h-px mx-5" style={{ background: 'rgba(229,231,235,0.0)' }} />
            )}
          </div>
        ))}
      </div>

      <p className="text-[11.5px] text-[#C4C9D4] mt-6 px-1">
        Changes take effect immediately across all your devices.
      </p>
    </div>
  );
}
