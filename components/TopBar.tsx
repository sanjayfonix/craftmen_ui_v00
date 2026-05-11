'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Dashboard',
  '/requests': 'Request Details',
  '/customers': 'Customers',
  '/manufacturers': 'Manufacturers',
  '/analytics': 'Analytics',
  '/settings': 'Settings',
};

const notifications = [
  { id: 1, title: 'New design request', desc: 'Sarah Williams submitted a new ring design.', time: '2 min ago', unread: true },
  { id: 2, title: 'Customer approved', desc: 'Michael Chen approved the pendant render.', time: '15 min ago', unread: true },
  { id: 3, title: 'Manufacturer update', desc: 'Goldsmith Co. marked bracelet as in production.', time: '1 hr ago', unread: false },
  { id: 4, title: 'Draft saved', desc: 'Your latest sketch draft was auto-saved.', time: '3 hr ago', unread: false },
];

export default function TopBar() {
  const pathname = usePathname();
  const router = useRouter();
  const title = PAGE_TITLES[pathname] ?? 'Dashboard';

  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const goToUsagePlan = () => {
    setProfileOpen(false);
    router.push('/settings#usage-plan');
  };

  return (
    <div className="flex items-center justify-between px-8 pt-5 pb-3 border-b border-[#E5E7EB]">
      <span
        className="text-[15px] font-semibold text-[#1A1A1A]"
        style={{ fontFamily: 'Satoshi, sans-serif' }}
      >
        {title}
      </span>
      <div className="flex items-center gap-2.5">
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors cursor-pointer relative"
          >
            <span className="w-5 h-5 flex items-center justify-center ri-notification-3-line text-[#6B7280] text-[20px]"></span>
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#3B82F6] rounded-full"></span>
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-[320px] bg-white rounded-xl shadow-lg border border-[#E5E7EB] overflow-hidden z-50">
              <div className="px-4 pt-3 pb-2 border-b border-[#E5E7EB]">
                <span className="text-[13px] font-semibold text-[#1A1A1A]">Notifications</span>
              </div>
              <div className="max-h-[280px] overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="px-4 py-3 border-b border-[#E5E7EB] last:border-b-0 hover:bg-[#F9FAFB] cursor-pointer transition-colors"
                  >
                    <div className="flex items-start gap-2">
                      {n.unread && <span className="w-1.5 h-1.5 bg-[#3B82F6] rounded-full mt-1.5 shrink-0"></span>}
                      {!n.unread && <span className="w-1.5 h-1.5 bg-transparent rounded-full mt-1.5 shrink-0"></span>}
                      <div className="flex-1">
                        <p className="text-[12.5px] font-semibold text-[#1A1A1A] leading-tight">{n.title}</p>
                        <p className="text-[11.5px] text-[#6B7280] mt-0.5 leading-tight">{n.desc}</p>
                        <p className="text-[11px] text-[#9CA3AF] mt-1">{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative" ref={profileRef}>
          <div
            onClick={() => setProfileOpen(!profileOpen)}
            className="w-8 h-8 rounded-full overflow-hidden cursor-pointer ring-2 ring-white shadow-sm"
          >
            <img
              src="https://readdy.ai/api/search-image?query=professional%20woman%20portrait%20headshot%20soft%20neutral%20background%20warm%20lighting%20elegant%20minimal&width=80&height=80&seq=avatar1&orientation=squarish"
              alt="Profile"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-[180px] bg-white rounded-xl shadow-lg border border-[#E5E7EB] overflow-hidden z-50">
              <Link
                href="/settings"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2.5 px-3.5 py-2.5 text-[12.5px] font-medium text-[#374151] hover:bg-[#F9FAFB] transition-colors cursor-pointer"
              >
                <span className="w-[16px] h-[16px] flex items-center justify-center ri-settings-3-line text-[15px]"></span>
                Settings
              </Link>
              <button
                onClick={goToUsagePlan}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-[12.5px] font-medium text-[#374151] hover:bg-[#F9FAFB] transition-colors cursor-pointer"
              >
                <span className="w-[16px] h-[16px] flex items-center justify-center ri-pie-chart-2-line text-[15px]"></span>
                Usage & plan
              </button>
              <div className="border-t border-[#E5E7EB]"></div>
              <button
                onClick={() => setProfileOpen(false)}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-[12.5px] font-medium text-[#EF4444] hover:bg-[#F9FAFB] transition-colors cursor-pointer"
              >
                <span className="w-[16px] h-[16px] flex items-center justify-center ri-logout-box-r-line text-[15px]"></span>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
