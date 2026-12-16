import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/content";

export default function Projects() {
  return (
    <section id="projects" className="section-pad relative">
      <div aria-hidden="true" className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-[#ECDFF6]/50 blur-3xl" />
      <div className="container-shell relative">
        <SectionHeading
          kicker="Featured Work"
          title="Projects I've built"
          description="A collection of projects that reflect my curiosity, creativity, and love for building meaningful things."
        />

        <div className="grid md:grid-cols-2 gap-7 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-ink-soft">
          These are real projects from my learning journey.{" "}
          <span className="text-[#7A5FC8]">More on the way as I keep building.</span>
        </p>
      </div>
    </section>
  );
}
