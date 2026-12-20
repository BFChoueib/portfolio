import { useMemo, useState } from 'react';
import Icon from './Icon';
import ProjectMedia from './ProjectMedia';
import Reveal from './Reveal';
import { projectFilters, projects } from '../data/projects';
import { isRealLink, localize } from '../utils';

export default function Projects({ tr, locale, onOpenProject }) {
  const t = tr.projects;
  const [activeFilter, setActiveFilter] = useState('all');

  const counts = useMemo(() => {
    const result = { all: projects.length };
    projectFilters.forEach((filter) => {
      if (filter === 'all') return;
      result[filter] = projects.filter((project) => project.categories.includes(filter)).length;
    });
    return result;
  }, []);

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'all'
        ? projects
        : projects.filter((project) => project.categories.includes(activeFilter)),
    [activeFilter],
  );

  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-title">
      <div className="container">
        <Reveal className="section-header">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 id="projects-title" className="section-title">
            {t.title}
          </h2>
          <p className="section-intro">{t.intro}</p>
        </Reveal>

        <Reveal className="projects-toolbar" delay={80}>
          <div className="filter-list" role="group" aria-label={tr.a11y.filterGroup}>
            {projectFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                className="filter-btn"
                data-filter={filter}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                <span>{t.filters[filter]}</span>
                <span className="filter-count">{counts[filter]}</span>
              </button>
            ))}
          </div>
          <p className="projects-count" role="status" aria-live="polite">
            {t.results(visibleProjects.length)}
          </p>
        </Reveal>

        {visibleProjects.length > 0 ? (
          <ul className="projects-grid" role="list">
            {visibleProjects.map((project, index) => {
              const title = localize(project.title, locale);
              const summary = localize(project.summary, locale);
              const status = localize(project.status, locale);
              const hasGithub = isRealLink(project.links?.github);
              const hasDemo = isRealLink(project.links?.demo);

              return (
                <Reveal
                  as="li"
                  className="project-item"
                  key={project.id}
                  delay={Math.min(index * 55, 220)}
                >
                  <article className="project-card" data-project-id={project.id}>
                    <div className="project-media">
                      <ProjectMedia project={project} locale={locale} tr={tr} />
                    </div>

                    <div className="project-body">
                      <div className="project-meta">
                        <span className="project-cats">
                          {project.categories
                            .map((category) => t.filters[category])
                            .join(' · ')}
                        </span>
                        {status && (
                          <span className="status-chip">
                            <span className="status-dot" aria-hidden="true" />
                            {status}
                          </span>
                        )}
                      </div>

                      <h3 className="project-title">{title}</h3>
                      <p className="project-summary">{summary}</p>

                      <ul className="tech-list" aria-label={t.modal.stack}>
                        {project.tech.map((item) => (
                          <li className="tech-badge" key={item}>
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="project-actions">
                        <button
                          type="button"
                          className="btn btn-sm btn-soft btn-details"
                          onClick={() => onOpenProject(project.id)}
                          aria-label={t.detailsAria(title)}
                        >
                          {t.details}
                          <Icon name="arrowRight" size={15} />
                        </button>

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
                            className="btn btn-sm btn-outline"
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
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </ul>
        ) : (
          <p className="projects-empty">{t.empty}</p>
        )}
      </div>
    </section>
  );
}
