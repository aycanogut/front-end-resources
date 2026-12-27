import type { Metadata } from 'next';
import { ResourceBrowser } from '@/components/resource-browser';
import { readView } from '@/lib/filters';
import { allResources } from '@/lib/resources';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default async function HomePage({ searchParams }: PageProps<'/'>) {
  const view = readView(await searchParams);

  return (
    <ResourceBrowser
      key={JSON.stringify(view)}
      title="All resources"
      description="Reviewed front-end resources, each with a reason to open it. No sponsored entries."
      resources={allResources}
      groupBy="topic"
      initialView={view}
    />
  );
}
