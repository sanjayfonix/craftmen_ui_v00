export interface ProductionStep {
  label: string;
  date: string;
  done: boolean;
  active: boolean;
}

export interface ManufacturerRequest {
  id: string;
  type: string;
  dateSent: string;
  status: 'Sent' | 'Viewed' | 'Quote Received' | 'Approved' | 'In Production' | 'Completed';
  statusColor: string;
  statusBg: string;
  image: string;
  statusNote: string;
  statusNoteColor: string;
  statusNoteBg: string;
  latestNote: string;
  timeline: ProductionStep[];
}

export interface Manufacturer {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  email: string;
  emails?: { label: string; value: string }[];
  phone: string;
  location: string;
  specialty: string;
  status: 'Available' | 'Busy' | 'Delayed';
  verified?: boolean;
  lastActivity: string;
  totalRequests: number;
  completedRequests: number;
  pendingRequests: number;
  totalProfit: string;
  avgResponseTime: string;
  requests: ManufacturerRequest[];
}

export const SPECIALTIES = [
  { label: 'Gold Specialist', color: '#D97706', bg: 'rgba(217,119,6,0.08)' },
  { label: 'Gemstone Specialist', color: '#059669', bg: 'rgba(5,150,105,0.08)' },
  { label: 'Platinum Specialist', color: '#6B7280', bg: 'rgba(107,114,128,0.08)' },
  { label: 'Diamond Setting', color: '#3B82F6', bg: 'rgba(59,130,246,0.08)' },
  { label: 'Colored Gemstones', color: '#EC4899', bg: 'rgba(236,72,153,0.08)' },
  { label: 'Pearl Jewelry', color: '#06B6D4', bg: 'rgba(6,182,212,0.08)' },
  { label: 'Silver Specialist', color: '#64748B', bg: 'rgba(100,116,139,0.08)' },
  { label: 'Enamel Work', color: '#F59E0B', bg: 'rgba(245,158,11,0.08)' },
];

export const MANUFACTURERS: Manufacturer[] = [
  {
    id: 'm1',
    name: 'ArtisanGold Co.',
    initials: 'AG',
    avatarColor: '#BFDBFE',
    email: 'orders@artisangold.it',
    emails: [
      { label: 'Orders', value: 'orders@artisangold.it' },
      { label: 'Production', value: 'production@artisangold.it' },
    ],
    phone: '+39 02 4567 8901',
    location: 'Milan, Italy',
    specialty: 'Gold Specialist',
    status: 'Busy',
    lastActivity: 'Apr 28, 2026',
    totalRequests: 6,
    completedRequests: 2,
    pendingRequests: 1,
    totalProfit: '$28,400',
    avgResponseTime: '18 hrs',
    requests: [
      {
        id: 'JCJ-136',
        type: 'Pendant',
        dateSent: 'Apr 20, 2026',
        status: 'In Production',
        statusColor: '#7C3AED',
        statusBg: 'rgba(139,92,246,0.10)',
        image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20diamond%20pendant%20necklace%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail&width=80&height=80&seq=mreq_ag1&orientation=squarish',
        statusNote: 'Currently in active production phase',
        statusNoteColor: '#7C3AED',
        statusNoteBg: 'rgba(139,92,246,0.08)',
        latestNote: 'Casting completed. Stone setting begins tomorrow. Estimated completion Apr 30.',
        timeline: [
          { label: 'Request Sent', date: 'Apr 20, 2026', done: true, active: false },
          { label: 'Manufacturer Viewed', date: 'Apr 21, 2026', done: true, active: false },
          { label: 'Quote Submitted', date: 'Apr 22, 2026', done: true, active: false },
          { label: 'Approved', date: 'Apr 23, 2026', done: true, active: false },
          { label: 'Production Started', date: 'Apr 25, 2026', done: true, active: true },
          { label: 'Completed', date: 'Est. Apr 30, 2026', done: false, active: false },
        ],
      },
      {
        id: 'JCJ-122',
        type: 'Ring',
        dateSent: 'Mar 10, 2026',
        status: 'Completed',
        statusColor: '#16A34A',
        statusBg: 'rgba(34,197,94,0.10)',
        image: 'https://readdy.ai/api/search-image?query=luxury%20diamond%20solitaire%20ring%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail&width=80&height=80&seq=mreq_ag2&orientation=squarish',
        statusNote: 'Order fulfilled and delivered',
        statusNoteColor: '#16A34A',
        statusNoteBg: 'rgba(34,197,94,0.08)',
        latestNote: 'Piece delivered to client on Mar 28. Quality inspection passed. Client confirmed receipt.',
        timeline: [
          { label: 'Request Sent', date: 'Mar 10, 2026', done: true, active: false },
          { label: 'Manufacturer Viewed', date: 'Mar 11, 2026', done: true, active: false },
          { label: 'Quote Submitted', date: 'Mar 12, 2026', done: true, active: false },
          { label: 'Approved', date: 'Mar 13, 2026', done: true, active: false },
          { label: 'Production Started', date: 'Mar 15, 2026', done: true, active: false },
          { label: 'Completed', date: 'Mar 28, 2026', done: true, active: true },
        ],
      },
      {
        id: 'JCJ-118',
        type: 'Earring',
        dateSent: 'Feb 18, 2026',
        status: 'Completed',
        statusColor: '#16A34A',
        statusBg: 'rgba(34,197,94,0.10)',
        image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20drop%20earrings%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail&width=80&height=80&seq=mreq_ag3&orientation=squarish',
        statusNote: 'Order fulfilled and delivered',
        statusNoteColor: '#16A34A',
        statusNoteBg: 'rgba(34,197,94,0.08)',
        latestNote: 'Earrings delivered Feb 28. Client Elena Whitmore confirmed receipt and satisfaction.',
        timeline: [
          { label: 'Request Sent', date: 'Feb 18, 2026', done: true, active: false },
          { label: 'Manufacturer Viewed', date: 'Feb 19, 2026', done: true, active: false },
          { label: 'Quote Submitted', date: 'Feb 20, 2026', done: true, active: false },
          { label: 'Approved', date: 'Feb 21, 2026', done: true, active: false },
          { label: 'Production Started', date: 'Feb 22, 2026', done: true, active: false },
          { label: 'Completed', date: 'Feb 28, 2026', done: true, active: true },
        ],
      },
    ],
  },
  {
    id: 'm2',
    name: 'GemCraft Paris',
    initials: 'GP',
    avatarColor: '#BFDBFE',
    email: 'studio@gemcraftparis.fr',
    emails: [
      { label: 'Studio', value: 'studio@gemcraftparis.fr' },
      { label: 'Quotes', value: 'quotes@gemcraftparis.fr' },
    ],
    phone: '+33 1 55 43 21 00',
    location: 'Paris, France',
    specialty: 'Gemstone Specialist',
    status: 'Busy',
    lastActivity: 'Apr 27, 2026',
    totalRequests: 5,
    completedRequests: 0,
    pendingRequests: 2,
    totalProfit: '$41,200',
    avgResponseTime: '12 hrs',
    requests: [
      {
        id: 'JCJ-134',
        type: 'Earring',
        dateSent: 'Apr 22, 2026',
        status: 'In Production',
        statusColor: '#7C3AED',
        statusBg: 'rgba(139,92,246,0.10)',
        image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20chandelier%20drop%20earrings%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail&width=80&height=80&seq=mreq_gp1&orientation=squarish',
        statusNote: 'Emerald setting in progress',
        statusNoteColor: '#7C3AED',
        statusNoteBg: 'rgba(139,92,246,0.08)',
        latestNote: 'Emerald stones sourced and verified. Pavé diamond setting begins Apr 28. On schedule.',
        timeline: [
          { label: 'Request Sent', date: 'Apr 22, 2026', done: true, active: false },
          { label: 'Manufacturer Viewed', date: 'Apr 22, 2026', done: true, active: false },
          { label: 'Quote Submitted', date: 'Apr 23, 2026', done: true, active: false },
          { label: 'Approved', date: 'Apr 24, 2026', done: true, active: false },
          { label: 'Production Started', date: 'Apr 26, 2026', done: true, active: true },
          { label: 'Completed', date: 'Est. May 8, 2026', done: false, active: false },
        ],
      },
      {
        id: 'JCJ-120',
        type: 'Necklace',
        dateSent: 'Apr 10, 2026',
        status: 'In Production',
        statusColor: '#7C3AED',
        statusBg: 'rgba(139,92,246,0.10)',
        image: 'https://readdy.ai/api/search-image?query=luxury%20layered%20gold%20necklace%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail&width=80&height=80&seq=mreq_gp2&orientation=squarish',
        statusNote: 'Chain assembly underway',
        statusNoteColor: '#7C3AED',
        statusNoteBg: 'rgba(139,92,246,0.08)',
        latestNote: 'Three-layer chain assembly 60% complete. Pearl pendant setting next week.',
        timeline: [
          { label: 'Request Sent', date: 'Apr 10, 2026', done: true, active: false },
          { label: 'Manufacturer Viewed', date: 'Apr 11, 2026', done: true, active: false },
          { label: 'Quote Submitted', date: 'Apr 12, 2026', done: true, active: false },
          { label: 'Approved', date: 'Apr 14, 2026', done: true, active: false },
          { label: 'Production Started', date: 'Apr 16, 2026', done: true, active: true },
          { label: 'Completed', date: 'Est. May 5, 2026', done: false, active: false },
        ],
      },
    ],
  },
  {
    id: 'm3',
    name: 'PlatinumCraft Ltd.',
    initials: 'PC',
    avatarColor: '#BFDBFE',
    email: 'production@platinumcraft.ch',
    emails: [
      { label: 'Production', value: 'production@platinumcraft.ch' },
    ],
    phone: '+41 44 123 4567',
    location: 'Zurich, Switzerland',
    specialty: 'Platinum Specialist',
    status: 'Available',
    lastActivity: 'Apr 26, 2026',
    totalRequests: 4,
    completedRequests: 1,
    pendingRequests: 1,
    totalProfit: '$19,600',
    avgResponseTime: '8 hrs',
    requests: [
      {
        id: 'JCJ-135',
        type: 'Ring',
        dateSent: 'Apr 24, 2026',
        status: 'Quote Received',
        statusColor: '#D97706',
        statusBg: 'rgba(253,160,24,0.14)',
        image: 'https://readdy.ai/api/search-image?query=luxury%20solitaire%20diamond%20engagement%20ring%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail&width=80&height=80&seq=mreq_pc1&orientation=squarish',
        statusNote: 'Awaiting client approval on quote',
        statusNoteColor: '#D97706',
        statusNoteBg: 'rgba(253,160,24,0.08)',
        latestNote: 'Quote submitted: $9,800 for platinum 950 band with 1.2ct princess cut. Awaiting Marcus Hale approval.',
        timeline: [
          { label: 'Request Sent', date: 'Apr 24, 2026', done: true, active: false },
          { label: 'Manufacturer Viewed', date: 'Apr 25, 2026', done: true, active: false },
          { label: 'Quote Submitted', date: 'Apr 26, 2026', done: true, active: true },
          { label: 'Approved', date: '—', done: false, active: false },
          { label: 'Production Started', date: '—', done: false, active: false },
          { label: 'Completed', date: 'Est. May 18, 2026', done: false, active: false },
        ],
      },
      {
        id: 'JCJ-126',
        type: 'Stud',
        dateSent: 'Apr 14, 2026',
        status: 'Completed',
        statusColor: '#16A34A',
        statusBg: 'rgba(34,197,94,0.10)',
        image: 'https://readdy.ai/api/search-image?query=luxury%20diamond%20stud%20earrings%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail&width=80&height=80&seq=mreq_pc2&orientation=squarish',
        statusNote: 'Order fulfilled and delivered',
        statusNoteColor: '#16A34A',
        statusNoteBg: 'rgba(34,197,94,0.08)',
        latestNote: 'Diamond studs completed and shipped Apr 30. GIA certificates included in package.',
        timeline: [
          { label: 'Request Sent', date: 'Apr 14, 2026', done: true, active: false },
          { label: 'Manufacturer Viewed', date: 'Apr 14, 2026', done: true, active: false },
          { label: 'Quote Submitted', date: 'Apr 15, 2026', done: true, active: false },
          { label: 'Approved', date: 'Apr 16, 2026', done: true, active: false },
          { label: 'Production Started', date: 'Apr 17, 2026', done: true, active: false },
          { label: 'Completed', date: 'Apr 30, 2026', done: true, active: true },
        ],
      },
    ],
  },
  {
    id: 'm4',
    name: 'DiamondSet Inc.',
    initials: 'DS',
    avatarColor: '#BFDBFE',
    email: 'info@diamondset.be',
    emails: [
      { label: 'Info', value: 'info@diamondset.be' },
      { label: 'Sales', value: 'sales@diamondset.be' },
    ],
    phone: '+32 3 234 5678',
    location: 'Antwerp, Belgium',
    specialty: 'Diamond Setting',
    status: 'Delayed',
    lastActivity: 'Apr 25, 2026',
    totalRequests: 3,
    completedRequests: 0,
    pendingRequests: 1,
    totalProfit: '$8,900',
    avgResponseTime: '32 hrs',
    requests: [
      {
        id: 'JCJ-133',
        type: 'Bracelet',
        dateSent: 'Apr 21, 2026',
        status: 'Quote Received',
        statusColor: '#D97706',
        statusBg: 'rgba(253,160,24,0.14)',
        image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20diamond%20tennis%20bracelet%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail&width=80&height=80&seq=mreq_ds1&orientation=squarish',
        statusNote: 'Awaiting Manufacturer Response',
        statusNoteColor: '#D97706',
        statusNoteBg: 'rgba(253,160,24,0.08)',
        latestNote: 'Quote received for 5ct channel-set bracelet: $13,500. Pending Isabelle Chen approval. Note: slight delay due to diamond sourcing.',
        timeline: [
          { label: 'Request Sent', date: 'Apr 21, 2026', done: true, active: false },
          { label: 'Manufacturer Viewed', date: 'Apr 23, 2026', done: true, active: false },
          { label: 'Quote Submitted', date: 'Apr 25, 2026', done: true, active: true },
          { label: 'Approved', date: '—', done: false, active: false },
          { label: 'Production Started', date: '—', done: false, active: false },
          { label: 'Completed', date: 'Est. May 25, 2026', done: false, active: false },
        ],
      },
    ],
  },
  {
    id: 'm5',
    name: 'RubyMasters Florence',
    initials: 'RM',
    avatarColor: '#BFDBFE',
    email: 'craft@rubymasters.it',
    emails: [
      { label: 'Craft', value: 'craft@rubymasters.it' },
      { label: 'Orders', value: 'orders@rubymasters.it' },
    ],
    phone: '+39 055 987 6543',
    location: 'Florence, Italy',
    specialty: 'Colored Gemstones',
    status: 'Available',
    lastActivity: 'Apr 24, 2026',
    totalRequests: 4,
    completedRequests: 1,
    pendingRequests: 1,
    totalProfit: '$33,750',
    avgResponseTime: '14 hrs',
    requests: [
      {
        id: 'JCJ-131',
        type: 'Ring',
        dateSent: 'Apr 18, 2026',
        status: 'Approved',
        statusColor: '#3B82F6',
        statusBg: 'rgba(59,130,246,0.10)',
        image: 'https://readdy.ai/api/search-image?query=luxury%20rose%20gold%20ruby%20ring%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail&width=80&height=80&seq=mreq_rm1&orientation=squarish',
        statusNote: 'Approved — awaiting production start',
        statusNoteColor: '#3B82F6',
        statusNoteBg: 'rgba(59,130,246,0.08)',
        latestNote: 'Design approved by Valentina Rossi. Ruby sourced from Mozambique, 2ct oval, vivid red. Production slot confirmed for May 2.',
        timeline: [
          { label: 'Request Sent', date: 'Apr 18, 2026', done: true, active: false },
          { label: 'Manufacturer Viewed', date: 'Apr 19, 2026', done: true, active: false },
          { label: 'Quote Submitted', date: 'Apr 20, 2026', done: true, active: false },
          { label: 'Approved', date: 'Apr 23, 2026', done: true, active: true },
          { label: 'Production Started', date: 'Est. May 2, 2026', done: false, active: false },
          { label: 'Completed', date: 'Est. May 10, 2026', done: false, active: false },
        ],
      },
      {
        id: 'JCJ-124',
        type: 'Brooch',
        dateSent: 'Feb 28, 2026',
        status: 'Completed',
        statusColor: '#16A34A',
        statusBg: 'rgba(34,197,94,0.10)',
        image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20diamond%20brooch%20pin%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail&width=80&height=80&seq=mreq_rm2&orientation=squarish',
        statusNote: 'Order fulfilled and delivered',
        statusNoteColor: '#16A34A',
        statusNoteBg: 'rgba(34,197,94,0.08)',
        latestNote: 'Brooch delivered to Valentina Rossi on Mar 15. Sapphire and diamond quality verified. Client delighted.',
        timeline: [
          { label: 'Request Sent', date: 'Feb 28, 2026', done: true, active: false },
          { label: 'Manufacturer Viewed', date: 'Mar 1, 2026', done: true, active: false },
          { label: 'Quote Submitted', date: 'Mar 2, 2026', done: true, active: false },
          { label: 'Approved', date: 'Mar 3, 2026', done: true, active: false },
          { label: 'Production Started', date: 'Mar 5, 2026', done: true, active: false },
          { label: 'Completed', date: 'Mar 15, 2026', done: true, active: true },
        ],
      },
    ],
  },
  {
    id: 'm6',
    name: 'PearlHouse Tokyo',
    initials: 'PT',
    avatarColor: '#BFDBFE',
    email: 'orders@pearlhouse.jp',
    emails: [
      { label: 'Orders', value: 'orders@pearlhouse.jp' },
      { label: 'Support', value: 'support@pearlhouse.jp' },
    ],
    phone: '+81 3 5678 9012',
    location: 'Tokyo, Japan',
    specialty: 'Pearl Jewelry',
    status: 'Available',
    lastActivity: 'Apr 23, 2026',
    totalRequests: 2,
    completedRequests: 0,
    pendingRequests: 1,
    totalProfit: '$5,200',
    avgResponseTime: '10 hrs',
    requests: [
      {
        id: 'JCJ-132',
        type: 'Necklace',
        dateSent: 'Apr 20, 2026',
        status: 'Sent',
        statusColor: '#6B7280',
        statusBg: 'rgba(107,114,128,0.10)',
        image: 'https://readdy.ai/api/search-image?query=luxury%20layered%20gold%20necklace%20chain%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail&width=80&height=80&seq=mreq_pt1&orientation=squarish',
        statusNote: 'Awaiting Manufacturer Response',
        statusNoteColor: '#D97706',
        statusNoteBg: 'rgba(253,160,24,0.08)',
        latestNote: 'Request sent Apr 20. Awaiting initial review and quote from PearlHouse Tokyo team.',
        timeline: [
          { label: 'Request Sent', date: 'Apr 20, 2026', done: true, active: true },
          { label: 'Manufacturer Viewed', date: '—', done: false, active: false },
          { label: 'Quote Submitted', date: '—', done: false, active: false },
          { label: 'Approved', date: '—', done: false, active: false },
          { label: 'Production Started', date: '—', done: false, active: false },
          { label: 'Completed', date: 'Est. May 30, 2026', done: false, active: false },
        ],
      },
    ],
  },
];