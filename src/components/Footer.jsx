import Icon from './Icon';
import { profile } from '../data/profile';

const NAV_IDS = ['about', 'skills', 'projects', 'journey', 'contact'];

export default function Footer({ tr }) {
  const t = tr.footer;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#top">
              <span className="brand-mark" aria-hidden="true">
                CB
              </span>
              <span className="brand-name">
                Choueib<span className="brand-dot" aria-hidden="true">.</span>
              </span>
              <span className="sr-only"> — {tr.a11y.backToTop}</span>
            </a>
            <p className="footer-tagline">{t.tagline}</p>

            <ul className="footer-socials" role="list">
              <li>
                <a
                  className="icon-btn"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.linkedinAria}
                  title="LinkedIn"
                >
                  <Icon name="linkedin" size={17} />
                </a>
              </li>
              <li>
                <a
                  className="icon-btn"
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.githubAria}
                  title="GitHub"
                >
                  <Icon name="github" size={18} />
                </a>
              </li>
              <li>
                <a
                  className="icon-btn"
                  href={`mailto:${profile.email}`}
                  aria-label={t.emailAria}
                  title={profile.email}
                >
                  <Icon name="mail" size={18} />
                </a>
              </li>
            </ul>
          </div>

          <nav className="footer-col" aria-label={tr.a11y.footerNav}>
            <h2 className="footer-title">{t.explore}</h2>
            <ul className="footer-links" role="list">
              {NAV_IDS.map((id) => (
                <li key={id}>
                  <a href={`#${id}`}>{tr.nav[id]}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h2 className="footer-title">{t.currently}</h2>
            <p className="footer-now-row">
              <Icon name="target" size={16} />
              <span>{t.currentlyText}</span>
            </p>
            <p className="footer-now-row">
              <Icon name="mapPin" size={16} />
              <span>{t.basedIn}</span>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} Choueib Ben Fraj. {t.rights}
          </p>
          <p className="footer-built">{t.built}</p>
          <a className="back-to-top" href="#top">
            <Icon name="arrowUp" size={15} />
            {tr.a11y.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
