import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  const pages = [
    { path: '', priority: 1 },
    { path: '/book', priority: 0.9 },
    { path: '/privacy-policy', priority: 0.3 },
    { path: '/terms-of-service', priority: 0.3 },
    { path: '/cookie-policy', priority: 0.3 },
  ];

  return pages.map(({ path, priority }) => ({
    url: `${siteUrl}${path}`,

    changeFrequency: 'monthly',
    priority,
  }));
}
