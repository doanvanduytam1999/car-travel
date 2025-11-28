import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/constants';
import { guides } from '@/lib/content/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '/',
    '/services',
    '/services/airport-transfer',
    '/services/private-car',
    '/services/private-tour',
    '/itinerary-planner',
    '/guides',
    '/pricing',
    '/about',
    '/contact',
  ];

  const staticUrls = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '/' ? 1 : 0.8,
  }));

  const guideUrls = guides.map((guide) => ({
    url: `${SITE_URL}/guides/${guide.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticUrls, ...guideUrls];
}
