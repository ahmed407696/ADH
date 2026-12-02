/**
 * ADI HASH — SITE CONTENT (centralized)
 * ───────────────────────────────────────
 * EDIT THIS FILE TO UPDATE THE WEBSITE — no other file needs to change.
 *
 * Change homepage headlines, text, contact details, phone, WhatsApp,
 * email, social links, FAQs, and SEO metadata here.
 *
 * Values shown below are EDITABLE PLACEHOLDERS — replace them with the
 * real ADI HASH details before launch.
 */

export const site = {
  brand: {
    name: 'ADI HASH',
    tagline: 'Precision Power Engineering',
    description:
      'ADI HASH designs and delivers premium electric generators and power generation solutions engineered for reliability, performance, and total peace of mind.',
  },

  // ── Contact (replace with real details) ──────────────────────────────────
  contact: {
    email: 'contact@adihash.example', // ← change to real email
    phone: '+216 00 000 000', // ← change to real phone
    whatsapp: '+216 00 000 000', // ← change to real WhatsApp number (digits only, with country code)
    address: 'Industrial Zone, Sousse, Tunisia', // ← change to real address
    addressNote: 'Visits by appointment',
    workingHours: 'Sunday – Thursday · 8:00 – 18:00',
    responseTime: 'We typically reply within one business day.',
  },

  // ── Social links (leave empty strings to hide) ──────────────────────────
  social: {
    facebook: '',
    linkedin: '',
    instagram: '',
    youtube: '',
    x: '',
  },

  // ── Navigation ───────────────────────────────────────────────────────────
  nav: {
    primary: [
      { label: 'Home', href: '/' },
      { label: 'Products', href: '/products/' },
      { label: 'Applications', href: '/applications/' },
      { label: 'About', href: '/about/' },
      { label: 'Resources', href: '/resources/' },
      { label: 'Contact', href: '/contact/' },
    ],
    cta: { label: 'Request a Quote', href: '/quote/' },
  },

  // ── Homepage hero ─────────────────────────────────────────────────────────
  hero: {
    eyebrow: 'Premium Power Generation Solutions',
    title: 'Power That Never Stops. Engineered For What Matters.',
    subtitle:
      'ADI HASH builds premium electric generators and complete power generation solutions — precision-engineered for industrial, commercial, and critical-uptime applications across Tunisia, Africa, and beyond.',
    primaryCta: { label: 'Explore Our Generators', href: '/products/' },
    secondaryCta: { label: 'Request a Quote', href: '/quote/' },
    stats: [
      { value: '5–2500', label: 'kVA range' },
      { value: '24/7', label: 'Reliability focus' },
      { value: 'Industrial', label: 'Grade engineering' },
      { value: 'Global', label: 'Deployment ready' },
    ],
  },

  // ── Brand introduction ────────────────────────────────────────────────────
  intro: {
    title: 'ADI HASH — The Power Partner You Can Build On',
    paragraphs: [
      'ADI HASH is a premium generator brand built around a simple principle: power generation must be reliable, precisely engineered, and supported with professional service. From compact backup sets to large industrial power systems, every ADI HASH solution is designed to deliver dependable performance in the moments that matter most.',
      'We combine modern engineering, quality components, and a customer-first approach to deliver power solutions for industries across Tunisia, North Africa, and international markets.',
    ],
  },

  // ── Advantages / differentiators ──────────────────────────────────────────
  advantages: [
    {
      icon: 'ShieldCheck',
      title: 'Engineered Reliability',
      text: 'Robust engine and alternator pairing, rigorous testing, and overload-ready designs built for continuous, dependable operation.',
    },
    {
      icon: 'Zap',
      title: 'Precision Power',
      text: 'Clean, stable electrical output with tight voltage and frequency regulation for sensitive equipment and critical loads.',
    },
    {
      icon: 'Cpu',
      title: 'Modern Control Systems',
      text: 'Advanced control panels, automated transfer, and remote-monitoring-ready architecture for effortless power management.',
    },
    {
      icon: 'Wrench',
      title: 'Professional Support',
      text: 'Technical support, maintenance guidance, and responsive service planning that keeps your power available, season after season.',
    },
    {
      icon: 'Leaf',
      title: 'Efficient by Design',
      text: 'Fuel-efficient operation and smart engineering reduce running costs while maintaining the performance your operations demand.',
    },
    {
      icon: 'Globe',
      title: 'Scalable Solutions',
      text: 'From a single backup set to complete power installations, ADI HASH solutions scale with the needs of your project.',
    },
  ],

  // ── Featured / categories ──────────────────────────────────────────────────
  categories: [
    {
      slug: 'diesel',
      title: 'Diesel Generators',
      text: 'Rugged, fuel-efficient diesel gen-sets for industrial and commercial power, from compact backup to high-capacity installations.',
      image: '/images/categories/diesel.jpg',
    },
    {
      slug: 'gas',
      title: 'Gas Generators',
      text: 'Natural gas and bi-fuel solutions for operations where cleaner, cost-effective power generation is required.',
      image: '/images/categories/gas.jpg',
    },
    {
      slug: 'industrial',
      title: 'Industrial Power',
      text: 'High-capacity, continuous-duty power systems engineered for factories, infrastructure, and heavy industry.',
      image: '/images/categories/industrial.jpg',
    },
    {
      slug: 'residential',
      title: 'Backup & Residential',
      text: 'Quiet, compact backup power sets that keep homes and small businesses running when the grid cannot.',
      image: '/images/categories/residential.jpg',
    },
  ],

  // ── Why choose ADI HASH ────────────────────────────────────────────────────
  whyChoose: {
    title: 'Why Choose ADI HASH',
    subtitle: 'Professional-grade power, delivered with engineering discipline and genuine care.',
    points: [
      { title: 'Quality-first engineering', text: 'Every generator is specified around the demands of its application — components, testing, and controls are chosen for long-term reliability.' },
      { title: 'Transparent specifications', text: 'Complete, detailed datasheets for every model: power ratings, electrical data, dimensions, and more — no hidden compromises.' },
      { title: 'Application expertise', text: 'Industrial, construction, healthcare, telecom, agriculture, and more — we help you match the right power solution to your needs.' },
      { title: 'Responsive, professional service', text: 'From quotation to commissioning and maintenance, our team treats your uptime as the priority.' },
    ],
  },

  // ── Final CTA band ────────────────────────────────────────────────────────
  cta: {
    title: 'Ready to Power Your Project With Confidence?',
    text: 'Tell us your power requirements and get a tailored quotation from the ADI HASH team — fast, professional, and obligation-free.',
    cta: { label: 'Request a Quote', href: '/quote/' },
    secondaryCta: { label: 'Browse Generators', href: '/products/' },
  },

  // ── About page ─────────────────────────────────────────────────────────────
  about: {
    title: 'About ADI HASH',
    intro:
      'ADI HASH is a premium electric generator brand focused on reliable, professionally engineered power generation solutions for Tunisia, North Africa, Africa, and international markets.',
    mission: {
      title: 'Our Mission',
      text: 'To deliver premium, reliable power generation solutions that enable businesses and communities to operate with confidence — backed by engineering quality and professional support.',
    },
    vision: {
      title: 'Our Vision',
      text: 'To be a trusted, internationally recognized generator brand known for dependable power, modern engineering, and customer-first service.',
    },
    values: [
      { title: 'Reliability', text: 'We design and deliver power solutions that perform, every time they are needed.' },
      { title: 'Engineering quality', text: 'Precision, robustness, and attention to detail are the standard in everything we build.' },
      { title: 'Customer focus', text: 'We listen, we advise, and we support — your power needs come first.' },
      { title: 'Professionalism', text: 'Clear communication, honest specifications, and dependable service.' },
    ],
    commitment: {
      title: 'Our Commitment to Quality',
      text: 'Quality is not an add-on — it is the starting point. Every ADI HASH generator is specified with reliable components, tested to perform, and supported by professional service so that customers receive power they can depend on.',
    },
    supportPhilosophy: {
      title: 'Customer Support Philosophy',
      text: 'We believe support begins before the sale. From selecting the right generator for your application to installation guidance, maintenance advice, and responsive after-sales service, our team is committed to keeping your power available.',
    },
    approach: {
      title: 'Our Approach to Power Solutions',
      points: [
        'Application-first sizing — we match power solutions to the real demands of your site and operations.',
        'Complete transparency — clear specifications, detailed datasheets, and no hidden compromises.',
        'Professional delivery — structured quotation, clear timelines, and dependable commissioning support.',
        'Long-term partnership — maintenance guidance and responsive support that keeps your investment performing.',
      ],
    },
  },

  // ── FAQs ──────────────────────────────────────────────────────────────────
  faqs: [
    {
      q: 'How do I choose the right generator for my needs?',
      a: 'Start with the total load you need to power, the power quality your equipment requires, and how the generator will be used (backup or continuous). Our Resources section includes a generator selection guide, and our team can help you size the right solution through the Request a Quote form.',
    },
    {
      q: 'What is the difference between kVA and kW?',
      a: 'kVA measures apparent power (total power supplied), while kW measures real power (the power that actually does work). The relationship depends on the power factor of your load. Our product datasheets list both ratings so you can plan accurately.',
    },
    {
      q: 'Can I request a customized generator solution?',
      a: 'Yes. Use the Request a Quote form to share your required power, voltage, frequency, phase, fuel type, quantity, and any technical requirements. Our team will prepare a tailored proposal based on your needs.',
    },
    {
      q: 'Do you provide maintenance and after-sales support?',
      a: 'Yes. Professional support and maintenance guidance are part of the ADI HASH service. Contact us through the Contact page or request a quote to discuss support for your specific installation.',
    },
    {
      q: 'Which markets does ADI HASH serve?',
      a: 'ADI HASH serves customers in Tunisia, North Africa, Africa, and international markets. Contact us with your location and requirements so we can support you effectively.',
    },
    {
      q: 'How long does a quotation take?',
      a: 'Most quotations are prepared within one business day of receiving a complete inquiry. Providing detailed technical requirements in the Request a Quote form helps us respond faster.',
    },
  ],

  // ── SEO defaults (per-page metadata can override these) ────────────────────
  seo: {
    title: 'ADI HASH — Premium Electric Generators & Power Generation Solutions',
    description:
      'ADI HASH designs and delivers premium electric generators and power generation solutions engineered for reliability. Request a quote for industrial, commercial, and backup power.',
    keywords: [
      'electric generators',
      'diesel generators',
      'power generation',
      'industrial generators',
      'generator suppliers Tunisia',
      'backup power',
      'genset',
      'ADI HASH',
    ],
    // Social share image (replace with a real brand image before launch)
    ogImage: '/images/og/og-image.jpg',
  },

  // ── Footer notes ───────────────────────────────────────────────────────────
  footer: {
    tagline: 'Premium power generation solutions — engineered for reliability.',
    legalName: 'ADI HASH', // ← change to the legal entity name
    legalNote: '© 2026 ADI HASH. All rights reserved.',
  },
};

export type Site = typeof site;
