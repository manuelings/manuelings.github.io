import { Icon } from "./components/Icons";
import { catalogPath } from "./site";

const homeHref = "/";

export default function NotFound() {
  return (
    <section className="shell project-page" aria-labelledby="not-found-title">
      <header className="project-page-header">
        <h1 id="not-found-title">Page not found</h1>
        <p>Browse the cybersecurity case studies or return to the portfolio homepage.</p>
        <div className="hero-actions">
          <a className="button button-primary" href={catalogPath}>Browse projects <Icon name="arrowRight" size={16} /></a>
          <a className="button button-secondary" href={homeHref}>Go home</a>
        </div>
      </header>
    </section>
  );
}
