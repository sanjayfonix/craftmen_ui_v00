'use client';

import Link from 'next/link';

const designs = [
  {
    id: 1,
    image: 'https://readdy.ai/api/search-image?query=luxury%20solitaire%20diamond%20engagement%20ring%20gold%20band%20close%20up%20on%20warm%20cream%20beige%20fabric%20background%20soft%20natural%20light%20elegant%20jewelry%20photography%20minimal%20clean%20premium&width=480&height=640&seq=dg1&orientation=portrait',
    title: 'Custom engagement Ring',
    customer: 'Sarah Mitchell',
    requestId: 'REQ123',
    time: '2 hours ago',
    status: 'Approved' as const,
  },
  {
    id: 2,
    image: 'https://readdy.ai/api/search-image?query=delicate%20gold%20drop%20earrings%20with%20small%20floral%20leaf%20design%20on%20soft%20warm%20taupe%20beige%20background%20elegant%20jewelry%20photography%20minimal%20studio%20light%20luxury%20premium%20portrait&width=480&height=640&seq=dg2&orientation=portrait',
    title: 'Custom engagement Ring',
    customer: 'Sarah Mitchell',
    requestId: 'REQ123',
    time: '2 hours ago',
    status: 'Approved' as const,
  },
  {
    id: 3,
    image: 'https://readdy.ai/api/search-image?query=luxury%20oval%20diamond%20engagement%20ring%20with%20halo%20setting%20gold%20band%20on%20soft%20grey%20background%20professional%20jewelry%20photography%20studio%20light%20minimal%20elegant%20premium%20portrait&width=480&height=640&seq=dg3&orientation=portrait',
    title: 'Custom engagement Ring',
    customer: 'Sarah Mitchell',
    requestId: 'REQ123',
    time: '2 hours ago',
    status: 'Approved' as const,
  },
  {
    id: 4,
    image: 'https://readdy.ai/api/search-image?query=luxury%20stainless%20steel%20watch%20with%20blue%20dial%20roman%20numerals%20on%20white%20glove%20hand%20elegant%20timepiece%20photography%20minimal%20clean%20background%20premium%20professional%20portrait&width=480&height=640&seq=dg4&orientation=portrait',
    title: 'Custom engagement Ring',
    customer: 'Sarah Mitchell',
    requestId: 'REQ123',
    time: '2 hours ago',
    status: 'Approved' as const,
  },
  {
    id: 5,
    image: 'https://readdy.ai/api/search-image?query=elegant%20gold%20cursive%20letter%20M%20initial%20pendant%20necklace%20on%20soft%20cream%20background%20luxury%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20elegant%20portrait&width=480&height=640&seq=dg5&orientation=portrait',
    title: 'Custom engagement Ring',
    customer: 'Sarah Mitchell',
    requestId: 'REQ123',
    time: '2 hours ago',
    status: 'Approved' as const,
  },
  {
    id: 6,
    image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20phoenix%20bird%20wings%20angel%20pendant%20necklace%20on%20soft%20peach%20blush%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20portrait&width=480&height=640&seq=dg6&orientation=portrait',
    title: 'Custom engagement Ring',
    customer: 'Sarah Mitchell',
    requestId: 'REQ123',
    time: '2 hours ago',
    status: 'Approved' as const,
  },
];

export default function DesignGrid() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {designs.map((design) => (
        <Link key={design.id} href={`/requests?id=${design.requestId}`} className="block">
          <div
            className="relative overflow-hidden cursor-pointer group rounded-[14px]"
            style={{ aspectRatio: '3/3.3' }}
          >
            <img
              src={design.image}
              alt={design.title}
              className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to bottom, transparent 40%, rgba(240,235,228,0.72) 72%, rgba(232,226,218,0.95) 100%)',
              }}
            />
            <div
              className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-[3px] rounded-full text-[11px] font-semibold backdrop-blur-sm"
              style={{ backgroundColor: 'rgba(34,161,33,0.18)', color: '#22A121' }}
            >
              <span className="w-3 h-3 flex items-center justify-center ri-checkbox-circle-fill text-[10px]"></span>
              Approved
            </div>
            <div className="absolute bottom-0 left-0 right-0 px-3 pb-3">
              <h3
                className="text-[13.5px] font-bold text-[#1A1A1A] leading-snug"
                style={{ fontFamily: 'Satoshi, sans-serif' }}
              >
                {design.title}
              </h3>
              <p
                className="text-[11.5px] text-[#6B7280] mt-0.5"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {design.customer} · {design.requestId}
              </p>
              <p
                className="text-[10.5px] text-[#9CA3AF] mt-0.5"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {design.time}
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}