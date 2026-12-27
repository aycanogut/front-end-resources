import { ArrowUpRight } from 'lucide-react';
import { TYPE_LABELS } from '@/lib/labels';
import type { ListedResource } from '@/lib/resources';
import { SiteIcon } from './site-icon';

type Props = {
  resource: ListedResource;
  isSelected: boolean;
  isOpen: boolean;
  onSelect: () => void;
};

export function ResourceRow({ resource, isSelected, isOpen, onSelect }: Props) {
  return (
    <div
      className={`flex scroll-my-40 items-stretch border-l-2 pr-2 sm:pr-4 ${
        isOpen
          ? 'border-signal bg-selected'
          : isSelected
            ? 'hover:bg-raised lg:border-signal lg:bg-selected border-transparent'
            : 'hover:bg-raised border-transparent'
      }`}
    >
      <button
        type="button"
        data-resource={resource.name}
        aria-expanded={isOpen}
        aria-current={isSelected || undefined}
        onClick={onSelect}
        className="flex min-w-0 flex-1 cursor-pointer scroll-my-40 items-center gap-4 py-2 pr-2 pl-4 text-left -outline-offset-2 sm:pl-6"
      >
        <SiteIcon resource={resource} />
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline gap-2">
            <span className="truncate font-medium">{resource.name}</span>
            {resource.pick && <span className="text-accent shrink-0 text-xs font-medium">Pick</span>}
            <span className="text-muted ml-auto shrink-0 pl-2 text-xs">{TYPE_LABELS[resource.type]}</span>
          </span>
          <span className="text-muted block truncate text-sm">{resource.description}</span>
        </span>
      </button>
      <a
        href={resource.url}
        target="_blank"
        rel="noopener"
        aria-label={`Open ${resource.name} in a new tab`}
        className="text-muted hover:text-ink flex w-10 shrink-0 items-center justify-center -outline-offset-2"
      >
        <ArrowUpRight
          className="size-4"
          aria-hidden
        />
      </a>
    </div>
  );
}
