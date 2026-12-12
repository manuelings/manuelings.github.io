import { Icon } from "../components/Icons";
import { catalogPath, pageMetadata } from "../site";
import { projects } from "./catalog";
import ProjectCard from "./ProjectCard";

export const metadata = pageMetadata(
  catalogPath,
  "Cybersecurity Projects | Manuel Graterol",
  "Browse eight Bellevue University cybersecurity case studies covering vulnerability assessment, digital forensics, incident response, and security design.",
);

const featuredProjectsHref = "/#projects";

export default function ProjectsPage() {
  return (
    <div className="shell project-page">
      <header className="project-page-header">
        {/* Native fragment navigation moves keyboard focus to the homepage section. */}
        <a className="text-link catalog-return featured-return" href={featuredProjectsHref}>
          <Icon name="arrowLeft" size={16} /> Back to featured projects
        </a>
        <h1>Cybersecurity projects</h1>
        <p>Eight case studies from my Bellevue University coursework, covering controlled labs, guided training, and security design. Each case explains what I observed, what I proposed, and what I could verify.</p>
      </header>
      <section aria-labelledby="catalog-title" className="project-catalog">
        <h2 id="catalog-title">All case studies</h2>
        <div className="project-grid">
          {projects.map(project => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>
    </div>
  );
}
