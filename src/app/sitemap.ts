import type { MetadataRoute } from 'next';
import { getAvailableProducts } from '@/data/products';
import { applications } from '@/data/applications';
import { resourceArticles } from '@/data/resources';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages = [
    '',
    '/about/',
    '/products/',
    '/quote/',
    '/applications/',
    '/contact/',
    '/resources/',
    '/privacy/',
  ];

  return [
    ...staticPages.map((path) => ({
      url: `https://adihash.example${path}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: path === '' ? 1 : 0.8,
    })),
    ...getAvailableProducts().map((p) => ({
      url: `https://adihash.example/products/${p.slug}/`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    ...applications.map((a) => ({
      url: `https://adihash.example/applications/${a.slug}/`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...resourceArticles.map((a) => ({
      url: `https://adihash.example/resources/${a.slug}/`,
      lastModified: new Date(a.date),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })),
  ];
}
