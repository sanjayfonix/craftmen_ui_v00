// ... existing code ...
'use client';

import { useState, useRef, useEffect } from 'react';

interface ActionBarProps {
  onRefineDesign: () => void;
  onDownload?: () => void;
  onShareWithCustomer?: () => void;
  onShareWithManufacturer?: () => void;
  onArchive?: () => void;
}

export default function ActionBar({ onRefineDesign, onDownload, onShareWithCustomer, onShareWithManufacturer, onArchive }: ActionBarProps) {
  const [shareOpen, setShareOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const shareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    function handleClick(e: MouseEvent) {
      if (shareRef.current && !shareRef.current.contains(e.target as Node)) {
        setShareOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="flex items-center justify-between mb-6">
      {/* LEFT: Refine Design + Download */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={onRefineDesign}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] text-[13px] font-semibold text-white transition-all duration-150 cursor-pointer whitespace-nowrap hover:opacity-90 active:scale-[0.98]"
          style={{
            backgroundColor: '#3B82F6',
            boxShadow: '0px 4px 14px rgba(59,130,246,0.30)',
          }}
        >
          <span className="w-3.5 h-3.5 flex items-center justify-center">
            <i className="ri-sparkling-line text-[13px]"></i>
          </span>
          Refine Design
        </button>

        <button
          onClick={onDownload}
          className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-[10px] text-[13px] font-medium text-[#6B7280] transition-all duration-150 cursor-pointer whitespace-nowrap hover:bg-[#F3F4F6] border border-transparent hover:border-black/[0.04]"
        >
          <span className="w-3.5 h-3.5 flex items-center justify-center">
            <i className="ri-download-line text-[13px]"></i>
          </span>
          Download
        </button>
      </div>

      {/* RIGHT: Archive + Share */}
      <div className="flex items-center gap-2 flex-wrap">
        {mounted && onArchive && (
          <button
            onClick={onArchive}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-[10px] text-[13px] font-medium text-[#6B7280] transition-all duration-150 cursor-pointer whitespace-nowrap hover:bg-[#F3F4F6] border border-transparent hover:border-black/[0.04]"
          >
            <span className="w-3.5 h-3.5 flex items-center justify-center">
              <i className="ri-archive-line text-[13px]"></i>
            </span>
            Archive
          </button>
        )}

        <div className="relative" ref={shareRef}>
          <button
            onClick={() => setShareOpen((v) => !v)}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-[10px] text-[13px] font-medium text-[#3B82F6] transition-all duration-150 cursor-pointer whitespace-nowrap hover:bg-blue-50 border border-transparent hover:border-blue-100"
          >
            <span className="w-3.5 h-3.5 flex items-center justify-center">
              <i className="ri-share-line text-[13px]"></i>
            </span>
            Share
          </button>

          {shareOpen && (
            <div
              className="absolute right-0 top-10 z-50 rounded-[14px] overflow-hidden py-1.5 min-w-[208px]"
              style={{
                backgroundColor: '#FFFFFF',
                boxShadow: '0px 8px 32px rgba(0,0,0,0.12), 0px 2px 8px rgba(0,0,0,0.06)',
                border: '1px solid rgba(0,0,0,0.06)',
              }}
            >
              <button
                onClick={() => { setShareOpen(false); onShareWithCustomer?.(); }}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[12.5px] text-[#1A1A1A] hover:bg-[#F7F6F3] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="w-5 h-5 flex items-center justify-center rounded-[6px] bg-blue-50">
                  <i className="ri-user-line text-[12px] text-[#3B82F6]"></i>
                </span>
                Share with Customer
              </button>
              <button
                onClick={() => { setShareOpen(false); onShareWithManufacturer?.(); }}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[12.5px] text-[#1A1A1A] hover:bg-[#F7F6F3] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="w-5 h-5 flex items-center justify-center rounded-[6px] bg-purple-50">
                  <i className="ri-building-line text-[12px] text-[#7C3AED]"></i>
                </span>
                Share with Manufacturer
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}