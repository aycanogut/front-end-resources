import type { ListedResource } from './resources';

export const FILTER_KEYS = ['q', 'type', 'level', 'price'] as const;
export type Filters = Record<(typeof FILTER_KEYS)[number], string>;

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

export function toQueryString(filters: Filters) {
  const params = new URLSearchParams(FILTER_KEYS.filter(key => filters[key]).map(key => [key, filters[key]]));
  return params.size > 0 ? `?${params}` : '';
}
