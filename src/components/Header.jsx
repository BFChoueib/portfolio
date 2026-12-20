import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { profile } from '../data/profile';

const SECTION_IDS = ['about', 'skills', 'projects', 'journey', 'contact'];

export default function Header({ locale, onLocaleChange, theme, onToggleTheme, tr }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const menuPanelRef = useRef(null);

  // Scroll state, reading progress and active navigation item.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;

      setScrolled(y > 10);
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

      let current = '';
      SECTION_IDS.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 180) {
          current = id;
        }
      });
      if (max > 0 && window.innerHeight + y >= doc.scrollHeight - 4) {
        current = 'contact';
      }
      setActive(current);
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Mobile menu: focus first link, close on Escape, close when resizing to desktop.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const focusFrame = window.requestAnimationFrame(() => {
      const firstLink = menuPanelRef.current?.querySelector('a');
      firstLink?.focus({ preventScroll: true });
    });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const desktopQuery = window.matchMedia('(min-width: 961px)');
    const handleBreakpoint = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener('change', handleBreakpoint);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener('change', handleBreakpoint);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`site-header${scrolled || menuOpen ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}
      >
        <div className="container header-inner">
          <a className="brand" href="#top" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">
              CB
            </span>
            <span className="brand-name">
              Choueib<span className="brand-dot" aria-hidden="true">.</span>
            </span>
            <span className="sr-only"> — {tr.a11y.backToTop}</span>
          </a>

          <nav className="primary-nav" aria-label={tr.a11y.mainNav}>
            <ul className="nav-list">
              {SECTION_IDS.map((id) => (
                <li key={id}>
                  <a
                    className={`nav-link${active === id ? ' is-active' : ''}`}
                    href={`#${id}`}
                    aria-current={active === id ? 'location' : undefined}
                  >
                    {tr.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <div className="lang-toggle" role="group" aria-label={tr.a11y.language}>
              {['en', 'fr'].map((code) => (
                <button
                  key={code}
                  type="button"
                  className="lang-btn"
                  lang={code}
                  aria-label={code === 'en' ? 'EN — English' : 'FR — Français'}
                  aria-pressed={locale === code}
                  onClick={() => onLocaleChange(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="icon-btn theme-btn"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? tr.a11y.themeToLight : tr.a11y.themeToDark}
              title={theme === 'dark' ? tr.a11y.themeToLight : tr.a11y.themeToDark}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              className="icon-btn menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? tr.a11y.closeMenu : tr.a11y.openMenu}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
            </button>
          </div>
        </div>
        <span
          className="scroll-progress"
          aria-hidden="true"
          style={{ transform: `scaleX(${progress})` }}
        />
      </header>

      {menuOpen && (
        <>
          <button
            type="button"
            className="mobile-backdrop"
            aria-hidden="true"
            tabIndex={-1}
            onClick={closeMenu}
          />
          <nav
            id="mobile-navigation"
            ref={menuPanelRef}
            className="mobile-menu"
            aria-label={tr.a11y.mobileNav}
          >
            <ul className="mobile-menu-list">
              {SECTION_IDS.map((id, index) => (
                <li key={id}>
                  <a
                    className={`mobile-link${active === id ? ' is-active' : ''}`}
                    href={`#${id}`}
                    aria-current={active === id ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    <span className="mobile-link-label">
                      <span className="mobile-link-index" aria-hidden="true">
                        0{index + 1}
                      </span>
                      {tr.nav[id]}
                    </span>
                    <Icon name="arrowUpRight" size={18} />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mobile-menu-footer">
              <a className="mobile-email" href={`mailto:${profile.email}`} onClick={closeMenu}>
                <Icon name="mail" size={16} />
                {profile.email}
              </a>
              <span className="mobile-availability">
                <span className="status-dot" aria-hidden="true" />
                PFE 2027
              </span>
            </div>
          </nav>
        </>
      )}
    </>
  );
}
