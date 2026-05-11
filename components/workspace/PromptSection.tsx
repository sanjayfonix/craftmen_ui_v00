import { useState } from 'react';
import { RequestData } from '@/lib/requestsData';

interface PromptSectionProps {
  request: RequestData;
}

export default function PromptSection({ request }: PromptSectionProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [hiddenFromCustomer, setHiddenFromCustomer] = useState(false);
  const [copied, setCopied] = useState(false);

  return (
    <div
      className="rounded-[20px] mb-5 flex-shrink-0 overflow-hidden"
      style={{
        background: '#FAFAF8',
        boxShadow: '0px 2px 12px rgba(0,0,0,0.04), 0px 0px 1px rgba(0,0,0,0.06)',
        border: '1px solid rgba(0,0,0,0.04)',
      }}
    >
      <div
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex items-center justify-between px-6 py-4 cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 flex items-center justify-center rounded-[8px]"
            style={{ backgroundColor: 'rgba(107,114,128,0.08)' }}
          >
            <i className="ri-chat-quote-line text-[14px] text-[#6B7280]" />
          </div>
          <h3
            className="text-[13px] font-semibold text-[#1A1A1A]"
            style={{ fontFamily: 'Satoshi, sans-serif' }}
          >
            Design Prompt
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigator.clipboard.writeText(request.prompt).then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              });
            }}
            className="w-7 h-7 flex items-center justify-center rounded-[8px] hover:bg-black/[0.06] transition-colors cursor-pointer"
            title="Copy prompt"
          >
            <i className={`${copied ? 'ri-check-line text-[#16A34A]' : 'ri-file-copy-line text-[#9CA3AF]'} text-[14px]`} />
          </button>
          <span className="text-[11px] text-[#9CA3AF]">
            {collapsed ? 'Show' : 'Hide'}
          </span>
          <span className="w-5 h-5 flex items-center justify-center">
            <i
              className={`${collapsed ? 'ri-arrow-down-s-line' : 'ri-arrow-up-s-line'} text-[16px] text-[#9CA3AF] transition-transform duration-200`}
            />
          </span>
        </div>
      </div>

      {!collapsed && (
        <div className="px-6 pb-5">
          <div
            className="rounded-[14px] p-4 mb-3"
            style={{
              backgroundColor: '#F7F6F3',
              border: '1px solid rgba(0,0,0,0.04)',
            }}
          >
            <p
              className="text-[13px] text-[#374151] leading-relaxed"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {request.prompt}
            </p>
          </div>

          {request.referenceImage && (
            <div className="flex items-start gap-3 mb-3">
              <div className="relative w-16 h-16 rounded-[10px] overflow-hidden flex-shrink-0" style={{ border: '1px solid rgba(0,0,0,0.06)' }}>
                <img
                  src={request.referenceImage}
                  alt="Reference"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center h-16">
                <span className="text-[12px] font-medium text-[#1A1A1A]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Reference Image
                </span>
                <span className="text-[11px] text-[#9CA3AF]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Uploaded from dashboard
                </span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <span
                className="text-[11px] font-medium px-2.5 py-1 rounded-md"
                style={{
                  backgroundColor: 'rgba(59,130,246,0.08)',
                  color: '#3B82F6',
                }}
              >
                {request.type}
              </span>
              <span className="text-[11px] text-[#C4C4C4]">
                {request.drafts.find((d) => d.isCurrent)?.timestamp || request.date}
              </span>
            </div>

            <label className="flex items-center gap-2 cursor-pointer select-none">
              <div
                className={`w-8 h-[18px] rounded-full transition-colors duration-200 relative flex-shrink-0 ${
                  hiddenFromCustomer ? 'bg-[#3B82F6]' : 'bg-[#E5E7EB]'
                }`}
                onClick={() => setHiddenFromCustomer(!hiddenFromCustomer)}
              >
                <div
                  className={`absolute top-[2px] w-[14px] h-[14px] rounded-full bg-white transition-transform duration-200 ${
                    hiddenFromCustomer ? 'translate-x-[15px]' : 'translate-x-[2px]'
                  }`}
                />
              </div>
              <span className="text-[12px] text-[#6B7280] font-medium">
                Hide from Customer
              </span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}