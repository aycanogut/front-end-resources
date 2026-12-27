import type { MetadataRoute } from 'next';
import { topics } from '@/lib/resources';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/new', '/guides', '/archive', ...topics.map(topic => `/resources/${topic.slug}`)];
  return paths.map(path => ({ url: `${site.url}${path}` }));
}
