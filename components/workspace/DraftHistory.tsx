'use client';

import { useState, useRef, useEffect } from 'react';

interface Draft {
  version: string;
  label: string;
  image: string;
  timestamp: string;
  isCurrent: boolean;
}

interface DraftHistoryProps {
  drafts: Draft[];
  onSwitchVersion?: (version: string) => void;
  onArchiveVersion?: (draft: Draft) => void;
}

export default function DraftHistory({ drafts: initialDrafts, onSwitchVersion, onArchiveVersion }: DraftHistoryProps) {
  const [drafts, setDrafts] = useState(initialDrafts);
  const [openMenuVersion, setOpenMenuVersion] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDrafts(initialDrafts);
  }, [initialDrafts]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenuVersion(null);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function handleDelete(version: string) {
    setDrafts((prev) => prev.filter((d) => d.version !== version));
    setOpenMenuVersion(null);
  }

  return (
    <div>
      <h4
        className="text-[13px] font-semibold text-[#6B7280] mb-3 uppercase tracking-wide pt-4 border-t border-[#F0EEEB]"
        style={{ fontFamily: 'Satoshi, sans-serif' }}
      >
        Draft History
      </h4>

      <div className="flex items-start gap-3 overflow-x-auto pb-2">
        {drafts.map((draft) => (
          <div
            key={draft.version}
            className="relative flex-shrink-0 w-[120px]"
            ref={openMenuVersion === draft.version ? menuRef : null}
          >
            <div
              className={`relative rounded-[12px] overflow-hidden transition-all duration-200 cursor-pointer group ${
                draft.isCurrent
                  ? 'ring-2 ring-[#3B82F6] shadow-[0_4px_16px_rgba(59,130,246,0.15)]'
                  : 'hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]'
              }`}
              onClick={() => onSwitchVersion && onSwitchVersion(draft.version)}
            >
              <img
                src={draft.image}
                alt={draft.label}
                className="w-full aspect-square object-cover object-top group-hover:scale-105 transition-transform duration-300"
              />

              {draft.isCurrent && (
                <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-[#3B82F6] text-white text-[9px] font-semibold">
                  Current
                </div>
              )}

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200 flex items-center justify-center">
                {!draft.isCurrent && (
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-semibold text-white bg-black/50 px-2 py-0.5 rounded-full">
                    Switch
                  </span>
                )}
              </div>
            </div>

            <div className="mt-1.5 flex items-start justify-between gap-1">
              <div className="min-w-0">
                <p className="text-[11.5px] font-medium text-[#1A1A1A] truncate">
                  {draft.version} – {draft.label}
                </p>
                <p className="text-[10px] text-[#9CA3AF] mt-0.5">
                  {draft.timestamp}
                </p>
              </div>

              <div className="relative flex-shrink-0">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenMenuVersion(openMenuVersion === draft.version ? null : draft.version);
                  }}
                  className="w-5 h-5 flex items-center justify-center rounded-full hover:bg-[#F3F4F6] transition-colors cursor-pointer mt-0.5"
                  title="More options"
                >
                  <i className="ri-more-2-fill text-[12px] text-[#9CA3AF]"></i>
                </button>

                {openMenuVersion === draft.version && (
                  <div
                    className="absolute right-0 top-6 z-50 rounded-[10px] overflow-hidden py-1 min-w-[140px]"
                    style={{
                      backgroundColor: '#FFFFFF',
                      boxShadow: '0px 8px 24px rgba(0,0,0,0.12), 0px 2px 6px rgba(0,0,0,0.06)',
                      border: '1px solid rgba(0,0,0,0.06)',
                    }}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onArchiveVersion?.(draft);
                        setOpenMenuVersion(null);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-[12px] text-[#6B7280] hover:bg-[#F3F4F6] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span className="w-4 h-4 flex items-center justify-center">
                        <i className="ri-archive-line text-[12px]"></i>
                      </span>
                      Archive version
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(draft.version);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-[12px] text-[#EF4444] hover:bg-[#FEF2F2] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span className="w-4 h-4 flex items-center justify-center">
                        <i className="ri-delete-bin-line text-[12px]"></i>
                      </span>
                      Delete version
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
