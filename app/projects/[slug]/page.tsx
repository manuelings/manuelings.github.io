import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "../../components/Icons";
import { catalogPath, pageMetadata, projectPath, site } from "../../site";
import { projects, type Project } from "../catalog";
import EvidenceFigure from "../EvidenceFigure";
import { ProjectTools } from "../ProjectCard";

type CaseStudyPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

function findProject(slug: string) {
  return projects.find(project => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  return pageMetadata(projectPath(slug), `${project.title} | ${site.name}`, project.summary);
}

function RiskChart({ breakdown }: { breakdown: NonNullable<Project["riskBreakdown"]> }) {
  const maxCount = Math.max(...breakdown.map(item => item.count));
  const total = breakdown.reduce((sum, item) => sum + item.count, 0);
  return (
    <figure className="risk-chart surface">
      <figcaption>Grouped findings by severity in the academic report</figcaption>
      <p className="meta">{total} findings · Common bar scale: 0–{maxCount}</p>
      <dl>
        {breakdown.map(({ severity, count }) => (
          <div className="risk-row" data-severity={severity.toLowerCase()} key={severity}>
            <dt>{severity}</dt>
            <dd>
              <span className="risk-track" aria-hidden="true"><span style={{ inlineSize: `${count / maxCount * 100}%` }} /></span>
              <span className="risk-count">{count}</span>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = findProject(slug);
  const position = projects.indexOf(project);
  const previous = position > 0 ? projects[position - 1] : null;
  const next = projects.at(position + 1);

  return (
    <article className="shell project-page case-study">
      <header className="project-page-header">
        <nav aria-label="Project navigation">
          <a className="text-link catalog-return" href={catalogPath}><Icon name="arrowLeft" size={16} /> Back to all projects</a>
        </nav>
        <div className="project-labels">
          <span className="status status-training">Academic work</span>
          <span className="project-category">{project.category}</span>
        </div>
        <h1>{project.title}</h1>
        <p className="meta">Bellevue University · {project.coursework}</p>
        <p>{project.summary}</p>
        <ProjectTools project={project} />
      </header>
      <div className="case-body">
        <section aria-labelledby="scope-title">
          <h2 id="scope-title">Scope and approach</h2>
          <p>{project.scope}</p>
        </section>
        <section aria-labelledby="evidence-title">
          <h2 id="evidence-title">{project.evidenceHeading}</h2>
          {project.riskBreakdown && <RiskChart breakdown={project.riskBreakdown} />}
          <dl className="case-evidence">
            {project.evidence.map(item => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="visual-evidence-title">
          <h2 id="visual-evidence-title">Technical evidence</h2>
          <EvidenceFigure visual={project.visual} />
        </section>
        <section className="case-limitations surface" aria-labelledby="limits-title">
          <h2 id="limits-title">Limitations</h2>
          {project.limitations.map(note => <p key={note}>{note}</p>)}
        </section>
        <section aria-labelledby="lessons-title">
          <h2 id="lessons-title">Lessons and next steps</h2>
          <p>{project.lessons}</p>
        </section>
        <nav className="case-navigation" aria-label="Browse case studies">
          <a className="button button-secondary catalog-return" href={catalogPath}><Icon name="arrowLeft" size={16} /> Back to all projects</a>
          <div className="case-neighbors">
            {previous && (
              <a className="case-neighbor surface" rel="prev" href={projectPath(previous.slug)}>
                <span className="meta"><Icon name="arrowLeft" size={16} /> Previous project</span>
                <span>{previous.title}</span>
              </a>
            )}
            {next && (
              <a className="case-neighbor case-neighbor-next surface" rel="next" href={projectPath(next.slug)}>
                <span className="meta">Next project <Icon name="arrowRight" size={16} /></span>
                <span>{next.title}</span>
              </a>
            )}
          </div>
        </nav>
      </div>
    </article>
  );
}
