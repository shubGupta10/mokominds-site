import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';
import { getPublishedEvents } from '@/lib/event-utils';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/about', '/programs', '/events', '/gallery', '/contact'].map(
    (route) => ({
      url: `${siteConfig.url}${route}`,
      lastModified: new Date().toISOString(),
      changeFrequency: (route === '' ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
      priority: route === '' ? 1 : 0.8,
    })
  );

  const eventRoutes = getPublishedEvents().map((event) => ({
    url: `${siteConfig.url}/events/${event.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  return [...routes, ...eventRoutes];
}
