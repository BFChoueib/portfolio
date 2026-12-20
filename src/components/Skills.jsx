import Icon from './Icon';
import Reveal from './Reveal';
import { skillGroups } from '../data/profile';

export default function Skills({ tr }) {
  const t = tr.skills;

  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-title">
      <div className="container">
        <Reveal className="section-header">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 id="skills-title" className="section-title">
            {t.title}
          </h2>
          <p className="section-intro">{t.intro}</p>
        </Reveal>

        <ul className="skills-grid" role="list">
          {skillGroups.map((group, index) => {
            const copy = t.groups[group.id];
            return (
              <Reveal
                as="li"
                className="skill-item"
                key={group.id}
                delay={Math.min(index * 60, 300)}
              >
                <article className="skill-card">
                  <div className="skill-head">
                    <span className="skill-icon" aria-hidden="true">
                      <Icon name={group.icon} size={21} />
                    </span>
                    <span className="skill-index" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3>{copy.name}</h3>
                  <p className="skill-desc">{copy.description}</p>
                  <ul className="chip-list skill-chips" role="list">
                    {group.skills.map((skill) => (
                      <li className="chip" key={skill}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
