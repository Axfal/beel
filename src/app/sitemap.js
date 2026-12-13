import { seedServices, seedProjects } from '@/lib/seed-data';

export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://the-beel.vercel.app';
  const now = new Date();

  const staticRoutes = [
    '',
    '/services',
    '/about',
    '/portfolio',
    '/discuss-project',
    '/contact',
    '/careers',
    '/privacy',
    '/terms'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : 0.8
  }));

  const serviceRoutes = seedServices.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75
  }));

  const projectRoutes = seedProjects.map((p) => ({
    url: `${baseUrl}/portfolio/${p.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes];
}
