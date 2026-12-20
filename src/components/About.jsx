import Icon from './Icon';
import Reveal from './Reveal';
import { profile } from '../data/profile';
import { localize } from '../utils';

export default function About({ tr, locale }) {
  const t = tr.about;

  return (
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <Reveal className="about-copy">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="about-title" className="section-title">
              {t.title}
            </h2>
            <div className="about-paragraphs">
              {t.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal as="aside" className="facts-card" delay={120} aria-label={t.factsAria}>
            <p className="facts-status">
              <span className="status-dot" aria-hidden="true" />
              {t.status}
            </p>

            <div className="facts-grid">
              <div className="fact-block fact-block--full">
                <h3 className="fact-label">
                  <Icon name="mapPin" size={14} />
                  {t.basedIn}
                </h3>
                <p className="fact-text">{localize(profile.location, locale)}</p>
              </div>

              <div className="fact-block">
                <h3 className="fact-label">
                  <Icon name="globe" size={14} />
                  {t.languages}
                </h3>
                <ul className="lang-list">
                  {t.languageList.map((language) => (
                    <li className="lang-row" key={language.name}>
                      <span className="lang-name">{language.name}</span>
                      <span className="lang-level">{language.level}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="fact-block">
                <h3 className="fact-label">
                  <Icon name="layers" size={14} />
                  {t.softSkills}
                </h3>
                <ul className="chip-list">
                  {t.softSkillsList.map((skill) => (
                    <li className="chip" key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="fact-block fact-block--full">
                <h3 className="fact-label">
                  <Icon name="heart" size={14} />
                  {t.interests}
                </h3>
                <ul className="chip-list">
                  {t.interestsList.map((interest) => (
                    <li className="chip" key={interest}>
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
