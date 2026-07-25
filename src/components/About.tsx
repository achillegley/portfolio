import SectionHeading from "./SectionHeading";
import { profile } from "@/lib/data";

export default function About() {
  return (
    <section className="mx-auto max-w-7xl px-6 sm:px-8 py-20">
      <SectionHeading index="01" title="about" id="about" />
      <div className="grid sm:grid-cols-[2fr_1fr] gap-10">
        <p className="text-base sm:text-lg text-muted leading-relaxed">{profile.bio}</p>
        <dl className="font-mono text-sm space-y-4 border-l border-border pl-6">
          <div>
            <dt className="text-muted">location</dt>
            <dd className="text-foreground">{profile.location}</dd>
          </div>
          <div>
            <dt className="text-muted">email</dt>
            <dd>
              <a href={profile.links.email} className="text-accent hover:text-accent-strong">
                {profile.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-muted">agency</dt>
            <dd className="text-foreground">GleySoft (Web3 dev)</dd>
          </div>
          <div>
            <dt className="text-muted">languages</dt>
            <dd className="text-foreground">French (native), English (fluent)</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
