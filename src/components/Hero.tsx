import Image from "next/image";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-7xl px-6 sm:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32">
      <div className="flex flex-col-reverse sm:flex-row sm:items-start sm:justify-between gap-10">
        <div>
          <p className="font-mono text-sm text-accent mb-5">
            <span className="text-muted">$</span> whoami
            <span className="cursor-blink">_</span>
          </p>
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-foreground text-glow max-w-3xl">
            {profile.name}
          </h1>
          <p className="mt-4 font-mono text-lg sm:text-xl text-accent">{profile.role}</p>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-muted leading-relaxed">
            {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-md bg-accent px-5 py-2.5 font-mono text-sm font-medium text-on-accent hover:bg-accent-strong transition-colors"
            >
              view projects
            </a>
            <a
              href="#contact"
              className="rounded-md border border-border px-5 py-2.5 font-mono text-sm text-foreground hover:border-accent hover:text-accent transition-colors"
            >
              get in touch
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm text-muted">
            <span>{profile.location}</span>
            <span className="text-border">·</span>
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

        <div className="shrink-0 self-center sm:self-auto">
          <div className="relative h-36 w-36 sm:h-48 sm:w-48 rounded-full overflow-hidden border border-border shadow-[0_0_40px_rgba(110,231,183,0.15)]">
            <Image
              src="/images/profile.png"
              alt={profile.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 640px) 144px, 192px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
