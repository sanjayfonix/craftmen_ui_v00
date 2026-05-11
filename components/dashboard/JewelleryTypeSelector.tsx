'use client';

const jewelleryTypes = [
  { label: 'Ring', icon: 'ri-vip-diamond-line' },
  { label: 'Pendant', icon: 'ri-heart-3-line' },
  { label: 'Earring', icon: 'ri-star-line' },
  { label: 'Bracelet', icon: 'ri-links-line' },
  { label: 'Necklace', icon: 'ri-loop-left-line' },
  { label: 'Watch', icon: 'ri-time-line' },
  { label: 'Grillz', icon: 'ri-sparkling-line' },
  { label: 'Chain', icon: 'ri-link-m' },
  { label: 'Brooch', icon: 'ri-flower-line' },
  { label: 'Anklet', icon: 'ri-footprint-line' },
  { label: 'Cuff', icon: 'ri-circle-line' },
];

interface JewelleryTypeSelectorProps {
  value: string;
  onChange: (type: string) => void;
}

export default function JewelleryTypeSelector({ value, onChange }: JewelleryTypeSelectorProps) {
  return (
    <div className="mb-5 pt-2">
      <p
        className="text-[11.5px] font-semibold text-[#9CA3AF] uppercase tracking-widest mb-3"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        Jewellery Type
      </p>
      <div className="grid grid-cols-6 gap-2.5 xl:grid-cols-11">
        {jewelleryTypes.map((item) => {
          const isActive = value === item.label;
          return (
            <button
              key={item.label}
              onClick={() => onChange(item.label)}
              className="flex flex-col items-center gap-1.5 py-2.5 px-1 rounded-[14px] transition-all duration-150 cursor-pointer group"
              style={{
                backgroundColor: isActive ? 'rgba(59,130,246,0.08)' : '#F8F9FB',
                border: isActive ? '1.5px solid rgba(59,130,246,0.35)' : '1.5px solid transparent',
                boxShadow: isActive ? '0 2px 8px rgba(59,130,246,0.10)' : '0 1px 3px rgba(0,0,0,0.04)',
              }}
            >
              <span
                className={`w-7 h-7 flex items-center justify-center rounded-[9px] transition-all duration-150 ${item.icon} text-[16px]`}
                style={{
                  backgroundColor: isActive ? 'rgba(59,130,246,0.12)' : '#ECEEF2',
                  color: isActive ? '#3B82F6' : '#94A3B8',
                }}
              ></span>
              <span
                className="text-[11px] font-medium leading-none whitespace-nowrap"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  color: isActive ? '#3B82F6' : '#6B7280',
                }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}