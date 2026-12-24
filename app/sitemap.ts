import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export const dynamic = 'force-static'; // required for a static export

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/privacy`, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
