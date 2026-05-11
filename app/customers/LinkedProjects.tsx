'use client';

import Link from 'next/link';
import { Customer, LinkedProject } from '@/lib/customersData';

interface Props {
  customer: Customer;
  activeProjectId: string;
  onSelectProject: (id: string) => void;
}

export default function LinkedProjects({ customer, activeProjectId, onSelectProject }: Props) {
  return (
    <div
      className="rounded-[20px] p-5 mb-5"
      style={{
        background: 'rgba(255,255,255,0.90)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.04), 0 1px 4px rgba(0,0,0,0.03)',
        border: '1px solid rgba(255,255,255,0.8)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[13.5px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Linked Projects
        </h3>
        <span
          className="px-2 py-0.5 rounded-full text-[10.5px] font-semibold"
          style={{ backgroundColor: 'rgba(59,130,246,0.10)', color: '#3B82F6' }}
        >
          {customer.projects.length} projects
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        {customer.projects.map((proj) => {
          const isSelected = proj.id === activeProjectId;
          return (
            <div
              key={proj.id}
              onClick={() => onSelectProject(proj.id)}
              className="flex items-center gap-3.5 p-3 rounded-[14px] group cursor-pointer transition-all duration-150"
              style={{
                border: isSelected ? '1.5px solid rgba(59,130,246,0.30)' : '1px solid rgba(0,0,0,0.04)',
                backgroundColor: isSelected ? 'rgba(59,130,246,0.05)' : 'transparent',
              }}
            >
              <div className="w-11 h-11 rounded-[10px] overflow-hidden flex-shrink-0">
                <img src={proj.image} alt={proj.type} className="w-full h-full object-cover object-top" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[12.5px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
                    {proj.id}
                  </span>
                  <span className="text-[11px] text-[#9CA3AF]">·</span>
                  <span className="text-[11.5px] text-[#6B7280]">{proj.type}</span>
                </div>
                <span
                  className="inline-block px-2 py-0.5 rounded-full text-[10.5px] font-semibold"
                  style={{ backgroundColor: proj.statusBg, color: proj.statusColor }}
                >
                  {proj.status}
                </span>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                {isSelected && (
                  <Link
                    href={`/requests?id=${proj.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-[8px] text-[11px] font-semibold whitespace-nowrap transition-all hover:opacity-80 cursor-pointer"
                    style={{ backgroundColor: 'rgba(59,130,246,0.10)', color: '#3B82F6' }}
                  >
                    <i className="ri-external-link-line text-[11px]"></i>
                    View Request
                  </Link>
                )}
                <div
                  className="w-7 h-7 flex items-center justify-center rounded-full transition-opacity"
                  style={{
                    backgroundColor: isSelected ? 'rgba(59,130,246,0.12)' : 'rgba(59,130,246,0.08)',
                    opacity: isSelected ? 1 : 0,
                  }}
                >
                  <i className="ri-arrow-right-s-line text-[14px] text-[#3B82F6]"></i>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
