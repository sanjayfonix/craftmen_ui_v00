'use client';

interface KPICardProps {
  icon: string;
  label: string;
  value: string | number;
  sub?: string;
  isEmpty?: boolean;
}

function KPICard({ icon, label, value, sub, isEmpty }: KPICardProps) {
  return (
    <div className="rounded-xl px-4 py-3.5 flex items-center gap-3 bg-white border border-[#E5E7EB]">
      <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#EFF6FF]">
        <span className={`${icon} text-[15px] text-[#2563EB]`}></span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2">
          {isEmpty ? (
            <span className="text-[18px] font-semibold text-[#D1D5DB]" style={{ fontFamily: 'Satoshi, sans-serif' }}>—</span>
          ) : (
            <span className="text-[20px] font-bold text-[#111827]" style={{ fontFamily: 'Satoshi, sans-serif' }}>{value}</span>
          )}

        </div>
        <div className="text-[11.5px] text-[#9CA3AF] font-medium mt-0.5 truncate">{label}</div>
      </div>
    </div>
  );
}

interface GroupProps {
  title: string;
  children: React.ReactNode;
}

function KPIGroup({ title, children }: GroupProps) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 mb-2.5">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#9CA3AF]">{title}</span>
        <div className="flex-1 h-px bg-[#F3F4F6]"></div>
      </div>
      <div className="grid grid-cols-4 gap-3">{children}</div>
    </div>
  );
}

export default function AnalyticsKPISection() {
  return (
    <div>
      <KPIGroup title="Activity Metrics">
        <KPICard icon="ri-pencil-ruler-2-line" label="Total Renders" value="136" sub="+12 this week" />
        <KPICard icon="ri-send-plane-line" label="Designs Sent" value="118" sub="86.7% sent" />
        <KPICard icon="ri-checkbox-circle-line" label="Approval Rate" value="74%" sub="↑ 6% MoM" />
        <KPICard icon="ri-loader-4-line" label="Active Requests" value="14" sub="In progress" />
      </KPIGroup>
      <KPIGroup title="Conversion Metrics">
        <KPICard icon="ri-refresh-line" label="Total Refinements" value="" isEmpty={true} />
        <KPICard icon="ri-user-heart-line" label="Customers Engaged" value="89" sub="Active clients" />
        <KPICard icon="ri-hammer-line" label="Manufacturers Engaged" value="23" sub="Across 8 cities" />
        <KPICard icon="ri-archive-line" label="Archived / Completed" value="52" sub="All time" />
      </KPIGroup>
    </div>
  );
}
