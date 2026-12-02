import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/quote/confirmation/'],
    },
    sitemap: 'https://adihash.example/sitemap.xml',
  };
}
