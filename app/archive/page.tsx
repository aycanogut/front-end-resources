import type { Metadata } from 'next';
import { PageHeading } from '@/components/page-heading';
import { ResourceLink } from '@/components/resource-link';
import { archive } from '@/lib/resources';

const description = 'Tools you will still meet in tutorials and older codebases, why to avoid them in new projects, and what to use instead.';

export const metadata: Metadata = {
  title: 'Archive',
  description,
  alternates: { canonical: '/archive' },
};

export default function ArchivePage() {
  return (
    <>
      <PageHeading
        title="Archive"
        description={description}
      />
      <ul className="divide-line border-line divide-y border-y">
        {archive.map(item => (
          <li
            key={item.name}
            className="grid gap-2 px-4 py-4 sm:px-6 lg:grid-cols-4 lg:gap-6"
          >
            <h2 className="font-medium">{item.name}</h2>
            <p className="text-muted lg:col-span-2">
              {item.reason}{' '}
              <a
                href={item.source}
                className="text-ink underline underline-offset-4"
              >
                Source<span className="sr-only"> for {item.name}</span>
              </a>
            </p>
            <p>
              Use <ResourceLink name={item.replacement} /> instead
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
