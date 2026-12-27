import Link from 'next/link';
import { PageHeading } from '@/components/page-heading';

export default function NotFound() {
  return (
    <>
      <PageHeading
        title="Page not found"
        description="This page may have moved when the collection was reorganized."
      />
      <Link
        href="/"
        className="text-accent mx-4 inline-block py-1 font-medium underline-offset-4 hover:underline sm:mx-6"
      >
        Search all resources
      </Link>
    </>
  );
}
