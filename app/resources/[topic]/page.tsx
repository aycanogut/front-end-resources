import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ResourceBrowser } from '@/components/resource-browser';
import { getTopic, topics } from '@/lib/resources';

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map(topic => ({ topic: topic.slug }));
}

export async function generateMetadata({ params }: PageProps<'/resources/[topic]'>): Promise<Metadata> {
  const topic = getTopic((await params).topic);
  if (!topic) notFound();

  return {
    title: `${topic.title} resources`,
    description: topic.description,
    alternates: { canonical: `/resources/${topic.slug}` },
  };
}

export default async function TopicPage({ params }: PageProps<'/resources/[topic]'>) {
  const topic = getTopic((await params).topic);
  if (!topic) notFound();

  return (
    <ResourceBrowser
      key={topic.slug}
      title={topic.title}
      description={topic.description}
      resources={topic.resources}
      groupBy="group"
    />
  );
}
