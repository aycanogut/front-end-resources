import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ResourceBrowser } from '@/components/resource-browser';
import { readView } from '@/lib/filters';
import { getTopic } from '@/lib/resources';

export async function generateMetadata({ params, searchParams }: PageProps<'/resources/[topic]'>): Promise<Metadata> {
  const topic = getTopic((await params).topic);
  if (!topic) notFound();

  const view = readView(await searchParams);
  const shared = topic.resources.find(resource => resource.name === view.resource);

  return {
    title: shared?.name ?? `${topic.title} resources`,
    description: shared?.description ?? topic.description,
    alternates: { canonical: `/resources/${topic.slug}` },
  };
}

export default async function TopicPage({ params, searchParams }: PageProps<'/resources/[topic]'>) {
  const topic = getTopic((await params).topic);
  if (!topic) notFound();

  const view = readView(await searchParams);

  return (
    <ResourceBrowser
      key={`${topic.slug}${JSON.stringify(view)}`}
      title={topic.title}
      description={topic.description}
      resources={topic.resources}
      groupBy="group"
      initialView={view}
    />
  );
}
