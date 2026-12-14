import { ExternalLink, Code2 } from "lucide-react";

export default function ProjectCard({ project }) {
  return (
    <article className="theme-card rounded-2xl p-6 flex flex-col justify-between gap-5">
      <div>
        <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed text-[var(--text-secondary)] mb-4">
          {project.description}
        </p>

        {project.tags?.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)]"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      {(project.githubUrl || project.liveUrl) && (
        <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[var(--border-color)]">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-secondary)] hover:underline"
            >
              <Code2 className="w-4 h-4" aria-hidden="true" />
              Source Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-secondary)] hover:underline"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              Live Demo
            </a>
          )}
        </div>
      )}
    </article>
  );
}
