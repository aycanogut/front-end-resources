'use client';

import { Check, Link2 } from 'lucide-react';
import { useState } from 'react';

const LABELS = { idle: 'Copy link', copied: 'Link copied', failed: 'Could not copy' };

export function CopyLink({ path }: { path: string }) {
  const [status, setStatus] = useState<keyof typeof LABELS>('idle');
  const Icon = status === 'copied' ? Check : Link2;

  async function copy() {
    try {
      await navigator.clipboard.writeText(new URL(path, window.location.origin).href);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="border-control hover:bg-raised inline-flex h-10 cursor-pointer items-center gap-2 rounded-md border px-4 text-sm font-medium"
    >
      <Icon
        className="size-4"
        aria-hidden
      />
      <span role="status">{LABELS[status]}</span>
    </button>
  );
}
