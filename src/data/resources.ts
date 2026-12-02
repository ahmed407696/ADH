/**
 * ADI HASH — RESOURCES CONTENT (centralized)
 * ───────────────────────────────────────────
 * EDIT THIS FILE to manage the knowledge section: selection guides,
 * maintenance guides, technical articles, and FAQs.
 *
 * The FAQ list lives in src/data/site.ts (faqs). Keep both in sync when
 * editing — or simply edit FAQs in site.ts and articles here.
 */

export type ArticleCategory = 'selection' | 'maintenance' | 'technical';

export interface ResourceArticle {
  slug: string;
  title: string;
  category: ArticleCategory;
  excerpt: string;
  readMinutes: number;
  date: string; // ISO date — update when editing
  body: string[]; // paragraphs
}

export const resourceArticles: ResourceArticle[] = [
  {
    slug: 'generator-selection-guide',
    title: 'How to Choose the Right Generator: A Practical Guide',
    category: 'selection',
    excerpt:
      'Sizing a generator correctly is the foundation of a reliable power solution. Learn how to calculate your load, understand kVA vs kW, and match a generator to your application.',
    readMinutes: 6,
    date: '2026-11-01',
    body: [
      'Choosing the right generator starts with one question: what do you need the generator to power? The correct answer depends on your total load, the quality of power your equipment requires, and how the generator will be used.',
      'The first step is calculating your load. List every device or system that must run, note its power requirement in kW or kVA, and add them up. Remember that some equipment — motors, pumps, and compressors — draw a surge current when they start, so leave headroom above your total connected load. A well-sized generator runs comfortably at a fraction of its maximum rating.',
      'The second step is understanding kVA and kW. kVA measures apparent power — the total power the generator can supply — while kW measures the real power that actually performs work. Your equipment determines which number matters most for your sizing decision. Our datasheets list both ratings so you can plan with confidence.',
      'The third step is the application. A backup generator for occasional outages has different requirements than a continuous-duty industrial power system. Consider run time, fuel availability, noise constraints, and whether you need automatic transfer or remote monitoring.',
      'Finally, talk to a power professional. Providing your load list, voltage requirements, and application details through the ADI HASH Request a Quote form lets our team prepare a recommendation tailored to your needs.',
    ],
  },
  {
    slug: 'kva-vs-kw-explained',
    title: 'kVA vs kW Explained — What the Ratings Actually Mean',
    category: 'technical',
    excerpt:
      'Generator ratings can be confusing. This guide explains apparent power, real power, power factor, and how to read a datasheet correctly.',
    readMinutes: 5,
    date: '2026-11-05',
    body: [
      'Generator specifications are full of ratings — kVA, kW, standby, prime — and understanding them is the key to comparing models fairly.',
      'kVA (kilovolt-amperes) measures apparent power: the total power the generator can deliver. kW (kilowatts) measures real power: the portion of that power that actually performs useful work. The difference between the two is reactive power, and the relationship is defined by the power factor of the load.',
      'In practical terms: if your load has a power factor of 0.8, a 100 kVA generator can deliver roughly 80 kW of real power. A generator rated highly in kVA is not automatically better than one rated in kW — the right comparison depends on what your equipment consumes.',
      'Datasheets also distinguish between standby and prime ratings. Standby power is available for limited periods during outages; prime power is the continuous output the generator can sustain without a defined time limit. For backup applications, the standby rating matters most.',
      'When in doubt, share your load details and equipment list through the Request a Quote form — our team will help you interpret the ratings for your specific situation.',
    ],
  },
  {
    slug: 'generator-maintenance-basics',
    title: 'Generator Maintenance Basics: Keep Power Ready',
    category: 'maintenance',
    excerpt:
      'A well-maintained generator is a reliable generator. Discover the essential maintenance routine — checks, fluids, exercise, and professional service.',
    readMinutes: 6,
    date: '2026-11-10',
    body: [
      'Reliability is the product of good engineering and good maintenance. A generator that sits unused or neglected cannot be counted on when the power goes out — and consistent, simple maintenance prevents most problems before they start.',
      'Start with routine checks. Keep the generator enclosure clean, inspect for leaks or loose connections, and verify that the control panel indicators are healthy. Check fuel levels and fuel quality regularly — stale fuel is one of the most common causes of generator issues.',
      'Fluids and filters are next. Engine oil, fuel filters, and air filters follow the service schedule in the operator documentation. Using the correct filters and fluids protects the engine and extends service intervals.',
      'Exercise the system regularly. For backup generators, periodic run times — under load where practical — keep the engine healthy and confirm that automatic transfer and control functions operate correctly.',
      'Finally, schedule professional service. A qualified technician can perform detailed inspections, verify electrical output, and address wear before it becomes downtime. Professional maintenance support is part of the ADI HASH service — contact us to discuss a maintenance plan for your installation.',
    ],
  },
  {
    slug: 'diesel-vs-gas-generators',
    title: 'Diesel vs Gas Generators: Choosing the Right Fuel',
    category: 'selection',
    excerpt:
      'Diesel and natural gas generators each bring distinct advantages. Compare fuel availability, running costs, and application fit to make the right choice.',
    readMinutes: 5,
    date: '2026-11-15',
    body: [
      'Fuel choice is one of the most consequential decisions in generator selection — and the best answer depends on your operation, your location, and your priorities.',
      'Diesel generators are known for robust, dependable performance and high power density. Diesel fuel is widely available, and diesel engines are well suited to heavy-duty, continuous-duty applications. For industrial, construction, and backup power, diesel remains the proven choice.',
      'Natural gas generators offer a different profile. Where a reliable gas supply exists, gas-fueled generators can provide cleaner-burning operation and efficient running costs, with no refueling logistics to manage. They are an excellent fit for facilities with continuous gas supply and applications that value fuel efficiency.',
      'Consider fuel availability at your installation location, the cost of each fuel in your region, run-time requirements, and any environmental considerations. Our Request a Quote form lets you specify your preferred fuel type — or ask for guidance — and our team will help you evaluate the options.',
    ],
  },
  {
    slug: 'installation-and-safety',
    title: 'Generator Installation and Safety: Getting It Right',
    category: 'technical',
    excerpt:
      'Proper installation protects performance, people, and property. Key considerations for site preparation, electrical integration, and safety.',
    readMinutes: 6,
    date: '2026-11-20',
    body: [
      'A generator performs as designed only when it is installed correctly. Site preparation, electrical integration, and safety measures all matter — and they deserve attention before the first start-up.',
      'Start with site preparation. Choose a level, well-ventilated location with safe clearance for operation and maintenance. Consider noise, exhaust direction, and fuel storage requirements. Outdoor installations need appropriate enclosures and weather protection.',
      'Electrical integration must be handled by a qualified electrician. The generator must be correctly connected to the electrical system, with appropriate transfer equipment for backup applications. Proper grounding and protection protect both the equipment and the people around it.',
      'Safety systems are non-negotiable. Ensure that the installation includes the required protection and control devices, that exhaust is directed safely away from occupied areas, and that everyone operating the generator understands its controls and safety procedures.',
      'Professional installation support is strongly recommended. Our team supports installations through the quotation and commissioning process — share your installation details in the Request a Quote form to discuss what your project needs.',
    ],
  },
  {
    slug: 'backup-vs-prime-power',
    title: 'Backup vs Prime Power: Which Do You Need?',
    category: 'technical',
    excerpt:
      'Not every generator is built for the same job. Understand the difference between backup and prime power and choose the right rating for your application.',
    readMinutes: 4,
    date: '2026-11-22',
    body: [
      'Generator ratings describe the job the generator is built to do. Choosing between backup and prime power is about matching the equipment to how you will actually use it.',
      'Backup power is for intermittent use: when the grid fails, the generator starts and powers your loads until normal supply returns. Backup-rated generators are optimized for reliability during outages and are not intended for continuous, long-duration operation.',
      'Prime power is for continuous operation: the generator is the primary power source, running for extended periods or around the clock. Prime-rated generators are built and specified for sustained output with defined load management.',
      'Using a backup-rated generator as a continuous power source — or a prime-rated machine purely for rare outages — means paying for the wrong capability. Our datasheets state the ratings clearly, and our team can help you decide which configuration matches your needs through the Request a Quote form.',
    ],
  },
];

export const resourceCategories: { slug: ArticleCategory | 'faq'; label: string; description: string }[] = [
  {
    slug: 'selection',
    label: 'Selection Guides',
    description: 'Choose the right generator for your application with practical sizing and selection guides.',
  },
  {
    slug: 'maintenance',
    label: 'Maintenance Guides',
    description: 'Keep your generator ready and reliable with maintenance routines and best practices.',
  },
  {
    slug: 'technical',
    label: 'Technical Articles',
    description: 'Understand the technical side of power generation — ratings, fuels, and installation.',
  },
  {
    slug: 'faq',
    label: 'FAQs',
    description: 'Answers to common questions about generators, power ratings, and ADI HASH service.',
  },
];

export function getArticle(slug: string): ResourceArticle | undefined {
  return resourceArticles.find((a) => a.slug === slug);
}
