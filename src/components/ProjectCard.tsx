import type { Project } from "@/lib/data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="rounded-lg border border-border bg-surface overflow-hidden flex flex-col p-6">
      <h3 className="text-lg font-medium text-foreground">{project.name}</h3>
      <p className="mt-1 font-mono text-sm text-accent">{project.tagline}</p>
      <p className="mt-3 text-sm text-muted leading-relaxed flex-1">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded border border-border px-2 py-0.5 font-mono text-xs text-muted"
          >
            {tech}
          </span>
        ))}
      </div>

      {project.links && project.links.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-4 font-mono text-sm">
          {project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:text-accent-strong"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
