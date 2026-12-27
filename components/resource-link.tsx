import { getResource } from '@/lib/resources';

export function ResourceLink({ name }: { name: string }) {
  return (
    <a
      href={getResource(name).url}
      target="_blank"
      rel="noopener"
      className="text-accent underline-offset-4 hover:underline"
    >
      {name}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
