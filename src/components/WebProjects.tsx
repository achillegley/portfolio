import SectionHeading from "./SectionHeading";
import { earlierWebProjects } from "@/lib/data";

export default function WebProjects() {
  return (
    <section className="mx-auto max-w-7xl px-6 sm:px-8 py-20">
      <SectionHeading index="05" title="earlier work" id="web-projects" />
      <p className="text-sm text-muted mb-8 max-w-2xl">
        Full-stack web projects delivered in Togo before moving into blockchain and AI —
        internal business tools and public platforms, mostly on Symfony and Laravel.
      </p>
      <div className="grid sm:grid-cols-2 gap-px bg-border rounded-lg overflow-hidden">
        {earlierWebProjects.map((project) => (
          <div key={project.name} className="bg-surface p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="text-base font-medium text-foreground">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
              </h3>
              <span className="font-mono text-xs text-muted">{project.period}</span>
            </div>
            <p className="mt-1 font-mono text-xs text-accent">{project.client}</p>
            <p className="mt-2 text-sm text-muted leading-relaxed">{project.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-border px-2 py-0.5 font-mono text-xs text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
