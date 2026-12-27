'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { EMPTY_FILTERS, filterResources, toQueryString, type Filters, type View } from '@/lib/filters';
import type { ListedResource } from '@/lib/resources';
import { ResourceDetail } from './resource-detail';
import { ResourceFilters } from './resource-filters';
import { ResourceRow } from './resource-row';

type Props = {
  title: string;
  description: string;
  resources: ListedResource[];
  groupBy: keyof typeof groupTitles;
  initialView: View;
};

const DESKTOP_QUERY = '(min-width: 64rem)';
const RELATED_LIMIT = 4;
const URL_DELAY_MS = 250;

const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const groupTitles = {
  topic: (resource: ListedResource) => resource.topicTitle,
  group: (resource: ListedResource) => resource.group,
  month: (resource: ListedResource) => monthFormat.format(new Date(resource.addedAt)),
};

export function ResourceBrowser({ title, description, resources, groupBy, initialView }: Props) {
  const [filters, setFilters] = useState(initialView.filters);
  const [selectedName, setSelectedName] = useState(initialView.resource);
  const [isExpanded, setIsExpanded] = useState(initialView.resource !== '');
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const results = filterResources(resources, filters);
  const groups = Map.groupBy(results, groupTitles[groupBy]);
  const chosen = results.find(resource => resource.name === selectedName);
  const selected = chosen ?? results[0];
  const showsEverything = groupBy === 'topic';
  const query = toQueryString({ filters, resource: chosen?.name ?? '' });

  // Browsers limit how often a page can change its URL, so fast typing and held arrow keys must not write every step.
  useEffect(() => {
    const timer = setTimeout(() => {
      if (window.location.search !== query) window.history.replaceState(null, '', `${window.location.pathname}${query}`);
    }, URL_DELAY_MS);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (initialView.resource) findRow(initialView.resource)?.scrollIntoView({ block: 'center' });
  }, [initialView.resource]);

  useEffect(() => {
    function focusSearch(event: globalThis.KeyboardEvent) {
      const isTyping = event.target instanceof HTMLElement && event.target.closest('input, select, textarea');
      if (event.key !== '/' || isTyping || event.metaKey || event.ctrlKey || event.altKey) return;

      event.preventDefault();
      searchRef.current?.focus();
    }

    document.addEventListener('keydown', focusSearch);
    return () => document.removeEventListener('keydown', focusSearch);
  }, []);

  function updateFilters(changes: Partial<Filters>) {
    setFilters({ ...filters, ...changes });
  }

  function toggleRow(name: string) {
    const isSame = name === selectedName;
    setSelectedName(name);
    setIsExpanded(!isSame || !isExpanded || window.matchMedia(DESKTOP_QUERY).matches);
  }

  function findRow(name: string) {
    return listRef.current?.querySelector<HTMLButtonElement>(`[data-resource="${CSS.escape(name)}"]`);
  }

  function focusRow(name: string) {
    const row = findRow(name);
    row?.focus({ preventScroll: true });
    row?.scrollIntoView({ block: 'nearest' });
  }

  function findAlternatives({ compareWith = [] }: ListedResource) {
    return resources.filter(resource => compareWith.includes(resource.name));
  }

  function findRelated({ name, topic, group, compareWith = [] }: ListedResource) {
    return resources
      .filter(resource => resource.topic === topic && resource.group === group && resource.name !== name && !compareWith.includes(resource.name))
      .slice(0, RELATED_LIMIT);
  }

  function showResource(name: string) {
    if (!results.some(resource => resource.name === name)) updateFilters(EMPTY_FILTERS);
    setSelectedName(name);
    setIsExpanded(true);
    requestAnimationFrame(() => focusRow(name));
  }

  function moveWithArrows(event: KeyboardEvent) {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    const current = (event.target as HTMLElement).dataset.resource;
    if (!step || !current) return;

    event.preventDefault();
    const next = results[results.findIndex(resource => resource.name === current) + step];
    if (!next) return;

    if (window.matchMedia(DESKTOP_QUERY).matches) setSelectedName(next.name);
    focusRow(next.name);
  }

  return (
    <div className="flex">
      <div className="min-w-0 flex-1">
        <div className="px-4 pt-6 pb-4 sm:px-6">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="text-muted mt-1">{description}</p>
        </div>

        <ResourceFilters
          filters={filters}
          types={new Set(resources.map(resource => resource.type))}
          resultCount={results.length}
          searchRef={searchRef}
          onChange={updateFilters}
        />

        <div
          ref={listRef}
          onKeyDown={moveWithArrows}
          className="pb-16"
        >
          {[...groups].map(([group, items]) => (
            <section key={group}>
              <h2 className="text-muted px-4 pt-6 pb-2 text-sm font-medium sm:px-6">{group}</h2>
              <ul>
                {items.map(resource => {
                  const isSelected = resource === selected;
                  const isOpen = isExpanded && resource.name === selectedName;

                  return (
                    <li key={resource.name}>
                      <ResourceRow
                        resource={resource}
                        isSelected={isSelected}
                        isOpen={isOpen}
                        onSelect={() => toggleRow(resource.name)}
                      />
                      {isOpen && (
                        <div className="border-line border-b px-4 py-6 sm:px-6 lg:hidden">
                          <ResourceDetail
                            resource={resource}
                            alternatives={findAlternatives(resource)}
                            onSelect={showResource}
                          />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}

          {results.length === 0 && (
            <div className="px-4 pt-10 sm:px-6">
              <h2 className="text-lg font-semibold">No matches</h2>
              <p className="text-muted mt-1">Try fewer words or remove a filter.</p>
              {!showsEverything && filters.q && (
                <Link
                  href={`/${toQueryString({ filters: { ...EMPTY_FILTERS, q: filters.q }, resource: '' })}`}
                  className="text-accent mt-4 inline-block py-1 font-medium underline-offset-4 hover:underline"
                >
                  Search all topics for “{filters.q}”
                </Link>
              )}
            </div>
          )}
        </div>
      </div>

      <aside
        key={selected?.name}
        aria-label="Details"
        className="border-line sticky top-0 hidden h-dvh w-2/5 shrink-0 overflow-y-auto border-l p-6 lg:block xl:w-1/2 xl:px-8"
      >
        {selected && (
          <ResourceDetail
            resource={selected}
            alternatives={findAlternatives(selected)}
            related={findRelated(selected)}
            onSelect={showResource}
          />
        )}
      </aside>
    </div>
  );
}
