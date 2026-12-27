import type { ListedResource } from './resources';

export const FILTER_KEYS = ['q', 'type', 'level', 'price'] as const;
export type Filters = Record<(typeof FILTER_KEYS)[number], string>;
export type View = { filters: Filters; resource: string };

export const EMPTY_FILTERS: Filters = { q: '', type: '', level: '', price: '' };

export function filterResources(resources: ListedResource[], filters: Filters) {
  const words = filters.q.toLowerCase().split(/\s+/).filter(Boolean);

  return resources.filter(resource => {
    if (filters.type && resource.type !== filters.type) return false;
    if (filters.level && resource.level !== filters.level && resource.level !== 'all') return false;
    if (filters.price && resource.price !== filters.price) return false;

    const text = `${resource.name} ${resource.description} ${resource.topicTitle} ${resource.group} ${resource.type}`.toLowerCase();
    return words.every(word => text.includes(word));
  });
}

export function readView(params: Record<string, string | string[] | undefined>): View {
  const read = (key: string) => (typeof params[key] === 'string' ? params[key] : '');
  return { filters: { q: read('q'), type: read('type'), level: read('level'), price: read('price') }, resource: read('resource') };
}

export function toQueryString({ filters, resource }: View) {
  const params = new URLSearchParams(FILTER_KEYS.filter(key => filters[key]).map(key => [key, filters[key]]));
  if (resource) params.set('resource', resource);

  return params.size > 0 ? `?${params}` : '';
}

export function getSharePath({ topic, name }: ListedResource) {
  return `/resources/${topic}${toQueryString({ filters: EMPTY_FILTERS, resource: name })}`;
}
