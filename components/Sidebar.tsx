'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { label: 'Dashboard', href: '/', icon: 'ri-layout-grid-line' },
  { label: 'Requests', href: '/requests', icon: 'ri-file-list-3-line' },
  { label: 'Customers', href: '/customers', icon: 'ri-user-3-line' },
  { label: 'Manufacturers', href: '/manufacturers', icon: 'ri-hammer-line' },
  { label: 'Analytics', href: '/analytics', icon: 'ri-line-chart-line' },
  { label: 'Design Approval', href: '/design-approval/1', icon: 'ri-image-line' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [hoverExpanded, setHoverExpanded] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const isExpanded = !collapsed || hoverExpanded;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (hoverExpanded && sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        setHoverExpanded(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [hoverExpanded]);

  const handleMouseEnter = useCallback(() => {
    if (collapsed) setHoverExpanded(true);
  }, [collapsed]);

  const handleMouseLeave = useCallback(() => {
    if (collapsed) setHoverExpanded(false);
  }, [collapsed]);

  return (
    <aside
      ref={sidebarRef}
      className="h-screen flex flex-col fixed left-0 top-0 z-50 border-r border-[#E5E7EB] transition-[width] duration-300 ease-out"
      style={{
        width: isExpanded ? 220 : 64,
        backgroundColor: '#F0F2F4',
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Collapse toggle + Logo */}
      <div className="flex items-center justify-between px-4 pt-5 pb-2 min-h-[60px]">
        {isExpanded && (
          <img
            src="https://storage.readdy-site.link/project_files/bc9b0eef-dbe6-42ae-a0bd-d5f621e08eb4/fcb31f6b-7324-439b-ab6a-7a58f0d8d230_Image-1-4.png?v=f7a433d0a65a71f63f1a05b595d44eca"
            alt="logo"
            className="w-[120px] h-auto object-contain transition-opacity duration-300"
          />
        )}
        <button
          onClick={() => {
            setCollapsed(!collapsed);
            setHoverExpanded(false);
          }}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-black/5 transition-all duration-150 cursor-pointer flex-shrink-0 ml-auto"
          aria-label="Toggle sidebar"
        >
          <i
            className={`${collapsed ? 'ri-arrow-right-s-line' : 'ri-arrow-left-s-line'} text-[18px] text-[#6B7280]`}
          ></i>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2.5 flex flex-col gap-0.5 mt-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'text-[#3B82F6]'
                  : 'text-[#6B7280] hover:text-[#1A1A1A]'
              }`}
              style={
                isActive
                  ? { backgroundColor: 'rgba(59,130,246,0.10)' }
                  : {}
              }
              title={isExpanded ? undefined : item.label}
            >
              <span
                className={`w-[18px] h-[18px] flex items-center justify-center ${item.icon} text-[17px] flex-shrink-0`}
              ></span>
              {isExpanded && <span className="transition-opacity duration-300">{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
