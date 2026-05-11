'use client';

import Link from 'next/link';
import { ManufacturerRequest } from '@/lib/manufacturersData';

interface Props {
  requests: ManufacturerRequest[];
  selectedId: string;
  onSelect: (r: ManufacturerRequest) => void;
}

export default function SentRequests({ requests, selectedId, onSelect }: Props) {
  return (
    <div
      className="rounded-2xl p-5 mb-5"
      style={{ background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(12px)', border: '1px solid rgba(229,224,218,0.7)', boxShadow: '0 2px 16px rgba(0,0,0,0.04)' }}
    >
      <h3 className="text-[13px] font-semibold text-[#1A1A1A] uppercase tracking-widest mb-4" style={{ fontFamily: 'Satoshi, sans-serif' }}>
        Sent Requests
      </h3>
      <div className="flex flex-col gap-3">
        {requests.map((req) => {
          const isSelected = req.id === selectedId;
          return (
            <button
              key={req.id}
              onClick={() => onSelect(req)}
              className={`w-full text-left flex items-center gap-3 p-3 rounded-xl transition-all duration-150 cursor-pointer ${
                isSelected
                  ? 'border-[1.5px] border-[#3B82F6] bg-[rgba(59,130,246,0.05)]'
                  : 'border border-[#EDE8E3] hover:border-[#D1C9C0] bg-white/50'
              }`}
            >
              <img
                src={req.image}
                alt={req.type}
                className="w-12 h-12 rounded-xl object-cover object-top flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12.5px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
                    {req.id}
                  </span>
                  <span
                    className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap"
                    style={{ backgroundColor: req.statusBg, color: req.statusColor }}
                  >
                    {req.status}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-[11.5px] text-[#6B7280]">{req.type}</span>
                  <span className="text-[10.5px] text-[#B0A99F]">{req.dateSent}</span>
                </div>
              </div>
              <Link
                href={`/requests?id=${req.id}`}
                onClick={(e) => e.stopPropagation()}
                className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-lg text-[#9CA3AF] hover:text-[#3B82F6] hover:bg-[rgba(59,130,246,0.08)] transition-all"
              >
                <span className="ri-external-link-line text-[14px]" />
              </Link>
            </button>
          );
        })}
      </div>
    </div>
  );
}
