import type { Project } from '../../types';
import './ProjectsSection.css';

function FolderIcon() {
  return (
    <span className="project-icon" aria-hidden="true">
      <svg className="project-icon__back" viewBox="0 0 160 126">
        <path fill="currentColor" d="M0 12Q0 0 12 0H46C58 0 54 12 67 12H148Q160 12 160 24V114Q160 126 148 126H12Q0 126 0 114Z" />
      </svg>
      <span className="project-icon__paper" />
      <span className="project-icon__cover" />
    </span>
  );
}

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-title">
      <div className="projects-stage">
        <div className="projects-title">
          <h2 id="projects-title">
            projects
            <svg viewBox="0 0 62 71" aria-hidden="true">
              <path d="M5 5L56 35L35 39L47 61L37 66L25 44L11 61Z" fill="white" stroke="#161616" strokeWidth="4" />
            </svg>
          </h2>
          <p>Open a folder to explore the project.</p>
        </div>
        {projects.map((project) => (
          <a
            key={project.id}
            href={`?project=${project.id}`}
            className={`project-folder project-folder--${project.number}`}
          >
            <FolderIcon />
            <span className="project-folder__label">{project.folderLabel ?? project.title}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
