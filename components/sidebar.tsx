'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import { site } from '@/lib/site';
import { ThemeToggle } from './theme-toggle';

type NavItem = { href: string; label: string; count?: number };
type Props = { topicLinks: NavItem[]; total: number };

const NAV_ID = 'site-nav';

const decideLinks: NavItem[] = [
  { href: '/guides', label: 'What to use' },
  { href: '/archive', label: 'Archive' },
];

const externalLinks = [
  { href: site.suggestUrl, label: 'Suggest a resource' },
  { href: site.reportUrl, label: 'Report a problem' },
  { href: site.repoUrl, label: 'GitHub' },
  { href: 'https://aycan.dev', label: 'Made by Aycan Öğüt' },
];

export function Sidebar({ topicLinks, total }: Props) {
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  function closeMenu() {
    if (navRef.current?.matches(':popover-open')) navRef.current.hidePopover();
  }

  function renderLinks(links: NavItem[]) {
    return (
      <ul>
        {links.map(link => {
          const isCurrent = pathname === link.href;

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={closeMenu}
                aria-current={isCurrent ? 'page' : undefined}
                className={`flex justify-between gap-4 rounded-md px-2 py-2 text-sm md:py-1 ${isCurrent ? 'bg-raised text-ink font-medium' : 'text-muted hover:text-ink'}`}
              >
                {link.label}
                {link.count && <span className="tabular-nums">{link.count}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <>
      <header className="border-line bg-canvas sticky top-0 z-20 flex h-14 items-center justify-between border-b px-4 md:hidden">
        <Link
          href="/"
          className="font-semibold tracking-tight"
        >
          {site.name}
        </Link>
        <button
          type="button"
          popoverTarget={NAV_ID}
          aria-label="Open menu"
          className="-mr-2 flex size-10 cursor-pointer items-center justify-center rounded-md"
        >
          <Menu
            className="size-5"
            aria-hidden
          />
        </button>
      </header>

      <nav
        ref={navRef}
        id={NAV_ID}
        popover="auto"
        aria-label="Main"
        className="border-line bg-canvas text-ink inset-y-0 right-auto left-0 m-0 h-dvh max-h-none w-72 flex-col overflow-y-auto border-0 border-r p-4 backdrop:bg-black/50 open:flex md:sticky md:top-0 md:flex md:w-60 md:shrink-0"
      >
        <div className="mb-4 flex items-center justify-between">
          <Link
            href="/"
            onClick={closeMenu}
            className="px-2 font-semibold tracking-tight"
          >
            {site.name}
          </Link>
          <button
            type="button"
            popoverTarget={NAV_ID}
            popoverTargetAction="hide"
            aria-label="Close menu"
            className="flex size-10 cursor-pointer items-center justify-center rounded-md md:hidden"
          >
            <X
              className="size-5"
              aria-hidden
            />
          </button>
        </div>

        {renderLinks([{ href: '/', label: 'All resources', count: total }, { href: '/new', label: 'Recently added' }, ...topicLinks])}

        <h2 className="text-muted mt-6 mb-2 px-2 text-xs font-medium">Decide</h2>
        {renderLinks(decideLinks)}

        <div className="mt-auto flex items-end justify-between pt-8">
          <ul className="text-xs">
            {externalLinks.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-muted hover:text-ink block px-2 py-1"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </>
  );
}
