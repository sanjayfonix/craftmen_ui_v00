export type RequestStatus =
  | 'Draft'
  | 'Generating'
  | 'Ready for Review'
  | 'Sent to Customer'
  | 'Approved'
  | 'Rejected'
  | 'Sent to Manufacturer'
  | 'Completed';

export interface Draft {
  version: string;
  label: string;
  image: string;
  timestamp: string;
  isCurrent: boolean;
}

export interface DesignSpec {
  label: string;
  value: string;
}

export interface CustomerInfo {
  name: string;
  role: string;
  email: string;
  phone: string;
  location: string;
  avatar: string;
}

export interface ManufacturerInfo {
  name: string;
  specialty: string;
  location: string;
  delivery: string;
  verified: boolean;
}

export interface AngleView {
  id: string;
  label: string;
  image: string;
}

export interface RequestData {
  id: string;
  type: string;
  status: RequestStatus;
  date: string;
  listImage: string;
  mainImage: string;
  prompt: string;
  referenceImage?: string;
  angles: AngleView[];
  drafts: Draft[];
  customer: CustomerInfo;
  manufacturer: ManufacturerInfo;
  specs: DesignSpec[];
}

export let ALL_REQUESTS: RequestData[] = [

  {
    id: 'JCJ-136',
    type: 'Pendant',
    status: 'Generating',
    date: 'Apr 29, 2026',
    listImage: 'https://readdy.ai/api/search-image?query=luxury%20gold%20diamond%20pendant%20necklace%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail&width=80&height=80&seq=req136&orientation=squarish',
    mainImage: 'https://readdy.ai/api/search-image?query=luxury%20gold%20diamond%20pendant%20necklace%20with%20intricate%20filigree%20design%20on%20soft%20warm%20beige%20cream%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium%20high%20resolution%20product%20shot&width=600&height=600&seq=main136&orientation=squarish',
    prompt: 'Design a luxury 18k gold pendant with a 0.5ct round diamond in a prong setting, surrounded by delicate filigree work. The piece should feel timeless and elegant, suitable for a VIP client.',
    angles: [
      { id: 'front', label: 'Front View', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20diamond%20pendant%20necklace%20front%20view%20on%20soft%20warm%20beige%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a136_front&orientation=squarish' },
      { id: 'side', label: 'Side View', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20diamond%20pendant%20necklace%20side%20profile%20view%20on%20soft%20warm%20beige%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a136_side&orientation=squarish' },
      { id: 'worn', label: 'Worn View', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20diamond%20pendant%20necklace%20worn%20on%20neck%20model%20elegant%20minimal%20studio%20light%20soft%20beige%20background%20premium%20jewelry%20photography&width=400&height=400&seq=a136_worn&orientation=squarish' },
    ],
    drafts: [
      { version: 'V1', label: 'Initial', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20diamond%20pendant%20necklace%20initial%20sketch%20concept%20on%20soft%20warm%20beige%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d136_v1&orientation=squarish', timestamp: 'Apr 26, 2:30 PM', isCurrent: false },
      { version: 'V2', label: 'Revised', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20diamond%20pendant%20necklace%20revised%20design%20on%20soft%20warm%20beige%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d136_v2&orientation=squarish', timestamp: 'Apr 27, 10:15 AM', isCurrent: false },
      { version: 'V3', label: 'Current', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20diamond%20pendant%20necklace%20final%20refined%20design%20on%20soft%20warm%20beige%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d136_v3&orientation=squarish', timestamp: 'Apr 28, 9:00 AM', isCurrent: true },
    ],
    customer: { name: 'Elena Whitmore', role: 'VIP Client', email: 'elena@luxebrand.com', phone: '+1 (310) 884-2201', location: 'Beverly Hills, CA', avatar: 'https://readdy.ai/api/search-image?query=professional%20woman%20portrait%20headshot%20warm%20neutral%20background%20soft%20light%20elegant%20minimal%20small%20avatar&width=80&height=80&seq=cust136&orientation=squarish' },
    manufacturer: { name: 'ArtisanGold Co.', specialty: 'Gold Specialist', location: 'Milan, Italy', delivery: 'May 12, 2026', verified: true },
    specs: [
      { label: 'Category', value: 'Pendant' },
      { label: 'Metal', value: '18k Gold' },
      { label: 'Stone', value: 'Diamond – 0.5ct' },
      { label: 'Setting', value: 'Prong / Filigree' },
      { label: 'Budget', value: '$4,200 – $5,800' },
    ],
  },
  {
    id: 'JCJ-135',
    type: 'Ring',
    status: 'Ready for Review',
    date: 'Apr 28, 2026',
    listImage: 'https://readdy.ai/api/search-image?query=luxury%20solitaire%20diamond%20engagement%20ring%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail&width=80&height=80&seq=req135&orientation=squarish',
    mainImage: 'https://readdy.ai/api/search-image?query=luxury%20solitaire%20diamond%20engagement%20ring%20platinum%20band%20on%20soft%20warm%20cream%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium%20high%20resolution%20product%20shot&width=600&height=600&seq=main135&orientation=squarish',
    prompt: 'Create a classic solitaire engagement ring with a 1.2ct princess-cut diamond on a platinum band. Clean, timeless design with a subtle milgrain edge detail.',
    angles: [
      { id: 'front', label: 'Front View', image: 'https://readdy.ai/api/search-image?query=luxury%20solitaire%20diamond%20engagement%20ring%20front%20view%20on%20soft%20warm%20cream%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a135_front&orientation=squarish' },
      { id: 'side', label: 'Side View', image: 'https://readdy.ai/api/search-image?query=luxury%20solitaire%20diamond%20engagement%20ring%20side%20profile%20view%20on%20soft%20warm%20cream%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a135_side&orientation=squarish' },
      { id: 'worn', label: 'Worn View', image: 'https://readdy.ai/api/search-image?query=luxury%20solitaire%20diamond%20engagement%20ring%20worn%20on%20finger%20model%20elegant%20minimal%20studio%20light%20soft%20cream%20background%20premium%20jewelry%20photography&width=400&height=400&seq=a135_worn&orientation=squarish' },
    ],
    drafts: [
      { version: 'V1', label: 'Sketch', image: 'https://readdy.ai/api/search-image?query=luxury%20solitaire%20diamond%20engagement%20ring%20initial%20sketch%20concept%20on%20soft%20warm%20cream%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d135_v1&orientation=squarish', timestamp: 'Apr 25, 11:00 AM', isCurrent: false },
      { version: 'V2', label: 'Refined', image: 'https://readdy.ai/api/search-image?query=luxury%20solitaire%20diamond%20engagement%20ring%20refined%20design%20on%20soft%20warm%20cream%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d135_v2&orientation=squarish', timestamp: 'Apr 27, 3:45 PM', isCurrent: true },
    ],
    customer: { name: 'Marcus Hale', role: 'Premium Client', email: 'marcus@haleindustries.com', phone: '+1 (212) 556-7890', location: 'New York, NY', avatar: 'https://readdy.ai/api/search-image?query=professional%20man%20portrait%20headshot%20warm%20neutral%20background%20soft%20light%20elegant%20minimal%20small%20avatar&width=80&height=80&seq=cust135&orientation=squarish' },
    manufacturer: { name: 'PlatinumCraft Ltd.', specialty: 'Platinum Specialist', location: 'Zurich, Switzerland', delivery: 'May 18, 2026', verified: true },
    specs: [
      { label: 'Category', value: 'Ring' },
      { label: 'Metal', value: 'Platinum 950' },
      { label: 'Stone', value: 'Diamond – 1.2ct' },
      { label: 'Cut', value: 'Princess Cut' },
      { label: 'Budget', value: '$8,500 – $11,000' },
    ],
  },
  {
    id: 'JCJ-134',
    type: 'Earring',
    status: 'Sent to Customer',
    date: 'Apr 27, 2026',
    listImage: 'https://readdy.ai/api/search-image?query=luxury%20gold%20drop%20earrings%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail%20small&width=80&height=80&seq=req134&orientation=squarish',
    mainImage: 'https://readdy.ai/api/search-image?query=luxury%20gold%20chandelier%20drop%20earrings%20with%20emerald%20stones%20on%20soft%20warm%20ivory%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium%20high%20resolution%20product%20shot&width=600&height=600&seq=main134&orientation=squarish',
    prompt: 'Design a pair of 18k yellow gold chandelier drop earrings featuring emerald-cut emeralds surrounded by pavé diamonds. Statement piece for a gala event.',
    angles: [
      { id: 'front', label: 'Front View', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20chandelier%20drop%20earrings%20with%20emerald%20stones%20front%20view%20on%20soft%20warm%20ivory%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a134_front&orientation=squarish' },
      { id: 'side', label: 'Side View', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20chandelier%20drop%20earrings%20with%20emerald%20stones%20side%20view%20on%20soft%20warm%20ivory%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a134_side&orientation=squarish' },
      { id: 'worn', label: 'Worn View', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20chandelier%20drop%20earrings%20with%20emerald%20stones%20worn%20on%20model%20ear%20elegant%20minimal%20studio%20light%20soft%20ivory%20background%20premium%20jewelry%20photography&width=400&height=400&seq=a134_worn&orientation=squarish' },
    ],
    drafts: [
      { version: 'V1', label: 'Concept', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20chandelier%20drop%20earrings%20concept%20sketch%20on%20soft%20warm%20ivory%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d134_v1&orientation=squarish', timestamp: 'Apr 22, 9:30 AM', isCurrent: false },
      { version: 'V2', label: 'Detailed', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20chandelier%20drop%20earrings%20detailed%20design%20on%20soft%20warm%20ivory%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d134_v2&orientation=squarish', timestamp: 'Apr 24, 2:00 PM', isCurrent: false },
      { version: 'V3', label: 'Approved', image: 'https://readdy.ai/api/search-image?query=luxury%20gold%20chandelier%20drop%20earrings%20approved%20final%20design%20on%20soft%20warm%20ivory%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d134_v3&orientation=squarish', timestamp: 'Apr 26, 4:15 PM', isCurrent: true },
    ],
    customer: { name: 'Sophia Laurent', role: 'Elite Client', email: 'sophia@laurentgroup.fr', phone: '+33 1 42 86 55 10', location: 'Paris, France', avatar: 'https://readdy.ai/api/search-image?query=elegant%20french%20woman%20portrait%20headshot%20warm%20neutral%20background%20soft%20light%20minimal%20small%20avatar&width=80&height=80&seq=cust134&orientation=squarish' },
    manufacturer: { name: 'GemCraft Paris', specialty: 'Gemstone Specialist', location: 'Paris, France', delivery: 'May 8, 2026', verified: true },
    specs: [
      { label: 'Category', value: 'Earring' },
      { label: 'Metal', value: '18k Yellow Gold' },
      { label: 'Stone', value: 'Emerald + Pavé Diamond' },
      { label: 'Style', value: 'Chandelier Drop' },
      { label: 'Budget', value: '$6,000 – $8,500' },
    ],
  },
  {
    id: 'JCJ-133',
    type: 'Bracelet',
    status: 'Approved',
    date: 'Apr 26, 2026',
    listImage: 'https://readdy.ai/api/search-image?query=luxury%20gold%20diamond%20tennis%20bracelet%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail%20small&width=80&height=80&seq=req133&orientation=squarish',
    mainImage: 'https://readdy.ai/api/search-image?query=luxury%20diamond%20tennis%20bracelet%20white%20gold%20channel%20set%20on%20soft%20warm%20white%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium%20high%20resolution%20product%20shot&width=600&height=600&seq=main133&orientation=squarish',
    prompt: 'Classic diamond tennis bracelet in 18k white gold with channel-set round brilliant diamonds totaling 5ct. Secure box clasp with safety catch.',
    angles: [
      { id: 'front', label: 'Top View', image: 'https://readdy.ai/api/search-image?query=luxury%20diamond%20tennis%20bracelet%20white%20gold%20top%20view%20on%20soft%20warm%20white%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a133_front&orientation=squarish' },
      { id: 'side', label: 'Side View', image: 'https://readdy.ai/api/search-image?query=luxury%20diamond%20tennis%20bracelet%20white%20gold%20side%20view%20on%20soft%20warm%20white%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a133_side&orientation=squarish' },
      { id: 'worn', label: 'Worn View', image: 'https://readdy.ai/api/search-image?query=luxury%20diamond%20tennis%20bracelet%20white%20gold%20worn%20on%20wrist%20model%20elegant%20minimal%20studio%20light%20soft%20white%20background%20premium%20jewelry%20photography&width=400&height=400&seq=a133_worn&orientation=squarish' },
    ],
    drafts: [
      { version: 'V1', label: 'Draft', image: 'https://readdy.ai/api/search-image?query=luxury%20diamond%20tennis%20bracelet%20white%20gold%20draft%20design%20on%20soft%20warm%20white%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d133_v1&orientation=squarish', timestamp: 'Apr 24, 10:00 AM', isCurrent: true },
    ],
    customer: { name: 'Isabelle Chen', role: 'Regular Client', email: 'isabelle.chen@gmail.com', phone: '+1 (415) 772-3344', location: 'San Francisco, CA', avatar: 'https://readdy.ai/api/search-image?query=asian%20woman%20professional%20portrait%20headshot%20warm%20neutral%20background%20soft%20light%20elegant%20minimal%20small%20avatar&width=80&height=80&seq=cust133&orientation=squarish' },
    manufacturer: { name: 'DiamondSet Inc.', specialty: 'Diamond Setting', location: 'Antwerp, Belgium', delivery: 'May 25, 2026', verified: false },
    specs: [
      { label: 'Category', value: 'Bracelet' },
      { label: 'Metal', value: '18k White Gold' },
      { label: 'Stone', value: 'Diamond – 5ct total' },
      { label: 'Setting', value: 'Channel Set' },
      { label: 'Budget', value: '$12,000 – $16,000' },
    ],
  },
  {
    id: 'JCJ-132',
    type: 'Necklace',
    status: 'Sent to Manufacturer',
    date: 'Apr 25, 2026',
    listImage: 'https://readdy.ai/api/search-image?query=luxury%20layered%20gold%20necklace%20chain%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail%20small&width=80&height=80&seq=req132&orientation=squarish',
    mainImage: 'https://readdy.ai/api/search-image?query=luxury%20layered%20gold%20chain%20necklace%20with%20pearl%20pendant%20on%20soft%20warm%20linen%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium%20high%20resolution%20product%20shot&width=600&height=600&seq=main132&orientation=squarish',
    prompt: 'Layered 14k gold necklace set with a freshwater pearl drop pendant. Three chain lengths: 16", 18", 20". Delicate and feminine for everyday luxury wear.',
    angles: [
      { id: 'front', label: 'Front View', image: 'https://readdy.ai/api/search-image?query=luxury%20layered%20gold%20chain%20necklace%20with%20pearl%20pendant%20front%20view%20on%20soft%20warm%20linen%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a132_front&orientation=squarish' },
      { id: 'side', label: 'Detail View', image: 'https://readdy.ai/api/search-image?query=luxury%20layered%20gold%20chain%20necklace%20with%20pearl%20pendant%20detail%20close%20up%20on%20soft%20warm%20linen%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a132_side&orientation=squarish' },
      { id: 'worn', label: 'Worn View', image: 'https://readdy.ai/api/search-image?query=luxury%20layered%20gold%20chain%20necklace%20with%20pearl%20pendant%20worn%20on%20neck%20model%20elegant%20minimal%20studio%20light%20soft%20linen%20background%20premium%20jewelry%20photography&width=400&height=400&seq=a132_worn&orientation=squarish' },
    ],
    drafts: [
      { version: 'V1', label: 'Initial', image: 'https://readdy.ai/api/search-image?query=luxury%20layered%20gold%20chain%20necklace%20with%20pearl%20pendant%20initial%20design%20on%20soft%20warm%20linen%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d132_v1&orientation=squarish', timestamp: 'Apr 20, 1:00 PM', isCurrent: false },
      { version: 'V2', label: 'Final', image: 'https://readdy.ai/api/search-image?query=luxury%20layered%20gold%20chain%20necklace%20with%20pearl%20pendant%20final%20design%20on%20soft%20warm%20linen%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d132_v2&orientation=squarish', timestamp: 'Apr 23, 11:30 AM', isCurrent: true },
    ],
    customer: { name: 'Amara Osei', role: 'New Client', email: 'amara.osei@outlook.com', phone: '+44 20 7946 0123', location: 'London, UK', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20professional%20portrait%20headshot%20warm%20neutral%20background%20soft%20light%20elegant%20minimal%20small%20avatar&width=80&height=80&seq=cust132&orientation=squarish' },
    manufacturer: { name: 'PearlHouse Tokyo', specialty: 'Pearl Jewelry', location: 'Tokyo, Japan', delivery: 'May 30, 2026', verified: true },
    specs: [
      { label: 'Category', value: 'Necklace' },
      { label: 'Metal', value: '14k Gold' },
      { label: 'Stone', value: 'Freshwater Pearl' },
      { label: 'Style', value: 'Layered Drop' },
      { label: 'Budget', value: '$2,800 – $3,600' },
    ],
  },
  {
    id: 'JCJ-131',
    type: 'Ring',
    status: 'Sent to Manufacturer',
    date: 'Apr 24, 2026',
    listImage: 'https://readdy.ai/api/search-image?query=luxury%20rose%20gold%20ruby%20ring%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail%20small&width=80&height=80&seq=req131&orientation=squarish',
    mainImage: 'https://readdy.ai/api/search-image?query=luxury%20rose%20gold%20ruby%20cocktail%20ring%20with%20diamond%20halo%20on%20soft%20warm%20blush%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium%20high%20resolution%20product%20shot&width=600&height=600&seq=main131&orientation=squarish',
    prompt: 'Bold cocktail ring in 18k rose gold featuring a 2ct oval ruby center stone with a full diamond halo. Rich, vibrant, and statement-making.',
    angles: [
      { id: 'front', label: 'Front View', image: 'https://readdy.ai/api/search-image?query=luxury%20rose%20gold%20ruby%20cocktail%20ring%20with%20diamond%20halo%20front%20view%20on%20soft%20warm%20blush%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a131_front&orientation=squarish' },
      { id: 'side', label: 'Side View', image: 'https://readdy.ai/api/search-image?query=luxury%20rose%20gold%20ruby%20cocktail%20ring%20with%20diamond%20halo%20side%20view%20on%20soft%20warm%20blush%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a131_side&orientation=squarish' },
      { id: 'worn', label: 'Worn View', image: 'https://readdy.ai/api/search-image?query=luxury%20rose%20gold%20ruby%20cocktail%20ring%20with%20diamond%20halo%20worn%20on%20finger%20model%20elegant%20minimal%20studio%20light%20soft%20blush%20background%20premium%20jewelry%20photography&width=400&height=400&seq=a131_worn&orientation=squarish' },
    ],
    drafts: [
      { version: 'V1', label: 'Concept', image: 'https://readdy.ai/api/search-image?query=luxury%20rose%20gold%20ruby%20cocktail%20ring%20concept%20design%20on%20soft%20warm%20blush%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d131_v1&orientation=squarish', timestamp: 'Apr 18, 3:00 PM', isCurrent: false },
      { version: 'V2', label: 'Halo Added', image: 'https://readdy.ai/api/search-image?query=luxury%20rose%20gold%20ruby%20cocktail%20ring%20with%20halo%20design%20on%20soft%20warm%20blush%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d131_v2&orientation=squarish', timestamp: 'Apr 21, 9:00 AM', isCurrent: false },
      { version: 'V3', label: 'Approved', image: 'https://readdy.ai/api/search-image?query=luxury%20rose%20gold%20ruby%20cocktail%20ring%20approved%20final%20design%20on%20soft%20warm%20blush%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d131_v3&orientation=squarish', timestamp: 'Apr 23, 5:30 PM', isCurrent: true },
    ],
    customer: { name: 'Valentina Rossi', role: 'VIP Client', email: 'v.rossi@rossigroup.it', phone: '+39 02 8765 4321', location: 'Milan, Italy', avatar: 'https://readdy.ai/api/search-image?query=italian%20woman%20professional%20portrait%20headshot%20warm%20neutral%20background%20soft%20light%20elegant%20minimal%20small%20avatar&width=80&height=80&seq=cust131&orientation=squarish' },
    manufacturer: { name: 'RubyMasters Florence', specialty: 'Colored Gemstones', location: 'Florence, Italy', delivery: 'May 10, 2026', verified: true },
    specs: [
      { label: 'Category', value: 'Ring' },
      { label: 'Metal', value: '18k Rose Gold' },
      { label: 'Center Stone', value: 'Ruby – 2ct Oval' },
      { label: 'Accent', value: 'Diamond Halo' },
      { label: 'Budget', value: '$9,000 – $13,000' },
    ],
  },
  {
    id: 'JCJ-130',
    type: 'Brooch',
    status: 'Ready for Review',
    date: 'Apr 23, 2026',
    listImage: 'https://readdy.ai/api/search-image?query=luxury%20gold%20diamond%20brooch%20pin%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail%20small&width=80&height=80&seq=req130&orientation=squarish',
    mainImage: 'https://readdy.ai/api/search-image?query=luxury%20art%20deco%20gold%20diamond%20brooch%20pin%20floral%20motif%20on%20soft%20warm%20ivory%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium%20high%20resolution%20product%20shot&width=600&height=600&seq=main130&orientation=squarish',
    prompt: 'Art Deco inspired floral brooch in 18k gold with pavé-set diamonds and sapphire accents. Intricate geometric petal design, suitable for couture fashion.',
    angles: [
      { id: 'front', label: 'Front View', image: 'https://readdy.ai/api/search-image?query=luxury%20art%20deco%20gold%20diamond%20brooch%20pin%20floral%20motif%20front%20view%20on%20soft%20warm%20ivory%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a130_front&orientation=squarish' },
      { id: 'side', label: 'Detail View', image: 'https://readdy.ai/api/search-image?query=luxury%20art%20deco%20gold%20diamond%20brooch%20pin%20floral%20motif%20detail%20close%20up%20on%20soft%20warm%20ivory%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a130_side&orientation=squarish' },
      { id: 'worn', label: 'Worn View', image: 'https://readdy.ai/api/search-image?query=luxury%20art%20deco%20gold%20diamond%20brooch%20pin%20worn%20on%20lapel%20jacket%20model%20elegant%20minimal%20studio%20light%20soft%20ivory%20background%20premium%20jewelry%20photography&width=400&height=400&seq=a130_worn&orientation=squarish' },
    ],
    drafts: [
      { version: 'V1', label: 'Sketch', image: 'https://readdy.ai/api/search-image?query=luxury%20art%20deco%20gold%20diamond%20brooch%20pin%20sketch%20design%20on%20soft%20warm%20ivory%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d130_v1&orientation=squarish', timestamp: 'Apr 19, 10:00 AM', isCurrent: false },
      { version: 'V2', label: 'Colored', image: 'https://readdy.ai/api/search-image?query=luxury%20art%20deco%20gold%20diamond%20brooch%20pin%20colored%20design%20on%20soft%20warm%20ivory%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d130_v2&orientation=squarish', timestamp: 'Apr 22, 2:30 PM', isCurrent: true },
    ],
    customer: { name: 'Charlotte Dubois', role: 'Fashion Client', email: 'charlotte@duboisatelier.com', phone: '+33 6 12 34 56 78', location: 'Lyon, France', avatar: 'https://readdy.ai/api/search-image?query=french%20woman%20fashion%20portrait%20headshot%20warm%20neutral%20background%20soft%20light%20elegant%20minimal%20small%20avatar&width=80&height=80&seq=cust130&orientation=squarish' },
    manufacturer: { name: 'BijouArt Geneva', specialty: 'Art Jewelry', location: 'Geneva, Switzerland', delivery: 'Jun 2, 2026', verified: true },
    specs: [
      { label: 'Category', value: 'Brooch' },
      { label: 'Metal', value: '18k Gold' },
      { label: 'Stones', value: 'Diamond + Sapphire' },
      { label: 'Style', value: 'Art Deco Floral' },
      { label: 'Budget', value: '$5,500 – $7,200' },
    ],
  },
  {
    id: 'JCJ-129',
    type: 'Anklet',
    status: 'Draft',
    date: 'Apr 22, 2026',
    listImage: 'https://readdy.ai/api/search-image?query=luxury%20gold%20chain%20anklet%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail%20small&width=80&height=80&seq=req129&orientation=squarish',
    mainImage: 'https://readdy.ai/api/search-image?query=luxury%20delicate%20gold%20chain%20anklet%20with%20tiny%20diamond%20charms%20on%20soft%20warm%20sand%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium%20high%20resolution%20product%20shot&width=600&height=600&seq=main129&orientation=squarish',
    prompt: 'Delicate 14k gold anklet with tiny diamond-set star and moon charms. Adjustable length 9"-11". Lightweight and perfect for resort wear.',
    angles: [
      { id: 'front', label: 'Top View', image: 'https://readdy.ai/api/search-image?query=luxury%20delicate%20gold%20chain%20anklet%20with%20tiny%20diamond%20charms%20top%20view%20on%20soft%20warm%20sand%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a129_front&orientation=squarish' },
      { id: 'side', label: 'Detail View', image: 'https://readdy.ai/api/search-image?query=luxury%20delicate%20gold%20chain%20anklet%20with%20tiny%20diamond%20charms%20detail%20close%20up%20on%20soft%20warm%20sand%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a129_side&orientation=squarish' },
      { id: 'worn', label: 'Worn View', image: 'https://readdy.ai/api/search-image?query=luxury%20delicate%20gold%20chain%20anklet%20with%20tiny%20diamond%20charms%20worn%20on%20ankle%20model%20elegant%20minimal%20studio%20light%20soft%20sand%20background%20premium%20jewelry%20photography&width=400&height=400&seq=a129_worn&orientation=squarish' },
    ],
    drafts: [
      { version: 'V1', label: 'Draft', image: 'https://readdy.ai/api/search-image?query=luxury%20delicate%20gold%20chain%20anklet%20with%20tiny%20diamond%20charms%20draft%20design%20on%20soft%20warm%20sand%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d129_v1&orientation=squarish', timestamp: 'Apr 20, 4:00 PM', isCurrent: false },
      { version: 'V2', label: 'Final', image: 'https://readdy.ai/api/search-image?query=luxury%20delicate%20gold%20chain%20anklet%20with%20tiny%20diamond%20charms%20final%20design%20on%20soft%20warm%20sand%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d129_v2&orientation=squarish', timestamp: 'Apr 21, 3:00 PM', isCurrent: true },
    ],
    customer: { name: 'Priya Sharma', role: 'Regular Client', email: 'priya.sharma@gmail.com', phone: '+91 98765 43210', location: 'Mumbai, India', avatar: 'https://readdy.ai/api/search-image?query=indian%20woman%20professional%20portrait%20headshot%20warm%20neutral%20background%20soft%20light%20elegant%20minimal%20small%20avatar&width=80&height=80&seq=cust129&orientation=squarish' },
    manufacturer: { name: 'GoldThread Mumbai', specialty: 'Delicate Chains', location: 'Mumbai, India', delivery: 'May 15, 2026', verified: true },
    specs: [
      { label: 'Category', value: 'Anklet' },
      { label: 'Metal', value: '14k Gold' },
      { label: 'Charms', value: 'Diamond Star & Moon' },
      { label: 'Length', value: '9" – 11" Adjustable' },
      { label: 'Budget', value: '$1,200 – $1,800' },
    ],
  },
  {
    id: 'JCJ-128',
    type: 'Cuff',
    status: 'Approved',
    date: 'Apr 21, 2026',
    listImage: 'https://readdy.ai/api/search-image?query=luxury%20gold%20diamond%20cuff%20bracelet%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail%20small&width=80&height=80&seq=req128&orientation=squarish',
    mainImage: 'https://readdy.ai/api/search-image?query=luxury%20wide%20gold%20cuff%20bracelet%20with%20geometric%20diamond%20pattern%20on%20soft%20warm%20stone%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium%20high%20resolution%20product%20shot&width=600&height=600&seq=main128&orientation=squarish',
    prompt: 'Wide 18k gold cuff bracelet with a bold geometric diamond pattern. Hammered texture on the outer surface, smooth interior. Modern luxury statement piece.',
    angles: [
      { id: 'front', label: 'Front View', image: 'https://readdy.ai/api/search-image?query=luxury%20wide%20gold%20cuff%20bracelet%20with%20geometric%20diamond%20pattern%20front%20view%20on%20soft%20warm%20stone%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a128_front&orientation=squarish' },
      { id: 'side', label: 'Side View', image: 'https://readdy.ai/api/search-image?query=luxury%20wide%20gold%20cuff%20bracelet%20with%20geometric%20diamond%20pattern%20side%20view%20on%20soft%20warm%20stone%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a128_side&orientation=squarish' },
      { id: 'worn', label: 'Worn View', image: 'https://readdy.ai/api/search-image?query=luxury%20wide%20gold%20cuff%20bracelet%20with%20geometric%20diamond%20pattern%20worn%20on%20wrist%20model%20elegant%20minimal%20studio%20light%20soft%20stone%20background%20premium%20jewelry%20photography&width=400&height=400&seq=a128_worn&orientation=squarish' },
    ],
    drafts: [
      { version: 'V1', label: 'Concept', image: 'https://readdy.ai/api/search-image?query=luxury%20wide%20gold%20cuff%20bracelet%20geometric%20diamond%20pattern%20concept%20design%20on%20soft%20warm%20stone%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d128_v1&orientation=squarish', timestamp: 'Apr 18, 2:00 PM', isCurrent: true },
    ],
    customer: { name: 'Nadia Al-Rashid', role: 'VIP Client', email: 'nadia@alrashidholding.ae', phone: '+971 50 123 4567', location: 'Dubai, UAE', avatar: 'https://readdy.ai/api/search-image?query=middle%20eastern%20woman%20professional%20portrait%20headshot%20warm%20neutral%20background%20soft%20light%20elegant%20minimal%20small%20avatar&width=80&height=80&seq=cust128&orientation=squarish' },
    manufacturer: { name: 'GoldForge Dubai', specialty: 'Bold Jewelry', location: 'Dubai, UAE', delivery: 'Jun 5, 2026', verified: false },
    specs: [
      { label: 'Category', value: 'Cuff' },
      { label: 'Metal', value: '18k Gold' },
      { label: 'Stone', value: 'Diamond Geometric' },
      { label: 'Finish', value: 'Hammered + Smooth' },
      { label: 'Budget', value: '$7,000 – $9,500' },
    ],
  },
  {
    id: 'JCJ-127',
    type: 'Choker',
    status: 'Sent to Manufacturer',
    date: 'Apr 20, 2026',
    listImage: 'https://readdy.ai/api/search-image?query=luxury%20velvet%20choker%20necklace%20with%20gold%20pendant%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail%20small&width=80&height=80&seq=req127&orientation=squarish',
    mainImage: 'https://readdy.ai/api/search-image?query=luxury%20black%20velvet%20choker%20necklace%20with%20gold%20diamond%20pendant%20on%20soft%20warm%20charcoal%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium%20high%20resolution%20product%20shot&width=600&height=600&seq=main127&orientation=squarish',
    prompt: 'Black velvet choker with an 18k gold diamond-encrusted crescent moon pendant. Edgy yet luxurious, for high-fashion editorial styling.',
    angles: [
      { id: 'front', label: 'Front View', image: 'https://readdy.ai/api/search-image?query=luxury%20black%20velvet%20choker%20necklace%20with%20gold%20diamond%20pendant%20front%20view%20on%20soft%20warm%20charcoal%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a127_front&orientation=squarish' },
      { id: 'side', label: 'Detail View', image: 'https://readdy.ai/api/search-image?query=luxury%20black%20velvet%20choker%20necklace%20with%20gold%20diamond%20pendant%20detail%20close%20up%20on%20soft%20warm%20charcoal%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a127_side&orientation=squarish' },
      { id: 'worn', label: 'Worn View', image: 'https://readdy.ai/api/search-image?query=luxury%20black%20velvet%20choker%20necklace%20with%20gold%20diamond%20pendant%20worn%20on%20neck%20model%20elegant%20minimal%20studio%20light%20soft%20charcoal%20background%20premium%20jewelry%20photography&width=400&height=400&seq=a127_worn&orientation=squarish' },
    ],
    drafts: [
      { version: 'V1', label: 'Sketch', image: 'https://readdy.ai/api/search-image?query=luxury%20black%20velvet%20choker%20necklace%20with%20gold%20diamond%20pendant%20sketch%20design%20on%20soft%20warm%20charcoal%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d127_v1&orientation=squarish', timestamp: 'Apr 15, 11:00 AM', isCurrent: false },
      { version: 'V2', label: 'Refined', image: 'https://readdy.ai/api/search-image?query=luxury%20black%20velvet%20choker%20necklace%20with%20gold%20diamond%20pendant%20refined%20design%20on%20soft%20warm%20charcoal%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d127_v2&orientation=squarish', timestamp: 'Apr 18, 3:30 PM', isCurrent: true },
    ],
    customer: { name: 'Zara Fontaine', role: 'Fashion Client', email: 'zara@fontainestudio.com', phone: '+1 (323) 445-6677', location: 'Los Angeles, CA', avatar: 'https://readdy.ai/api/search-image?query=fashion%20woman%20portrait%20headshot%20dark%20background%20soft%20light%20elegant%20minimal%20small%20avatar&width=80&height=80&seq=cust127&orientation=squarish' },
    manufacturer: { name: 'VelvetGold NYC', specialty: 'Fashion Jewelry', location: 'New York, USA', delivery: 'May 22, 2026', verified: true },
    specs: [
      { label: 'Category', value: 'Choker' },
      { label: 'Band', value: 'Black Velvet' },
      { label: 'Pendant', value: '18k Gold Crescent' },
      { label: 'Stone', value: 'Pavé Diamond' },
      { label: 'Budget', value: '$3,200 – $4,500' },
    ],
  },
  {
    id: 'JCJ-126',
    type: 'Stud',
    status: 'Sent to Customer',
    date: 'Apr 19, 2026',
    listImage: 'https://readdy.ai/api/search-image?query=luxury%20diamond%20stud%20earrings%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail%20small&width=80&height=80&seq=req126&orientation=squarish',
    mainImage: 'https://readdy.ai/api/search-image?query=luxury%20classic%20diamond%20stud%20earrings%20platinum%20four%20prong%20on%20soft%20warm%20white%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium%20high%20resolution%20product%20shot&width=600&height=600&seq=main126&orientation=squarish',
    prompt: 'Classic 4-prong diamond stud earrings in platinum, 0.75ct each (1.5ct total). GIA certified, excellent cut. Timeless everyday luxury.',
    angles: [
      { id: 'front', label: 'Front View', image: 'https://readdy.ai/api/search-image?query=luxury%20classic%20diamond%20stud%20earrings%20platinum%20four%20prong%20front%20view%20on%20soft%20warm%20white%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a126_front&orientation=squarish' },
      { id: 'side', label: 'Side View', image: 'https://readdy.ai/api/search-image?query=luxury%20classic%20diamond%20stud%20earrings%20platinum%20four%20prong%20side%20view%20on%20soft%20warm%20white%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a126_side&orientation=squarish' },
      { id: 'worn', label: 'Worn View', image: 'https://readdy.ai/api/search-image?query=luxury%20classic%20diamond%20stud%20earrings%20platinum%20four%20prong%20worn%20on%20ear%20model%20elegant%20minimal%20studio%20light%20soft%20white%20background%20premium%20jewelry%20photography&width=400&height=400&seq=a126_worn&orientation=squarish' },
    ],
    drafts: [
      { version: 'V1', label: 'Classic', image: 'https://readdy.ai/api/search-image?query=luxury%20classic%20diamond%20stud%20earrings%20platinum%20four%20prong%20classic%20design%20on%20soft%20warm%20white%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d126_v1&orientation=squarish', timestamp: 'Apr 16, 9:00 AM', isCurrent: false },
      { version: 'V2', label: 'Approved', image: 'https://readdy.ai/api/search-image?query=luxury%20classic%20diamond%20stud%20earrings%20platinum%20four%20prong%20approved%20design%20on%20soft%20warm%20white%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d126_v2&orientation=squarish', timestamp: 'Apr 18, 1:00 PM', isCurrent: true },
    ],
    customer: { name: 'Jennifer Park', role: 'Premium Client', email: 'jpark@parkventures.com', phone: '+1 (650) 321-9988', location: 'Palo Alto, CA', avatar: 'https://readdy.ai/api/search-image?query=korean%20american%20woman%20professional%20portrait%20headshot%20warm%20neutral%20background%20soft%20light%20elegant%20minimal%20small%20avatar&width=80&height=80&seq=cust126&orientation=squarish' },
    manufacturer: { name: 'PlatinumSet Co.', specialty: 'Platinum Jewelry', location: 'Zurich, Switzerland', delivery: 'May 5, 2026', verified: true },
    specs: [
      { label: 'Category', value: 'Stud Earrings' },
      { label: 'Metal', value: 'Platinum 950' },
      { label: 'Stone', value: 'Diamond – 1.5ct total' },
      { label: 'Setting', value: '4-Prong Classic' },
      { label: 'Budget', value: '$6,500 – $8,000' },
    ],
  },
  {
    id: 'JCJ-125',
    type: 'Bangle',
    status: 'Ready for Review',
    date: 'Apr 18, 2026',
    listImage: 'https://readdy.ai/api/search-image?query=luxury%20gold%20bangle%20bracelet%20on%20soft%20beige%20background%20minimal%20elegant%20jewelry%20photography%20thumbnail%20small&width=80&height=80&seq=req125&orientation=squarish',
    mainImage: 'https://readdy.ai/api/search-image?query=luxury%20twisted%20gold%20bangle%20bracelet%20with%20diamond%20accents%20on%20soft%20warm%20cream%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium%20high%20resolution%20product%20shot&width=600&height=600&seq=main125&orientation=squarish',
    prompt: 'Twisted rope design bangle in 18k yellow gold with scattered diamond accents along the twist. Stackable design, 6mm width. Elegant and versatile.',
    angles: [
      { id: 'front', label: 'Front View', image: 'https://readdy.ai/api/search-image?query=luxury%20twisted%20gold%20bangle%20bracelet%20with%20diamond%20accents%20front%20view%20on%20soft%20warm%20cream%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a125_front&orientation=squarish' },
      { id: 'side', label: 'Side View', image: 'https://readdy.ai/api/search-image?query=luxury%20twisted%20gold%20bangle%20bracelet%20with%20diamond%20accents%20side%20view%20on%20soft%20warm%20cream%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium&width=400&height=400&seq=a125_side&orientation=squarish' },
      { id: 'worn', label: 'Worn View', image: 'https://readdy.ai/api/search-image?query=luxury%20twisted%20gold%20bangle%20bracelet%20with%20diamond%20accents%20worn%20on%20wrist%20model%20elegant%20minimal%20studio%20light%20soft%20cream%20background%20premium%20jewelry%20photography&width=400&height=400&seq=a125_worn&orientation=squarish' },
    ],
    drafts: [
      { version: 'V1', label: 'Twist Draft', image: 'https://readdy.ai/api/search-image?query=luxury%20twisted%20gold%20bangle%20bracelet%20with%20diamond%20accents%20twist%20draft%20design%20on%20soft%20warm%20cream%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d125_v1&orientation=squarish', timestamp: 'Apr 14, 10:30 AM', isCurrent: false },
      { version: 'V2', label: 'Diamonds Added', image: 'https://readdy.ai/api/search-image?query=luxury%20twisted%20gold%20bangle%20bracelet%20with%20diamond%20accents%20diamonds%20added%20design%20on%20soft%20warm%20cream%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail&width=160&height=160&seq=d125_v2&orientation=squarish', timestamp: 'Apr 16, 4:00 PM', isCurrent: true },
    ],
    customer: { name: 'Olivia Brennan', role: 'Regular Client', email: 'olivia.brennan@icloud.com', phone: '+353 87 654 3210', location: 'Dublin, Ireland', avatar: 'https://readdy.ai/api/search-image?query=irish%20woman%20professional%20portrait%20headshot%20warm%20neutral%20background%20soft%20light%20elegant%20minimal%20small%20avatar&width=80&height=80&seq=cust125&orientation=squarish' },
    manufacturer: { name: 'TwistGold Dublin', specialty: 'Bangle Specialist', location: 'Dublin, Ireland', delivery: 'May 28, 2026', verified: false },
    specs: [
      { label: 'Category', value: 'Bangle' },
      { label: 'Metal', value: '18k Yellow Gold' },
      { label: 'Stone', value: 'Diamond Accents' },
      { label: 'Style', value: 'Twisted Rope' },
      { label: 'Budget', value: '$3,800 – $5,200' },
    ],
  },
];

export function addRequest(request: RequestData) {
  ALL_REQUESTS.unshift(request);
}

export const statusStyles: Record<string, { bg: string; text: string }> = {
  'Draft': { bg: 'rgba(107,114,128,0.10)', text: '#6B7280' },
  'Generating': { bg: 'rgba(107,114,128,0.10)', text: '#6B7280' },
  'Ready for Review': { bg: 'rgba(59,130,246,0.12)', text: '#3B82F6' },
  'Sent to Customer': { bg: 'rgba(245,158,11,0.12)', text: '#D97706' },
  'Approved': { bg: 'rgba(34,197,94,0.12)', text: '#16A34A' },
  'Sent to Manufacturer': { bg: 'rgba(139,92,246,0.12)', text: '#7C3AED' },
  'Completed': { bg: 'rgba(16,185,129,0.12)', text: '#059669' },
};
