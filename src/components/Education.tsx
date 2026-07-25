import SectionHeading from "./SectionHeading";
import { education, certifications } from "@/lib/data";

export default function Education() {
  return (
    <section className="mx-auto max-w-7xl px-6 sm:px-8 py-20">
      <SectionHeading index="06" title="education" id="education" />
      <div className="grid sm:grid-cols-2 gap-10">
        <div>
          <h3 className="font-mono text-sm text-accent mb-4">degrees</h3>
          <ul className="space-y-5">
            {education.map((item) => (
              <li key={item.degree}>
                <p className="text-sm text-foreground leading-snug">{item.degree}</p>
                <p className="font-mono text-xs text-muted mt-1">
                  {item.org} · {item.period}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-sm text-accent mb-4">certifications</h3>
          <ul className="space-y-5">
            {certifications.map((item) => (
              <li key={item.name}>
                <p className="text-sm text-foreground leading-snug">{item.name}</p>
                <p className="font-mono text-xs text-muted mt-1">
                  {item.org} · {item.period}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
