export function PageHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="px-4 pt-6 pb-6 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="text-muted mt-1 max-w-2xl text-pretty">{description}</p>
    </div>
  );
}
