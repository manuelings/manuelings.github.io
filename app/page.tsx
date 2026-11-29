import Image from "next/image";
import { education, links, roles, skills } from "./profile";
import HeroTitles from "./HeroTitles";
import Motion from "./Motion";

const sections = ["Experience", "Education", "Skills"] as const;

function SignalMark() {
  return <svg aria-hidden="true" viewBox="0 0 32 32" width="29" height="29" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <path d="M5 23a17 17 0 0 0 16-16M7 26a22 22 0 0 0 18-18M5 17a12 12 0 0 0 10-11" />
    <circle cx="7" cy="8" r="2" fill="currentColor" stroke="none"/>
  </svg>;
}

export default function Portfolio() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <div id="top" />
    <header className="mast"><div className="shell mast-inner">
      <a href="#top" className="brand"><SignalMark /> Manuel Graterol</a>
      <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-6 lg:gap-x-9">
        {sections.map(name => <a key={name} href={"#" + name.toLowerCase()}>{name}</a>)}
        <a
          className="resume-download inline-flex min-h-9 items-center gap-2 whitespace-nowrap rounded-full bg-white px-3 text-sm font-semibold hover:bg-ice"
          href="/Manuel_Graterol_Cybersecurity_Resume.pdf"
          download
        >
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4" />
          </svg>
          Download resume
        </a>
      </nav>
    </div></header>
    <main id="main">
      <section className="hero" aria-labelledby="name">
        <div className="visual"><Image src="/satellite-dish.webp" alt="" fill priority sizes="(max-width: 700px) 100vw, 60vw" /></div>
        <div className="grid-texture" aria-hidden="true"/>
        <div className="shell hero-inner"><div className="intro">
          <h1 id="name">Manuel<br/>Graterol<span aria-hidden="true">.</span></h1>
          <HeroTitles />
          <p className="summary">I supported satellite networks at HughesNet and studied cybersecurity at Bellevue University, with hands-on coursework in vulnerability assessment and digital forensics.</p>
          <div className="actions flex flex-wrap items-center gap-7">
            <a className="button" href="#experience">View experience <span aria-hidden="true">↓</span></a>
            <a className="external" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div></div>
      </section>
      <div className="shell">
        <section className="block-section experience" id="experience" aria-labelledby="experience-title">
          <div className="section-grid" data-reveal>
            <h2 id="experience-title">Experience</h2>
            <div><div className="company"><h3>HughesNet</h3><span className="meta">Fort Lauderdale, FL</span></div>
              <ol className="timeline">{roles.map(role => <li key={role.title}>
                <p className="meta">{role.dates}</p><h4>{role.title}</h4>
                <ul>{role.details.map(line => <li key={line}>{line}</li>)}</ul>
              </li>)}</ol>
            </div>
          </div>
        </section>
        <section className="block-section" id="education" aria-labelledby="education-title">
          <div data-reveal><h2 id="education-title">Education</h2>
            <ul className="degrees">{education.map(item => <li key={item.school}>
              <span className="meta">{item.date}</span>
              <div><h3>{item.degree}</h3><p>{item.note}</p></div>
              <span className="school">{item.school}</span>
            </li>)}</ul>
          </div>
        </section>
        <section className="block-section" id="skills" aria-labelledby="skills-title">
          <h2 id="skills-title">Skills</h2>
          <div className="skill-grid">{skills.map(skill => <article key={skill.title} data-reveal>
            <p className="meta">{skill.context}</p><h3>{skill.title}</h3><p>{skill.detail}</p>
            <ul className="tags flex flex-wrap gap-2" aria-label="Tools and technologies">{skill.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
          </article>)}</div>
          <p className="project-link">Personal work <a href={links.musicPlayer} target="_blank" rel="noopener noreferrer">Expo music player · TypeScript <span aria-hidden="true">↗</span></a></p>
        </section>
      </div>
    </main>
    <footer><div className="shell footer-inner"><div><a className="brand" href="#top"><SignalMark/> Manuel Graterol</a><p>Telecommunications Engineer</p></div>
      <nav aria-label="Footer navigation" className="flex flex-wrap gap-6">
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a href="#top">Back to top ↑</a>
      </nav>
    </div></footer>
    <Motion/>
  </>;
}
