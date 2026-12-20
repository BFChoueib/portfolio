import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon';
import ProjectMedia from './ProjectMedia';
import { isRealLink, localize } from '../utils';

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProjectModal({ project, locale, tr, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(dialog.querySelectorAll(FOCUSABLE)).filter(
        (element) => element.getClientRects().length > 0,
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const focusInside = dialog.contains(document.activeElement);

      if (event.shiftKey) {
        if (!focusInside || document.activeElement === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (!focusInside || document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement && document.contains(previouslyFocused)) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  const t = tr.projects;
  const m = t.modal;
  const title = localize(project.title, locale);
  const summary = localize(project.summary, locale);
  const description = localize(project.description, locale);
  const status = localize(project.status, locale);
  const hasGithub = isRealLink(project.links?.github);
  const hasDemo = isRealLink(project.links?.demo);

  return createPortal(
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="project-modal"
        data-project-id={project.id}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-summary"
        tabIndex={-1}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label={tr.a11y.closeProject}
          title={tr.a11y.closeProject}
        >
          <Icon name="close" size={20} />
        </button>

        <div className="modal-scroll">
          <div className="modal-media">
            <ProjectMedia project={project} locale={locale} tr={tr} priority />
          </div>

          <div className="modal-body">
            <div className="modal-meta">
              <span className="project-cats">
                {project.categories.map((category) => t.filters[category]).join(' · ')}
              </span>
              {status && (
                <span className="status-chip">
                  <span className="status-dot" aria-hidden="true" />
                  {status}
                </span>
              )}
            </div>

            <h2 id="project-modal-title" className="modal-title">
              {title}
            </h2>
            <p id="project-modal-summary" className="modal-summary">
              {summary}
            </p>

            <div className="modal-grid">
              <section aria-labelledby="modal-overview-title">
                <h3 id="modal-overview-title" className="modal-section-title">
                  {m.overview}
                </h3>
                <p className="modal-text">{description}</p>
              </section>

              <section aria-labelledby="modal-highlights-title">
                <h3 id="modal-highlights-title" className="modal-section-title">
                  {m.highlights}
                </h3>
                <ul className="highlight-list" role="list">
                  {project.highlights.map((highlight) => {
                    const text = localize(highlight, locale);
                    return (
                      <li key={text}>
                        <Icon name="check" size={16} className="highlight-icon" />
                        <span>{text}</span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            </div>

            <div className="modal-stack">
              <h3 className="modal-section-title">{m.stack}</h3>
              <ul className="tech-list" role="list">
                {project.tech.map((item) => (
                  <li className="tech-badge" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-footer">
              <h3 className="modal-section-title modal-footer-title">{m.links}</h3>
              {hasGithub || hasDemo ? (
                <div className="modal-actions">
                  {hasGithub && (
                    <a
                      className="btn btn-sm btn-outline"
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.repoAria(title)}
                    >
                      <Icon name="github" size={15} />
                      {t.github}
                    </a>
                  )}
                  {hasDemo && (
                    <a
                      className="btn btn-sm btn-primary"
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.demoAria(title)}
                    >
                      <Icon name="arrowUpRight" size={15} />
                      {t.demo}
                    </a>
                  )}
                </div>
              ) : (
                <p className="modal-links-note">
                  <Icon name="globe" size={15} />
                  {m.linksSoon}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
