/**
 * ADI HASH — APPLICATIONS CONTENT (centralized)
 * ─────────────────────────────────────────────
 * EDIT THIS FILE to update the Applications section and pages.
 */

export interface Application {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  bullets: string[];
}

export const applications: Application[] = [
  {
    slug: 'industrial',
    title: 'Industrial',
    shortDescription: 'Continuous, dependable power for factories and production lines.',
    description:
      'Industrial operations cannot tolerate power interruptions. ADI HASH generators are specified for continuous-duty performance, delivering stable three-phase power that keeps production lines, machinery, and control systems running — whether as primary power or dependable backup.',
    image: '/images/applications/industrial.svg',
    bullets: [
      'Continuous-duty power for production lines',
      'Stable three-phase output for industrial machinery',
      'Scalable solutions from 50 kVA to multi-megawatt',
      'Control-system integration and monitoring support',
    ],
  },
  {
    slug: 'construction',
    title: 'Construction',
    shortDescription: 'Mobile power that keeps sites productive, on schedule.',
    description:
      'Construction sites need flexible, reliable power from day one to handover. ADI HASH generator solutions provide dependable temporary and standby power for tools, lighting, and site systems — engineered for the rigors of the job site.',
    image: '/images/applications/construction.svg',
    bullets: [
      'Reliable power for tools, lighting, and site systems',
      'Compact, transportable solutions for mobile use',
      'Robust enclosures built for job-site conditions',
      'Fast deployment for temporary and standby power',
    ],
  },
  {
    slug: 'agriculture',
    title: 'Agriculture',
    shortDescription: 'Power for irrigation, processing, and farm operations.',
    description:
      'From irrigation pumps to processing equipment, farms depend on uninterrupted power. ADI HASH generators deliver reliable performance for agricultural operations, ensuring that critical tasks continue even when grid power is unavailable.',
    image: '/images/applications/agriculture.svg',
    bullets: [
      'Power for irrigation and pumping systems',
      'Reliable operation for processing and storage',
      'Efficient engines for extended run times',
      'Solutions sized for farm-scale loads',
    ],
  },
  {
    slug: 'healthcare',
    title: 'Healthcare',
    shortDescription: 'Critical power for facilities where uptime is life-critical.',
    description:
      'Healthcare facilities require power that never fails. ADI HASH generator solutions are specified for critical-load applications, supporting lighting, medical equipment, and essential systems with dependable backup power and clean, stable output.',
    image: '/images/applications/healthcare.svg',
    bullets: [
      'Dependable backup for critical loads',
      'Clean, stable power for sensitive equipment',
      'Fast-start performance for emergency conditions',
      'Professional-grade reliability for facility operations',
    ],
  },
  {
    slug: 'commercial',
    title: 'Commercial',
    shortDescription: 'Power that keeps businesses open and trading.',
    description:
      'Retail, offices, and service businesses need power they can count on. ADI HASH commercial generators provide reliable backup and standby power, protecting revenue, data, and customer operations during outages.',
    image: '/images/applications/commercial.svg',
    bullets: [
      'Backup power for retail and service businesses',
      'Stable output for offices and facilities',
      'Quiet, space-efficient enclosures',
      'Automatic transfer-ready configurations',
    ],
  },
  {
    slug: 'telecommunications',
    title: 'Telecommunications',
    shortDescription: 'Mission-critical power for towers, sites, and networks.',
    description:
      'Telecom infrastructure must stay online around the clock. ADI HASH generator solutions deliver dependable standby and continuous power for towers, transmission sites, and network equipment — engineered for the reliability that communications demand.',
    image: '/images/applications/telecom.svg',
    bullets: [
      'Dependable standby power for critical sites',
      'Stable, clean output for sensitive electronics',
      'Extended-run fuel solutions',
      'Support for remote and hard-to-reach locations',
    ],
  },
  {
    slug: 'infrastructure',
    title: 'Infrastructure',
    shortDescription: 'Power for utilities, water, and public-works systems.',
    description:
      'Infrastructure projects and utilities require power that performs under pressure. ADI HASH generator solutions support water systems, public works, and utility applications with robust, high-capacity power delivery.',
    image: '/images/applications/infrastructure.svg',
    bullets: [
      'High-capacity power for infrastructure projects',
      'Robust, continuous-duty performance',
      'Scalable configurations for large installations',
      'Reliable operation in demanding conditions',
    ],
  },
  {
    slug: 'residential',
    title: 'Residential Backup Power',
    shortDescription: 'Keep the power on at home, whatever happens.',
    description:
      'When the grid goes down, a home backup generator keeps life moving. ADI HASH residential generators deliver quiet, dependable power for the essentials — lighting, refrigeration, and key appliances — so families stay comfortable and connected.',
    image: '/images/applications/residential.svg',
    bullets: [
      'Quiet, dependable backup for essential circuits',
      'Compact, space-efficient designs',
      'Automatic start and transfer-ready operation',
      'Low maintenance for long-term peace of mind',
    ],
  },
];

export function getApplication(slug: string): Application | undefined {
  return applications.find((a) => a.slug === slug);
}
