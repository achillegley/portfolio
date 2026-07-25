import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import { flagshipProjects } from "@/lib/data";

export default function Projects() {
  return (
    <section className="mx-auto max-w-7xl px-6 sm:px-8 py-20">
      <SectionHeading index="04" title="projects" id="projects" />
      <div className="grid sm:grid-cols-2 gap-6">
        {flagshipProjects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
