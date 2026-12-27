import type { Metadata } from 'next';
import { PageHeading } from '@/components/page-heading';
import { ResourceLink } from '@/components/resource-link';
import { guides } from '@/lib/resources';

const description =
  'One recommendation per question, two alternatives, and when each makes sense. These are opinions for new projects, not reasons to rewrite old ones.';

export const metadata: Metadata = {
  title: 'What to use in 2026',
  description,
  alternates: { canonical: '/guides' },
};

export default function GuidesPage() {
  return (
    <>
      <PageHeading
        title="What to use in 2026"
        description={description}
      />
      <div className="divide-line border-line divide-y border-y">
        {guides.map(guide => (
          <section
            key={guide.slug}
            id={guide.slug}
            className="target:bg-selected scroll-mt-14 px-4 py-6 sm:px-6 md:scroll-mt-0 xl:grid xl:grid-cols-5 xl:gap-10"
          >
            <div className="xl:col-span-2">
              <h2 className="text-muted">{guide.question}</h2>
              <p className="mt-1 text-2xl font-semibold tracking-tight">
                <ResourceLink name={guide.pick} />
              </p>
              <p className="mt-2 max-w-xl text-pretty">{guide.why}</p>
            </div>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-10 xl:col-span-3 xl:mt-0">
              {guide.alternatives.map(alternative => (
                <div key={alternative.name}>
                  <dt className="font-medium">
                    <ResourceLink name={alternative.name} />
                  </dt>
                  <dd className="text-muted mt-1 text-sm/6">{alternative.when}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </>
  );
}
