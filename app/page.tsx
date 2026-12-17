import Image from "next/image";
import HeroNetwork from "./components/HeroNetwork";
import { Icon } from "./components/Icons";
import ProfileLink from "./components/ProfileLink";
import ResumeLink from "./components/ResumeLink";
import Motion from "./Motion";
import { credentials, education, experience, links, skills } from "./profile";
import { projects } from "./projects/catalog";
import ProjectCard from "./projects/ProjectCard";
import { catalogPath, pageMetadata, site } from "./site";

export const metadata = pageMetadata("/", `${site.name} | ${site.specialty}`, site.description);

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.origin,
  jobTitle: experience[0].roles[0].title,
  sameAs: [links.linkedin, links.github],
};

function ToolTags({ tools }: { tools: readonly string[] }) {
  return <ul className="tags" aria-label="Tools and technologies" role="list">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>;
}

function SatellitePhoto({ className, fetchPriority }: { className?: string; fetchPriority?: "high" }) {
  return (
    <picture className={className}>
      <source
        srcSet="/satellite-dish-480.webp 480w, /satellite-dish-760.webp 760w, /satellite-dish-1080.webp 1080w, /satellite-dish.webp 1440w"
        sizes="(max-width: 430px) calc(100vw - 36px), (max-width: 760px) 92vw, (max-width: 1320px) 48vw, 620px"
      />
      <Image src="/satellite-dish.webp" alt="" fill loading="eager" fetchPriority={fetchPriority} />
    </picture>
  );
}

export default function Portfolio() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <section className="hero" aria-labelledby="name">
        <HeroNetwork />
        <div className="shell hero-inner">
          <div className="hero-copy">
            <h1 id="name">Manuel <span>Graterol</span></h1>
            <p className="specialty">Cybersecurity &amp; Telecommunications Engineering</p>
            <p className="hero-summary">I support Linux infrastructure and application security testing as an intern at Exologic LLC. I bring a telecommunications engineering background and nearly three years of IT and satellite network support at HughesNet.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View projects <Icon name="arrowDown" size={18} /></a>
              <div className="hero-profiles">
                <ProfileLink profile="linkedin" className="button button-secondary" />
                <ProfileLink profile="github" className="button button-secondary" />
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <SatellitePhoto fetchPriority="high" />
            <div className="satellite-foreground" aria-hidden="true">
              <SatellitePhoto className="satellite-silhouette" />
            </div>
          </div>
        </div>
      </section>

      <div className="shell">
        <section className="section section-split" id="about" aria-labelledby="about-title" tabIndex={-1}>
          <h2 id="about-title">About me</h2>
          <div className="bio" data-reveal>
            <p>I started in enterprise IT support and advanced to troubleshooting satellite networks with field installers. I now apply that experience to infrastructure maintenance, vulnerability remediation, and application testing.</p>
            <p>I completed the cybersecurity degree coursework at Bellevue University, including controlled labs in vulnerability assessment, incident response, and digital forensics. I’m interested in work that combines network security, security operations, and investigative troubleshooting.</p>
            <dl className="languages" aria-label="Language proficiency">
              <div><dt>Spanish</dt><dd>Native</dd></div>
              <div><dt>English</dt><dd>Full professional proficiency</dd></div>
            </dl>
          </div>
        </section>

        <section className="section" id="projects" aria-labelledby="featured-projects-title" tabIndex={-1}>
          <h2 id="featured-projects-title">Featured projects</h2>
          <div className="project-grid">
            {projects.filter(project => project.featured).map(project => <ProjectCard key={project.slug} project={project} />)}
          </div>
          <a className="button button-secondary project-catalog-link" href={catalogPath}>Explore all projects <Icon name="arrowRight" size={16} /></a>
        </section>

        <section className="section section-split" id="experience" aria-labelledby="experience-title" tabIndex={-1}>
          <h2 id="experience-title">Experience</h2>
          <div className="employers">
            {experience.map(employer => (
              <article className="employer surface" key={employer.company} data-reveal>
                <div className="employer-heading">
                  <h3>{employer.company}</h3>
                  <p className="meta">{employer.location}</p>
                </div>
                <ol className="timeline" role="list">
                  {employer.roles.map(role => (
                    <li className="timeline-role" key={role.title}>
                      <div className="role-title">
                        <h4>{role.title}</h4>
                        {role.status && <span className={`status status-${role.status.toLowerCase()}`}>{role.status}</span>}
                      </div>
                      <p className="meta role-date">{role.dates}</p>
                      <ul className="role-details">{role.details.map(line => <li key={line}>{line}</li>)}</ul>
                      <ToolTags tools={role.tools} />
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills" aria-labelledby="skills-title" tabIndex={-1}>
          <h2 id="skills-title">Technical skills</h2>
          <div className="skill-grid">
            {skills.map(skill => (
              <article className="skill-card surface" key={skill.title} data-reveal>
                <div className="skill-heading">
                  <span className="category-icon"><Icon name={skill.icon} /></span>
                  <h3>{skill.title}</h3>
                </div>
                <div className="skill-evidence">
                  {skill.evidence.map(evidence => (
                    <div key={evidence.context}>
                      <p className={`evidence-label evidence-${evidence.kind}`}>{evidence.context}</p>
                      <p className="evidence-detail">{evidence.detail}</p>
                      <ToolTags tools={evidence.tools} />
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="personal-work">
            <span>Personal work</span>
            <a className="text-link" href={links.musicPlayer} target="_blank" rel="noopener noreferrer">Expo music player · TypeScript <Icon name="arrowOut" size={16} /></a>
          </div>
        </section>

        <div className="section credentials-grid">
          <section id="education" aria-labelledby="education-title" tabIndex={-1}>
            <h2 id="education-title">Education</h2>
            <ul className="record-list surface" role="list" data-reveal>
              {education.map(item => (
                <li className="record" key={item.school}>
                  <span className="category-icon"><Icon name="education" /></span>
                  <div>
                    <h3>{item.degree}</h3>
                    <p className="record-issuer">{item.school}</p>
                    <p className="record-note">{item.note}</p>
                    <p className="meta">{item.date}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section id="certifications" aria-labelledby="certifications-title" tabIndex={-1}>
            <h2 id="certifications-title">Certifications &amp; training</h2>
            <ul className="record-list surface" role="list" data-reveal>
              {credentials.map(credential => (
                <li className="record" key={credential.title}>
                  <span className="category-icon"><Icon name={credential.kind === "expired" ? "certificate" : "education"} /></span>
                  <div>
                    <h3>{credential.title}</h3>
                    <p className="record-issuer">{credential.issuer}</p>
                    <p className="record-note"><span className={`status status-${credential.kind}`}>{credential.status}</span></p>
                    <p className="meta">{credential.date}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="section contact-section" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
          <div className="contact-panel surface" data-reveal>
            <div>
              <h2 id="contact-title">Let’s connect</h2>
              <p>Reach out about cybersecurity or network security roles. You can also explore my personal work on GitHub.</p>
            </div>
            <div className="contact-actions">
              <ProfileLink profile="linkedin" className="button button-primary" />
              <ProfileLink profile="github" className="button button-secondary" />
              <ResumeLink className="button button-secondary" />
            </div>
          </div>
        </section>
      </div>
      <Motion />
    </>
  );
}
