import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { services } from '@/lib/services';
import { products } from '@/lib/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-08-01');

  const staticRoutes = ['', '/services', '/products', '/about', '/contact'].map((path) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${site.url}/services/${s.slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const productRoutes = products.map((p) => ({
    url: `${site.url}/products/${p.slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const legalRoutes = ['/legal/privacy', '/legal/terms'].map((path) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: 'yearly' as const,
    priority: 0.3,
  }));

  return [...staticRoutes, ...serviceRoutes, ...productRoutes, ...legalRoutes];
}
