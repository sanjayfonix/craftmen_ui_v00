'use client';

import Sidebar from './Sidebar';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '';
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const hideNav = pathname.startsWith('/design-approval');

  useEffect(() => {
    const interval = setInterval(() => {
      const sidebar = document.querySelector('aside') as HTMLElement | null;
      if (sidebar) {
        setSidebarCollapsed(sidebar.offsetWidth === 64);
      }
    }, 300);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`flex min-h-screen ${hideNav ? 'bg-[#FAFBFC]' : 'bg-[#F0F2F4]'}`}>
      {!hideNav && <Sidebar />}
      <main
        className={`flex-1 min-h-screen overflow-y-auto transition-[margin] duration-300 ease-out ${hideNav ? '' : sidebarCollapsed ? 'ml-[64px]' : 'ml-[220px]'}`}
      >
        {children}
      </main>
    </div>
  );
}