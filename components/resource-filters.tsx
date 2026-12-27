import { Search } from 'lucide-react';
import type { Ref } from 'react';
import { EMPTY_FILTERS, type Filters } from '@/lib/filters';
import { LEVEL_LABELS, PRICE_LABELS, TYPE_LABELS } from '@/lib/labels';
import { FilterSelect } from './filter-select';

type Props = {
  filters: Filters;
  types: Set<string>;
  resultCount: number;
  searchRef: Ref<HTMLInputElement>;
  onChange: (changes: Partial<Filters>) => void;
};

const toOptions = (labels: Record<string, string>) => Object.entries(labels).map(([value, label]) => ({ value, label }));

const typeOptions = toOptions(TYPE_LABELS);
const levelOptions = toOptions(LEVEL_LABELS).filter(option => option.value !== 'all');
const priceOptions = toOptions(PRICE_LABELS);

export function ResourceFilters({ filters, types, resultCount, searchRef, onChange }: Props) {
  const selects = [
    { key: 'type', label: 'Type', empty: 'Any type', options: typeOptions.filter(option => types.has(option.value)) },
    { key: 'level', label: 'Level', empty: 'Any level', options: levelOptions },
    { key: 'price', label: 'Price', empty: 'Any price', options: priceOptions },
  ] as const;

  return (
    <div className="border-line bg-canvas sticky top-14 z-10 border-y px-4 py-2 sm:px-6 md:top-0">
      <div className="relative">
        <Search
          className="text-muted pointer-events-none absolute top-1/2 left-0 size-4 -translate-y-1/2"
          aria-hidden
        />
        <input
          ref={searchRef}
          type="search"
          aria-label="Search resources"
          aria-keyshortcuts="/"
          value={filters.q}
          onChange={event => onChange({ q: event.target.value })}
          placeholder="Search, or press /"
          autoComplete="off"
          className="placeholder:text-muted h-10 w-full rounded-sm pr-2 pl-8"
        />
      </div>
      <div className="flex flex-wrap items-center gap-2 pb-1 text-sm">
        {selects.map(({ key, label, empty, options }) => (
          <FilterSelect
            key={key}
            label={label}
            value={filters[key]}
            options={[{ value: '', label: empty }, ...options]}
            onChange={value => onChange({ [key]: value })}
          />
        ))}
        {Object.values(filters).some(Boolean) && (
          <button
            type="button"
            onClick={() => onChange(EMPTY_FILTERS)}
            className="text-accent h-8 cursor-pointer px-1 font-medium underline-offset-4 hover:underline"
          >
            Clear
          </button>
        )}
        <p
          role="status"
          className="text-muted ml-auto tabular-nums"
        >
          {resultCount} {resultCount === 1 ? 'result' : 'results'}
        </p>
      </div>
    </div>
  );
}
