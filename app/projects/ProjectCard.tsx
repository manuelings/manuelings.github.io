import { Icon } from "../components/Icons";
import { projectPath } from "../site";
import type { Project } from "./catalog";

export function ProjectTools({ project }: { project: Project }) {
  return (
    <div className="project-tools">
      <p className="meta">{project.toolsLabel}</p>
      <ul className="tags" aria-label={project.toolsLabel} role="list">
        {project.tools.map(tool => <li key={tool}>{tool}</li>)}
      </ul>
    </div>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card surface">
      <div className="project-card-meta">
        <span className="category-icon"><Icon name={project.categoryIcon} size={18} /></span>
        <div className="project-labels">
          <span className="status status-training">Academic work</span>
          <span className="project-category">{project.category}</span>
        </div>
      </div>
      <h3>{project.title}</h3>
      <p className="project-summary">{project.summary}</p>
      <ProjectTools project={project} />
      <a className="text-link project-card-link" href={projectPath(project.slug)} aria-label={`Read case study: ${project.title}`}>
        Read case study <Icon name="arrowRight" size={16} />
      </a>
    </article>
  );
}
