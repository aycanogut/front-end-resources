'use client';

import { Check, ChevronDown } from 'lucide-react';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

type Option = { value: string; label: string };
type Props = {
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
};

export function FilterSelect({ label, value, options, onChange }: Props) {
  const id = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const selectedIndex = Math.max(
    options.findIndex(option => option.value === value),
    0
  );

  useEffect(() => {
    if (isOpen) listRef.current?.children[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [isOpen, activeIndex]);

  function open() {
    setActiveIndex(selectedIndex);
    setIsOpen(true);
  }

  function choose(index: number) {
    setIsOpen(false);
    if (index !== selectedIndex) onChange(options[index].value);
  }

  function findByLetter(letter: string) {
    const start = isOpen ? activeIndex : selectedIndex;
    const order = options.map((_, offset) => (start + offset + 1) % options.length);
    return order.find(index => options[index].label.toLowerCase().startsWith(letter.toLowerCase()));
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    if (!isOpen && ['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
      event.preventDefault();
      open();
      return;
    }

    const last = options.length - 1;
    const target = {
      ArrowDown: Math.min(activeIndex + 1, last),
      ArrowUp: Math.max(activeIndex - 1, 0),
      Home: 0,
      End: last,
    }[event.key];

    if (isOpen && target !== undefined) {
      event.preventDefault();
      setActiveIndex(target);
    } else if (isOpen && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      choose(activeIndex);
    } else if (isOpen && event.key === 'Escape') {
      event.preventDefault();
      setIsOpen(false);
    } else if (/^[a-z]$/i.test(event.key)) {
      const match = findByLetter(event.key);
      if (match === undefined) return;
      setActiveIndex(match);
      setIsOpen(true);
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${id}-list`}
        aria-activedescendant={isOpen ? `${id}-${activeIndex}` : undefined}
        onClick={() => (isOpen ? setIsOpen(false) : open())}
        onKeyDown={handleKeyDown}
        onBlur={() => setIsOpen(false)}
        className={`hover:bg-raised flex h-8 cursor-pointer items-center gap-1 rounded-md border pr-2 pl-3 ${value ? 'border-accent text-accent font-medium' : 'border-control text-muted hover:text-ink'}`}
      >
        {options[selectedIndex].label}
        <ChevronDown
          className={`size-4 ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>
      <ul
        ref={listRef}
        id={`${id}-list`}
        role="listbox"
        aria-label={label}
        hidden={!isOpen}
        onMouseDown={event => event.preventDefault()}
        className="border-line bg-canvas absolute top-full left-0 z-20 mt-1 max-h-80 w-max min-w-full overflow-y-auto rounded-lg border p-1 shadow-lg"
      >
        {options.map((option, index) => (
          <li
            key={option.value}
            id={`${id}-${index}`}
            role="option"
            aria-selected={index === selectedIndex}
            onMouseMove={() => setActiveIndex(index)}
            onClick={() => choose(index)}
            className={`flex h-8 cursor-pointer items-center justify-between gap-6 rounded-sm px-2 ${index === activeIndex ? 'bg-raised' : ''} ${index === selectedIndex ? 'text-accent font-medium' : 'text-ink'}`}
          >
            {option.label}
            {index === selectedIndex && (
              <Check
                className="size-4"
                aria-hidden
              />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
