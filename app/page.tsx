import type { Metadata } from 'next';
import { ResourceBrowser } from '@/components/resource-browser';
import { EMPTY_FILTERS, FILTER_KEYS, type Filters } from '@/lib/filters';
import { allResources } from '@/lib/resources';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default async function HomePage({ searchParams }: PageProps<'/'>) {
  const params = await searchParams;
  const initialFilters = FILTER_KEYS.reduce<Filters>((filters, key) => {
    const value = params[key];
    return typeof value === 'string' ? { ...filters, [key]: value } : filters;
  }, EMPTY_FILTERS);

  return (
    <ResourceBrowser
      key={JSON.stringify(initialFilters)}
      title="All resources"
      description="Reviewed front-end resources, each with a reason to open it. No sponsored entries."
      resources={allResources}
      groupBy="topicTitle"
      initialFilters={initialFilters}
    />
  );
}
