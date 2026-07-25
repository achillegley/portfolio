import SectionHeading from "./SectionHeading";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section className="mx-auto max-w-7xl px-6 sm:px-8 py-20">
      <SectionHeading index="03" title="experience" id="experience" />
      <ol className="space-y-10">
        {experience.map((entry, i) => (
          <li key={entry.org} className="relative pl-8">
            <span
              className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-background"
              aria-hidden
            />
            {i !== experience.length - 1 && (
              <span
                className="absolute left-[4.5px] top-5 bottom-[-2.5rem] w-px bg-border"
                aria-hidden
              />
            )}
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-medium text-foreground">
                {entry.role} ·{" "}
                {entry.orgUrl ? (
                  <a
                    href={entry.orgUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent hover:text-accent-strong"
                  >
                    {entry.org}
                  </a>
                ) : (
                  <span className="text-accent">{entry.org}</span>
                )}
              </h3>
              <span className="font-mono text-xs text-muted whitespace-nowrap">
                {entry.period} · {entry.location}
              </span>
            </div>
            <ul className="mt-3 space-y-1.5">
              {entry.bullets.map((bullet) => (
                <li key={bullet} className="text-sm text-muted leading-relaxed pl-4 relative">
                  <span className="absolute left-0 text-accent">–</span>
                  {bullet}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
