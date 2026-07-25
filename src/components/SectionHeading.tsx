export default function SectionHeading({
  index,
  title,
  id,
}: {
  index: string;
  title: string;
  id: string;
}) {
  return (
    <div id={id} className="flex items-baseline gap-3 mb-10 scroll-mt-24">
      <span className="font-mono text-sm text-accent">{index}</span>
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      <span className="h-px flex-1 bg-border ml-2" />
    </div>
  );
}
