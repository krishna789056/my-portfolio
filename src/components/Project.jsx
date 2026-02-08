import { portfolio } from "../data/portfolio";
import ProjectCard from "./ProjectCard";

export default function Project() {
  return (
    <section id="project" className="mx-auto max-w-5xl px-4 py-16">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="text-white/60 mb-2">Project</p>
          <h2 className="text-3xl font-semibold" align="center">My stack & Projects </h2>
          <p className="mt-3 text-white/70 max-w-2xl" align="center">
            Projects focused on clean API design, well-structured data models, and practical, user-focused interfaces. Emphasis is placed on maintainability, clarity, and real-world usability.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {portfolio.project.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
