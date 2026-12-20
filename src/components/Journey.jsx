import Icon from './Icon';
import Reveal from './Reveal';
import { timeline } from '../data/timeline';
import { localize } from '../utils';

export default function Journey({ tr, locale }) {
  const t = tr.journey;

  return (
    <section id="journey" className="section journey-section" aria-labelledby="journey-title">
      <div className="container">
        <Reveal className="section-header">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 id="journey-title" className="section-title">
            {t.title}
          </h2>
          <p className="section-intro">{t.intro}</p>
        </Reveal>

        <ol className="timeline" aria-label={t.timelineAria}>
          {timeline.map((item, index) => {
            const title = localize(item.title, locale);
            const org = localize(item.org, locale);
            const description = localize(item.description, locale);

            return (
              <Reveal
                as="li"
                key={item.id}
                className={`timeline-item timeline-item--${item.type}`}
                delay={Math.min(index * 70, 240)}
              >
                <span className="timeline-marker" aria-hidden="true">
                  <Icon name={item.icon} size={20} />
                </span>
                <div className="timeline-card">
                  <div className="timeline-meta">
                    <span className="timeline-period">{localize(item.period, locale)}</span>
                    <span className="timeline-type">{t.types[item.type]}</span>
                  </div>
                  <h3>{title}</h3>
                  {org && <p className="timeline-org">{org}</p>}
                  {description && <p className="timeline-desc">{description}</p>}
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
