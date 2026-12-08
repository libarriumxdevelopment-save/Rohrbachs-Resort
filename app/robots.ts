import type { MetadataRoute } from 'next';
import { siteUrl, siteUrlFor } from '@/lib/site-url';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: siteUrl ? '/' : undefined,
      disallow: siteUrl ? ['/api/'] : '/',
    },
    sitemap: siteUrlFor('/sitemap.xml'),
  };
}
