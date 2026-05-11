'use client';



interface DesignCardProps {
  image: string;
  title: string;
  customer: string;
  requestId: string;
  time: string;
  status: 'Approved' | 'Pending' | 'In Production';
}

const statusConfig = {
  Approved: { bg: 'rgba(34,161,33,0.18)', text: '#22A121', icon: 'ri-checkbox-circle-fill', label: 'Approved' },
  Pending: { bg: 'rgba(253,160,24,0.18)', text: '#FDA018', icon: 'ri-time-fill', label: 'Pending' },
  'In Production': { bg: 'rgba(59,130,246,0.18)', text: '#3B82F6', icon: 'ri-settings-3-fill', label: 'In Production' },
};

export default function DesignCard({ image, title, customer, requestId, time, status }: DesignCardProps) {
  const s = statusConfig[status];

  return (
    <div
      className="relative overflow-hidden cursor-pointer group"
      style={{ borderRadius: '18px', aspectRatio: '3/4' }}
    >
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
      />

      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, transparent 40%, rgba(240,235,228,0.72) 72%, rgba(232,226,218,0.95) 100%)',
        }}
      />

      <div
        className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full text-[11.5px] font-semibold backdrop-blur-sm"
        style={{ backgroundColor: s.bg, color: s.text }}
      >
        <span className={`w-3 h-3 flex items-center justify-center ${s.icon} text-[11px]`}></span>
        {s.label}
      </div>

      <div className="absolute bottom-0 left-0 right-0 px-4 pb-4">
        <h3
          className="text-[15px] font-bold text-[#1A1A1A] leading-snug"
          style={{ fontFamily: 'Satoshi, sans-serif' }}
        >
          {title}
        </h3>
        <p
          className="text-[12.5px] text-[#6B7280] mt-0.5"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {customer} – {requestId}
        </p>
        <p
          className="text-[11.5px] text-[#9CA3AF] mt-1"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {time}
        </p>
      </div>
    </div>
  );
}
