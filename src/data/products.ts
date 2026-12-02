/**
 * ADI HASH — PRODUCT CATALOGUE (centralized)
 * ────────────────────────────────────────────
 * EDIT THIS FILE TO MANAGE PRODUCTS. To add a generator, copy one object,
 * change the values, and it appears across the catalogue, product pages,
 * comparisons, and the homepage automatically.
 *
 * ⚠️  ALL PRODUCTS BELOW ARE DEMONSTRATION / SAMPLE DATA.
 *     The names, model numbers and specifications are illustrative and
 *     MUST be replaced with the real ADI HASH product data before launch.
 *
 * ── Field reference ────────────────────────────────────────────────────────
 * slug         URL fragment — unique, lowercase, kebab-case
 * name         Display name
 * modelNumber  Model designation
 * category     One of: 'diesel' | 'gas' | 'industrial' | 'residential'
 * powerKva     Primary rating in kVA
 * powerKw      kW rating (real power)
 * voltage      Electrical voltage
 * frequency    '50 Hz' or '60 Hz'
 * phase        'Single phase' or 'Three phase'
 * engine       Engine description (replace with the real engine make/model)
 * alternator   Alternator description
 * fuelType     Fuel type
 * cooling      Cooling system
 * noiseDb      Noise level in dB(A)
 * dimensions   L × W × H in mm
 * weightKg     Weight in kg
 * description  Marketing/technical description
 * features     Key features list
 * datasheet    Optional datasheet file path (place PDF in /public/datasheets/)
 * image        Primary image (place in /public/images/products/)
 * gallery      Additional images
 * isFeatured   Show on homepage featured section
 * isAvailable  Show in catalogue (uncheck to hide without deleting)
 */

export type ProductCategory = 'diesel' | 'gas' | 'industrial' | 'residential' | 'commercial';

export interface Product {
  slug: string;
  name: string;
  modelNumber: string;
  category: ProductCategory;
  powerKva: number;
  powerKw: number;
  voltage: string;
  frequency: string;
  phase: string;
  engine: string;
  alternator: string;
  fuelType: string;
  cooling: string;
  noiseDb: number;
  dimensions: string;
  weightKg: number;
  description: string;
  features: string[];
  datasheet: string | null;
  image: string;
  gallery: string[];
  isFeatured: boolean;
  isAvailable: boolean;
}

export const products: Product[] = [
  {
    slug: 'adi-h10',
    name: 'ADI H-10 Compact Backup Generator',
    modelNumber: 'ADI H-10',
    category: 'residential',
    powerKva: 10,
    powerKw: 8,
    voltage: '230V',
    frequency: '50 Hz',
    phase: 'Single phase',
    engine: 'Sample 1.0L water-cooled diesel engine — replace with real engine make/model',
    alternator: 'Sample brushless alternator — replace with real alternator make/model',
    fuelType: 'Diesel',
    cooling: 'Water cooled',
    noiseDb: 62,
    dimensions: '780 × 520 × 560 mm',
    weightKg: 145,
    description:
      'A compact, reliable backup power solution for homes and small businesses. The ADI H-10 delivers clean, stable power for essential loads during outages, with quiet operation and a space-efficient footprint.',
    features: [
      '10 kVA / 8 kW standby rating',
      'Compact, space-efficient design',
      'Low-noise operation for residential use',
      'Electronic control panel with clear status indicators',
      'Automatic transfer-ready configuration',
    ],
    datasheet: null,
    image: '/images/products/adi-h10.jpg',
    gallery: ['/images/products/adi-h10.jpg', '/images/products/adi-h10-2.svg'],
    isFeatured: true,
    isAvailable: true,
  },
  {
    slug: 'adi-h20',
    name: 'ADI H-20 Home Standby Generator',
    modelNumber: 'ADI H-20',
    category: 'residential',
    powerKva: 20,
    powerKw: 16,
    voltage: '230V',
    frequency: '50 Hz',
    phase: 'Single phase',
    engine: 'Sample 1.8L water-cooled diesel engine — replace with real engine make/model',
    alternator: 'Sample brushless alternator — replace with real alternator make/model',
    fuelType: 'Diesel',
    cooling: 'Water cooled',
    noiseDb: 64,
    dimensions: '950 × 600 × 650 mm',
    weightKg: 260,
    description:
      'A robust home standby generator for larger residential and small-commercial properties. The ADI H-20 keeps essential circuits — lighting, refrigeration, and key appliances — running smoothly when the grid is down.',
    features: [
      '20 kVA / 16 kW standby rating',
      'Quiet, residential-friendly operation',
      'Fuel-efficient light-load performance',
      'Digital control with automatic start/stop',
      'Maintenance-friendly accessible panels',
    ],
    datasheet: null,
    image: '/images/products/adi-h20.jpg',
    gallery: ['/images/products/adi-h20.jpg'],
    isFeatured: false,
    isAvailable: true,
  },
  {
    slug: 'adi-h50',
    name: 'ADI H-50 Commercial Generator',
    modelNumber: 'ADI H-50',
    category: 'commercial',
    powerKva: 50,
    powerKw: 40,
    voltage: '400V',
    frequency: '50 Hz',
    phase: 'Three phase',
    engine: 'Sample 3.0L water-cooled diesel engine — replace with real engine make/model',
    alternator: 'Sample brushless alternator — replace with real alternator make/model',
    fuelType: 'Diesel',
    cooling: 'Water cooled',
    noiseDb: 68,
    dimensions: '1300 × 750 × 900 mm',
    weightKg: 620,
    description:
      'A dependable commercial-grade generator for shops, offices, and small facilities. The ADI H-50 provides stable three-phase power with robust construction and long service intervals for demanding daily use.',
    features: [
      '50 kVA / 40 kW standby rating',
      'Three-phase 400V output for commercial loads',
      'Robust canopy for outdoor installation',
      'Large fuel tank for extended run times',
      'Digital controller with comprehensive monitoring',
    ],
    datasheet: null,
    image: '/images/products/adi-h50.jpg',
    gallery: ['/images/products/adi-h50.jpg', '/images/products/adi-h50-2.svg'],
    isFeatured: true,
    isAvailable: true,
  },
  {
    slug: 'adi-h100',
    name: 'ADI H-100 Industrial Generator',
    modelNumber: 'ADI H-100',
    category: 'industrial',
    powerKva: 100,
    powerKw: 80,
    voltage: '400V',
    frequency: '50 Hz',
    phase: 'Three phase',
    engine: 'Sample 4.5L turbo water-cooled diesel engine — replace with real engine make/model',
    alternator: 'Sample brushless alternator — replace with real alternator make/model',
    fuelType: 'Diesel',
    cooling: 'Water cooled',
    noiseDb: 72,
    dimensions: '1600 × 850 × 1100 mm',
    weightKg: 1100,
    description:
      'An industrial-grade generator built for continuous, heavy-duty power. The ADI H-100 combines a robust engine platform with a high-efficiency alternator for factories, workshops, and commercial buildings that cannot afford downtime.',
    features: [
      '100 kVA / 80 kW prime-ready rating',
      'Three-phase 400V high-capacity output',
      'Heavy-duty frame and vibration isolation',
      'Advanced control panel with monitoring',
      'Designed for continuous-duty operation',
    ],
    datasheet: null,
    image: '/images/products/adi-h100.svg',
    gallery: ['/images/products/adi-h100.jpg'],
    isFeatured: false,
    isAvailable: true,
  },
  {
    slug: 'adi-h250',
    name: 'ADI H-250 Heavy-Duty Power System',
    modelNumber: 'ADI H-250',
    category: 'industrial',
    powerKva: 250,
    powerKw: 200,
    voltage: '415V',
    frequency: '50 Hz',
    phase: 'Three phase',
    engine: 'Sample 6.7L turbo water-cooled diesel engine — replace with real engine make/model',
    alternator: 'Sample brushless alternator — replace with real alternator make/model',
    fuelType: 'Diesel',
    cooling: 'Water cooled',
    noiseDb: 75,
    dimensions: '2200 × 1100 × 1500 mm',
    weightKg: 2600,
    description:
      'A heavy-duty power system for large facilities and demanding industrial applications. The ADI H-250 delivers high-capacity, continuous power with professional-grade controls and a rugged, weather-protected enclosure.',
    features: [
      '250 kVA / 200 kW continuous rating',
      '415V three-phase output for industrial loads',
      'Weather-protected, sound-attenuated enclosure',
      'Advanced control and monitoring system',
      'Scalable for parallel configurations',
    ],
    datasheet: null,
    image: '/images/products/adi-h250.svg',
    gallery: ['/images/products/adi-h250.svg', '/images/products/adi-h250-2.svg'],
    isFeatured: true,
    isAvailable: true,
  },
  {
    slug: 'adi-h500',
    name: 'ADI H-500 Industrial Power Plant Set',
    modelNumber: 'ADI H-500',
    category: 'industrial',
    powerKva: 500,
    powerKw: 400,
    voltage: '415V',
    frequency: '50 Hz',
    phase: 'Three phase',
    engine: 'Sample 12L turbo water-cooled diesel engine — replace with real engine make/model',
    alternator: 'Sample brushless alternator — replace with real alternator make/model',
    fuelType: 'Diesel',
    cooling: 'Water cooled',
    noiseDb: 78,
    dimensions: '3200 × 1500 × 1800 mm',
    weightKg: 5400,
    description:
      'A high-capacity industrial power set for factories, infrastructure, and large-scale installations. The ADI H-500 is engineered for reliable continuous power delivery with professional controls and a robust structural design.',
    features: [
      '500 kVA / 400 kW prime power',
      '415V three-phase high-capacity output',
      'Heavy-duty structural chassis',
      'Professional control and synchronization support',
      'Engineered for continuous-duty operation',
    ],
    datasheet: null,
    image: '/images/products/adi-h500.svg',
    gallery: ['/images/products/adi-h500.jpg'],
    isFeatured: false,
    isAvailable: true,
  },
  {
    slug: 'adi-h1000',
    name: 'ADI H-1000 Prime Power System',
    modelNumber: 'ADI H-1000',
    category: 'industrial',
    powerKva: 1000,
    powerKw: 800,
    voltage: '415V',
    frequency: '50 Hz',
    phase: 'Three phase',
    engine: 'Sample large-displacement turbo diesel engine — replace with real engine make/model',
    alternator: 'Sample high-capacity brushless alternator — replace with real alternator make/model',
    fuelType: 'Diesel',
    cooling: 'Water cooled',
    noiseDb: 80,
    dimensions: '4200 × 1800 × 2200 mm',
    weightKg: 9800,
    description:
      'A large-scale prime power system for major industrial and infrastructure applications. The ADI H-1000 is specified for continuous, high-capacity power delivery and can be configured for parallel operation and custom electrical integration.',
    features: [
      '1000 kVA / 800 kW prime rating',
      'High-capacity three-phase output',
      'Configurable for parallel operation',
      'Professional SCADA-ready controls',
      'Engineered for large-scale installations',
    ],
    datasheet: null,
    image: '/images/products/adi-h1000.svg',
    gallery: ['/images/products/adi-h1000.jpg'],
    isFeatured: false,
    isAvailable: true,
  },
  {
    slug: 'adi-g50',
    name: 'ADI G-50 Gas Power Generator',
    modelNumber: 'ADI G-50',
    category: 'gas',
    powerKva: 50,
    powerKw: 40,
    voltage: '400V',
    frequency: '50 Hz',
    phase: 'Three phase',
    engine: 'Sample gas-adapted engine platform — replace with real engine make/model',
    alternator: 'Sample brushless alternator — replace with real alternator make/model',
    fuelType: 'Natural gas',
    cooling: 'Water cooled',
    noiseDb: 66,
    dimensions: '1350 × 780 × 920 mm',
    weightKg: 680,
    description:
      'A gas-fueled generator for operations that value cleaner, cost-effective power. The ADI G-50 runs on natural gas with dependable output and efficient operation, suited to commercial and industrial facilities with gas supply.',
    features: [
      '50 kVA / 40 kW rating on natural gas',
      'Cleaner-burning fuel option',
      'Stable three-phase 400V output',
      'Efficient operation for continuous use',
      'Digital control and monitoring',
    ],
    datasheet: null,
    image: '/images/products/adi-g50.svg',
    gallery: ['/images/products/adi-g50.jpg'],
    isFeatured: false,
    isAvailable: true,
  },
];

export const productCategories: { slug: ProductCategory | 'commercial'; label: string }[] = [
  { slug: 'residential', label: 'Backup & Residential' },
  { slug: 'commercial', label: 'Commercial' },
  { slug: 'diesel', label: 'Diesel' },
  { slug: 'gas', label: 'Gas' },
  { slug: 'industrial', label: 'Industrial' },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured && p.isAvailable);
}

export function getAvailableProducts(): Product[] {
  return products.filter((p) => p.isAvailable);
}
