export default function ProjectCard({ project }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 hover:border-white/30 transition">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold leading-tight">{project.title}</h3>
      </div>

      <p className="mt-2 text-white/70 text-sm leading-relaxed">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="text-xs px-2 py-1 rounded-full bg-white/10 text-white/80 border border-white/10"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-5 flex gap-4 text-sm">
        {project.github && project.github !== "#" && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="text-white/80 hover:text-white"
          >
            GitHub →
          </a>
        )}
        {project.live && project.live !== "#" && (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="text-white/80 hover:text-white"
          >
            Live →
          </a>
        )}
      </div>
    </div>
  );
}
