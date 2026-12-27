import type { ListedResource } from '@/lib/resources';

export function SiteIcon({ resource }: { resource: ListedResource }) {
  if (!resource.icon) {
    return (
      <span
        aria-hidden
        className="border-line bg-raised text-muted flex size-8 shrink-0 items-center justify-center rounded-md border text-sm font-medium"
      >
        {resource.name[0].toUpperCase()}
      </span>
    );
  }

  return (
    <span className="border-line flex size-8 shrink-0 items-center justify-center rounded-md border bg-white">
      <img
        src={resource.icon}
        alt=""
        width={20}
        height={20}
        loading="lazy"
        decoding="async"
        className="size-5 object-contain"
      />
    </span>
  );
}
