import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 sm:px-8 py-24 scroll-mt-24">
      <div className="rounded-xl border border-border bg-surface p-10 sm:p-14 text-center">
        <p className="font-mono text-sm text-accent mb-3">
          <span className="text-muted">$</span> curl -X POST /contact
        </p>
        <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-foreground">
          Let&apos;s build something.
        </h2>
        <p className="mt-4 text-muted max-w-xl mx-auto">
          Open to full-stack, AI and blockchain engagements — from smart contract audits to
          production AI systems.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={profile.links.email}
            className="rounded-md bg-accent px-6 py-3 font-mono text-sm font-medium text-on-accent hover:bg-accent-strong transition-colors"
          >
            {profile.email}
          </a>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-sm text-muted">
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">
            github
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">
            linkedin
          </a>
          <a href={profile.links.upwork} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">
            upwork
          </a>
          <a href={profile.links.fiverr} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">
            fiverr
          </a>
        </div>
      </div>
    </section>
  );
}
