import { Icon } from "./Icons";
import ProfileLink from "./ProfileLink";
import SiteNavigation from "./SiteNavigation";

const homeAnchor = "/#top";

function Brand() {
  return <a className="brand" href={homeAnchor}><Icon name="signal" size={24} /> Manuel Graterol</a>;
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <SiteNavigation />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <Brand />
          <p>Cybersecurity &amp; Telecommunications Engineering</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <ProfileLink profile="linkedin" className="text-link" />
          <ProfileLink profile="github" className="text-link" />
          <a className="text-link back-to-top" href={homeAnchor}><Icon name="arrowUp" size={17} /> Back to top</a>
        </nav>
      </div>
    </footer>
  );
}
