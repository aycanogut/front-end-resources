import type { Metadata } from 'next';
import { ResourceBrowser } from '@/components/resource-browser';
import { readView } from '@/lib/filters';
import { recentResources } from '@/lib/resources';

const title = 'Recently added';
const description = 'The latest additions to the collection, newest first.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/new' },
};

export default async function NewPage({ searchParams }: PageProps<'/new'>) {
  const view = readView(await searchParams);

  return (
    <ResourceBrowser
      key={JSON.stringify(view)}
      title={title}
      description={description}
      resources={recentResources}
      groupBy="month"
      initialView={view}
    />
  );
}
