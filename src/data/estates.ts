export type ProjectStatus = 'Completed' | 'Ongoing';

export interface EstateItem {
  id: string;
  name: string;
  location: string;
  status: ProjectStatus;
  category: 'Penthouse' | 'Coastal' | 'Sky Loft';
  areaSqFt: string;
  bedrooms: number;
  bathrooms: number;
  price: string;
  elevation: string;
  image: string;
  summary: string;
  architecturalHighlights: string[];
  materials: string[];
}

export interface ClientReview {
  id: string;
  name: string;
  roleLocation: string;
  stars: number;
  text: string;
}

export interface StatMetric {
  prefix?: string;
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
}

export const HERO_IMAGE_NIGHT =
  `${import.meta.env.BASE_URL}assets/aistudio/Modern_house_on_mountain_peak_3116689e_2K_fe41d467.jpg`;
export const HERO_IMAGE_DAY =
  `${import.meta.env.BASE_URL}assets/aistudio/Modern_house_on_mountain_peak_5028dbd6_2K_fd66d8dc.jpg`;
export const CTA_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/cta_twilight_estate_1796897882602.jpg`;

export const LOGO_MARK_PATH = `${import.meta.env.BASE_URL}assets/aistudio/logo_mark_transparent_db820066.png`;

export const COMPANY_INFO = {
  name: 'A Square Properties',
  logoMark: LOGO_MARK_PATH,
  taglineLeft: 'Trusted Real Estate in Mingora, Swat',
  taglineRight: 'Your Dream Property Starts Here',
  heroTitle: 'Galaxy Home',
  about:
    'We present refined estates that merge remarkable design, prime surroundings, and relentless craftsmanship. Each residence is chosen for the experience it delivers, not merely the footprint it provides.',
  phone: '+92 300 548 2910',
  whatsapp: '923005482910',
  email: 'info@asquareproperties.com',
  address: 'Main Road, Mingora, Swat, Khyber Pakhtunkhwa, Pakistan',
  hours: 'Mon-Sat, 9:00 AM - 7:00 PM',
  mapUrl: 'https://maps.google.com/?q=Mingora+Swat',
  socials: [
    { name: 'Instagram', url: 'https://instagram.com/asquareproperties.swat' },
    { name: 'Facebook', url: 'https://facebook.com/asquareproperties.swat' },
    { name: 'TikTok', url: 'https://tiktok.com/@asquareproperties.swat' },
  ],
} as const;

export const ESTATES: EstateItem[] = [
  {
    id: 'swat-sky-residences',
    name: 'Swat Skyline Residences',
    location: 'Mingora, Swat',
    status: 'Completed',
    category: 'Penthouse',
    areaSqFt: '4,800 sq ft',
    bedrooms: 4,
    bathrooms: 5,
    price: 'PKR 14.5 Cr',
    elevation: 'Valley Ridge · Panoramic View',
    image: `${import.meta.env.BASE_URL}src/assets/images/estate_aether_penthouse_1796897882742.jpg`,
    summary:
      'Completed luxury residences positioned above Mingora with floor-to-ceiling thermal glazing, sculpted travertine hearths, and private mountain-facing terraces.',
    architecturalHighlights: [
      'Private keyed elevator lobby opening onto an expansive valley-view living salon',
      'Honed travertine stone fireplace with warm recessed architectural perimeter lighting',
      'Double-glazed acoustic facade engineered for year-round alpine comfort',
    ],
    materials: ['Honed Travertine', 'Brushed Bronze', 'Seasoned Walnut'],
  },
  {
    id: 'saidu-cantilever-villas',
    name: 'Saidu Crest Villas',
    location: 'Saidu Sharif, Swat',
    status: 'Ongoing',
    category: 'Coastal',
    areaSqFt: '6,200 sq ft',
    bedrooms: 5,
    bathrooms: 6,
    price: 'PKR 18.0 Cr',
    elevation: 'Hilltop Terrace · Private Grounds',
    image: `${import.meta.env.BASE_URL}src/assets/images/estate_obsidian_villa_1796897884001.jpg`,
    summary:
      'Ongoing architectural hillside villas in Saidu Sharif combining cantilevered stone terraces, heated lap decks, and uninterrupted Swat Valley vistas.',
    architecturalHighlights: [
      'Post-tensioned architectural concrete cantilever framing the southern valley',
      'Heated infinity terrace with sheltered stone courtyard and evening fire lounge',
      'Solar-ready hydronic floor heating paired with natural cross-ventilation',
    ],
    materials: ['Architectural Basalt Concrete', 'Low-Iron Glass', 'Deodar Cedar'],
  },
  {
    id: 'fizagat-river-loft',
    name: 'Fizagat Riverfront Pavilion',
    location: 'Fizagat, Swat',
    status: 'Completed',
    category: 'Sky Loft',
    areaSqFt: '5,120 sq ft',
    bedrooms: 4,
    bathrooms: 4.5,
    price: 'PKR 12.8 Cr',
    elevation: 'Riverside Overlook · Duplex',
    image: `${import.meta.env.BASE_URL}src/assets/images/estate_celestial_loft_1796897883773.jpg`,
    summary:
      'A completed double-height residential pavilion in Fizagat anchored by a monolithic dark marble stair and expansive river-and-ridge sightlines.',
    architecturalHighlights: [
      '24-foot double-height gallery salon with motorized solar shading',
      'Cantilevered veined marble staircase with warm integrated step illumination',
      'Private upper-level cedar terrace overlooking the Swat River valley',
    ],
    materials: ['Nero Marquina Marble', 'Cast Architectural Stone', 'Swat Cedar'],
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    name: 'Tariq Mahmood',
    roleLocation: 'Homeowner · Mingora, Swat',
    stars: 5,
    text: 'Transparent documentation, verified land titles, and punctual handover. Securing our family residence in Mingora was effortless from the first site tour to final registry.',
  },
  {
    id: 'rev-2',
    name: 'Sanaullah Khan',
    roleLocation: 'Property Investor · Saidu Sharif',
    stars: 5,
    text: 'Their architectural finish quality and valley-view plot selection stand apart in Swat. Every construction milestone at Saidu Crest was shared clearly with zero surprises.',
  },
  {
    id: 'rev-3',
    name: 'Ayesha Siddiqui',
    roleLocation: 'Villa Owner · Fizagat',
    stars: 5,
    text: 'From initial consultation to key handover in Fizagat, the advisory team handled every detail with rare professionalism and honest local market guidance.',
  },
];

export const MARQUEE_PARTNERS = [
  'Pinnacle',
  'Prism',
  'Cascade',
  'Radiant',
  'Impulse',
  'Nexus',
] as const;

export const PROVEN_STATS: StatMetric[] = [
  { value: 500, label: 'Properties Sold' },
  { value: 25, label: 'Projects Completed' },
  { value: 12, label: 'Years in the Field' },
  { value: 99, suffix: '%', label: 'Client Satisfaction' },
];
