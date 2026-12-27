import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { getSharePath } from '@/lib/filters';
import { LEVEL_LABELS, PRICE_LABELS, TYPE_LABELS } from '@/lib/labels';
import type { ListedResource } from '@/lib/resources';
import { CopyLink } from './copy-link';
import { SiteIcon } from './site-icon';

type Props = {
  resource: ListedResource;
  alternatives: ListedResource[];
  related?: ListedResource[];
  onSelect: (name: string) => void;
};

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

export function ResourceDetail({ resource, alternatives, related = [], onSelect }: Props) {
  const facts = [
    { label: 'Type', value: TYPE_LABELS[resource.type] },
    { label: 'Level', value: LEVEL_LABELS[resource.level] },
    { label: 'Price', value: PRICE_LABELS[resource.price] },
    { label: 'Link checked', value: resource.checkedAt && dateFormat.format(new Date(resource.checkedAt)) },
  ].filter(fact => fact.value);

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-4">
        <SiteIcon resource={resource} />
        <h2 className="min-w-0 text-2xl font-semibold tracking-tight wrap-break-word">{resource.name}</h2>
      </div>
      <p className="mt-2 text-pretty">{resource.description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <a
          href={resource.url}
          target="_blank"
          rel="noopener"
          className="bg-signal text-on-signal inline-flex h-10 items-center gap-2 rounded-md px-4 text-sm font-medium hover:brightness-95"
        >
          Open {new URL(resource.url).hostname.replace(/^www\./, '')}
          <ArrowUpRight
            className="size-4"
            aria-hidden
          />
          <span className="sr-only">in a new tab</span>
        </a>
        <CopyLink path={getSharePath(resource)} />
      </div>

      <dl className="border-line mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-y py-4 xl:grid-cols-4">
        {facts.map(fact => (
          <div key={fact.label}>
            <dt className="text-muted text-sm">{fact.label}</dt>
            <dd className="mt-1">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {resource.chooseWhen && (
        <DetailSection title="Choose it when">
          <p className="text-pretty">{resource.chooseWhen}</p>
        </DetailSection>
      )}
      {resource.guide && (
        <DetailSection title="Guide">
          <Link
            href={`/guides#${resource.guide.slug}`}
            className="text-accent font-medium underline-offset-4 hover:underline"
          >
            {resource.guide.question}
          </Link>
        </DetailSection>
      )}
      {alternatives.length > 0 && (
        <DetailSection title="Compare with">
          <ResourceButtons
            resources={alternatives}
            onSelect={onSelect}
          />
        </DetailSection>
      )}
      {related.length > 0 && (
        <DetailSection title={`More in ${resource.group}`}>
          <ResourceButtons
            resources={related}
            onSelect={onSelect}
          />
        </DetailSection>
      )}
    </div>
  );
}

function DetailSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6">
      <h3 className="text-muted mb-1 text-sm">{title}</h3>
      {children}
    </section>
  );
}

function ResourceButtons({ resources, onSelect }: { resources: ListedResource[]; onSelect: Props['onSelect'] }) {
  return (
    <ul>
      {resources.map(resource => (
        <li key={resource.name}>
          <button
            type="button"
            onClick={() => onSelect(resource.name)}
            className="group flex w-full cursor-pointer items-center gap-4 py-2 text-left"
          >
            <SiteIcon resource={resource} />
            <span className="min-w-0">
              <span className="text-accent block font-medium underline-offset-4 group-hover:underline">{resource.name}</span>
              <span className="text-muted block text-sm text-pretty">{resource.description}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
