export type PropertyCity = 'Islamabad' | 'Mardan' | 'Swat';

export interface PropertyListing {
  id: string;
  title: string;
  location: string;
  city: PropertyCity;
  category: string;
  plotSize: string;
  priceLabel: string;
  priceContext: string;
  paymentPlan: 'Full Cash / Installments' | 'Easy Installments' | 'Booking Available';
  featured?: boolean;
  image: string;
  summary: string;
  highlights: string[];
}

export const PROPERTY_LISTINGS: PropertyListing[] = [
  {
    id: 'faisal-town-phase-2',
    title: 'Faisal Town Phase 2',
    location: 'Thalian Interchange, Islamabad',
    city: 'Islamabad',
    category: 'Residential Plot',
    plotSize: '5 Marla',
    priceLabel: 'Rs 2,790,000',
    priceContext: 'Listed Price',
    paymentPlan: 'Easy Installments',
    featured: true,
    image: `${import.meta.env.BASE_URL}src/assets/images/faisal_town_islamabad_1797356057268.jpg`,
    summary:
      'Prime 5 Marla residential plot in Faisal Town Phase 2 with direct Motorway M-2 access, wide landscaped boulevards, and flexible installment schedules.',
    highlights: [
      'Direct access from Thalian Interchange & Rawalpindi Ring Road',
      '18-quarter easy installment structure with fast file verification',
      'Underground electricity, parks, and commercial sector planning',
    ],
  },
  {
    id: 'divine-city-mardan',
    title: 'Divine City Mardan',
    location: 'Main Nowshera Road, Mardan',
    city: 'Mardan',
    category: 'Residential Plot',
    plotSize: '5 Marla',
    priceLabel: 'Rs 2,300,000',
    priceContext: 'Listed Price',
    paymentPlan: 'Full Cash / Installments',
    featured: true,
    image: `${import.meta.env.BASE_URL}src/assets/images/divine_city_mardan_1797356057380.jpg`,
    summary:
      'Ready-for-construction 5 Marla residential plot inside a peaceful, tree-lined gated enclave in Mardan with active boundary development.',
    highlights: [
      'Secure gated community with completed main boulevard paving',
      'Immediate possession options available on selected blocks',
      'Close to schools, hospitals, and M-1 Motorway link',
    ],
  },
  {
    id: 'merry-land-housing',
    title: 'Merry Land Housing Society',
    location: 'Mardan Ring Road, Mardan',
    city: 'Mardan',
    category: 'Residential Plot',
    plotSize: '3,750 sq ft',
    priceLabel: 'Rs 1,800,000',
    priceContext: 'Booking · Rs 180,000 Down',
    paymentPlan: 'Easy Installments',
    featured: true,
    image: `${import.meta.env.BASE_URL}src/assets/images/merry_land_society_1797356055711.jpg`,
    summary:
      'Spacious residential plot opportunity featuring a low Rs 180,000 booking down payment and modern gated security at the society entrance.',
    highlights: [
      'Accessible Rs 180,000 down payment with convenient monthly terms',
      '24/7 manned architectural entrance gate and perimeter security',
      'Wide 40-foot residential streets and community green belts',
    ],
  },
  {
    id: 'icon-life-mardan',
    title: 'Icon Life Mardan',
    location: 'Chashma Road, Mardan',
    city: 'Mardan',
    category: 'Residential Plot',
    plotSize: '10 Marla (2,400 sq ft)',
    priceLabel: 'Rs 350,000',
    priceContext: 'Down Payment',
    paymentPlan: 'Easy Installments',
    image: `${import.meta.env.BASE_URL}src/assets/images/icon_life_mardan_1797356055772.jpg`,
    summary:
      'Generous 10 Marla residential plot in Icon Life Mardan designed for family living with dedicated mosque, wide avenues, and low booking entry.',
    highlights: [
      'Start with Rs 350,000 booking and spread the balance over installments',
      'Completed grand community mosque and landscaped main avenue',
      'Ideal 10 Marla footprint for custom single or double-unit homes',
    ],
  },
  {
    id: 'faisal-hills-islamabad',
    title: 'Faisal Hills',
    location: 'GT Road / Margalla Hills, Islamabad',
    city: 'Islamabad',
    category: 'Residential Plot',
    plotSize: '5 Marla',
    priceLabel: 'Rs 3,000,000',
    priceContext: 'Easy Installments',
    paymentPlan: 'Easy Installments',
    image: `${import.meta.env.BASE_URL}src/assets/images/faisal_hills_islamabad_1797356056375.jpg`,
    summary:
      'Elevated scenic residential plots against the Margalla Hills backdrop featuring illuminated boulevards, parks, and high long-term appreciation.',
    highlights: [
      'Panoramic Margalla hillside views with underground utility lines',
      'Available on easy installments with clean, transparent transfer',
      'Minutes from Islamabad Sector B-17 and M-1 Motorway',
    ],
  },
  {
    id: 'top-city-islamabad',
    title: 'Top City-1 Islamabad',
    location: 'Kashmir Highway & Airport Link, Islamabad',
    city: 'Islamabad',
    category: 'Residential Plot',
    plotSize: '10 Marla',
    priceLabel: 'Rs 16,000,000',
    priceContext: 'Easy Installments',
    paymentPlan: 'Easy Installments',
    image: `${import.meta.env.BASE_URL}src/assets/images/top_city_islamabad_1797356057246.jpg`,
    summary:
      'Prestigious 10 Marla plot in Top City-1 right next to Islamabad International Airport and Srinagar Highway, offered with flexible installment options.',
    highlights: [
      '5 minutes from Islamabad International Airport & Metro Bus station',
      'Developed infrastructure with carpeted roads and liveable blocks',
      'High rental and resale demand for residential & executive buyers',
    ],
  },
  {
    id: 'mingora-enclave-swat',
    title: 'Mingora Valley Enclave',
    location: 'Main Boulevard, Mingora, Swat',
    city: 'Swat',
    category: 'Residential Plot',
    plotSize: '7 Marla',
    priceLabel: 'Rs 4,200,000',
    priceContext: 'Listed Price',
    paymentPlan: 'Full Cash / Installments',
    featured: true,
    image: `${import.meta.env.BASE_URL}src/assets/images/estate_aether_penthouse_1796897882742.jpg`,
    summary:
      'Prime 7 Marla residential plot above Mingora with clear mountain sightlines, verified land registry, and all-season road access.',
    highlights: [
      'Verified mutation & clean documentation handled by A Square Properties',
      'Elevated valley orientation with natural morning sunlight',
      'Within 10 minutes of Mingora civic and medical hubs',
    ],
  },
  {
    id: 'saidu-ridge-plots',
    title: 'Saidu Sharif Crest Plots',
    location: 'Saidu Sharif, Swat',
    city: 'Swat',
    category: 'Residential Plot',
    plotSize: '10 Marla',
    priceLabel: 'Rs 5,850,000',
    priceContext: 'Easy Installments',
    paymentPlan: 'Easy Installments',
    image: `${import.meta.env.BASE_URL}src/assets/images/estate_obsidian_villa_1796897884001.jpg`,
    summary:
      'Elevated hillside residential plots in Saidu Sharif tailored for custom alpine villas with generous setback terraces and panoramic views.',
    highlights: [
      'Quiet residential hillside zoning ideal for private family villas',
      'Paved access road, clean water supply, and solar-ready orientation',
      'Flexible 12-month installment plan available on verified bookings',
    ],
  },
  {
    id: 'fizagat-park-plots',
    title: 'Fizagat Riverside Plots',
    location: 'Fizagat, Swat',
    city: 'Swat',
    category: 'Residential Plot',
    plotSize: '5 Marla',
    priceLabel: 'Rs 3,450,000',
    priceContext: 'Listed Price',
    paymentPlan: 'Booking Available',
    image: `${import.meta.env.BASE_URL}src/assets/images/estate_celestial_loft_1796897883773.jpg`,
    summary:
      'Scenic 5 Marla residential plots along the Fizagat corridor near the Swat River, ideal for peaceful holiday homes or steady rental yield.',
    highlights: [
      'Steps from Fizagat recreation corridor and riverfront promenade',
      'High seasonal tourism demand and strong capital growth potential',
      'Immediate site tour scheduling via our Mingora advisory desk',
    ],
  },
];
