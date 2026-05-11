'use client';

const tabs = ['Design', 'Customer', 'Manufacturer'];

interface WorkspaceTabsProps {
  active: string;
  onChange: (tab: string) => void;
}

export default function WorkspaceTabs({ active, onChange }: WorkspaceTabsProps) {
  return (
    <div className="flex items-center mb-6">
      <div className="flex items-center gap-1 p-1 rounded-full bg-[#F3F4F6] w-fit">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onChange(tab)}
            className={`px-5 py-2 rounded-full text-[13px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap ${
              active === tab
                ? 'text-white'
                : 'text-[#6B7280] hover:text-[#1A1A1A]'
            }`}
            style={active === tab ? { backgroundColor: '#3B82F6' } : {}}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}
