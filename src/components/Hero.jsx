import Icon from './Icon';
import { profile } from '../data/profile';
import { assetUrl } from '../utils';

export default function Hero({ tr, locale }) {
  const t = tr.hero;
  const cvUrl = assetUrl(profile.cvFile);

  const codeProps = [
    ['name', profile.name],
    ['role', t.role],
    ['degree', t.codeDegree],
    ['school', t.codeSchool],
    ['location', t.codeLocation],
    ['seeking', t.codeSeeking],
  ];

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-glow hero-glow--one" />
        <span className="hero-glow hero-glow--two" />
        <span className="hero-grid-lines" />
        <span className="hero-ring hero-ring--one" />
        <span className="hero-ring hero-ring--two" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="status-pill hero-anim" style={{ '--d': '60ms' }}>
            <span className="status-dot" aria-hidden="true" />
            {t.availability}
          </p>

          <h1 id="hero-title" className="hero-title hero-anim" style={{ '--d': '140ms' }}>
            <span className="hero-first">Choueib</span>
            <span className="hero-last">Ben Fraj</span>
          </h1>

          <p className="hero-role hero-anim" style={{ '--d': '220ms' }}>
            {t.role}
          </p>

          <p className="hero-pitch hero-anim" style={{ '--d': '300ms' }}>
            {t.pitch}
          </p>

          <div className="hero-actions hero-anim" style={{ '--d': '380ms' }}>
            <a className="btn btn-primary btn-lg" href="#projects">
              {t.viewProjects}
              <Icon name="arrowDown" size={17} />
            </a>
            <a
              className="btn btn-outline btn-lg"
              href={cvUrl}
              download={profile.cvFile}
              type="application/pdf"
            >
              <Icon name="download" size={17} />
              {t.downloadCv}
            </a>
            <a className="btn btn-quiet btn-lg" href="#contact">
              <Icon name="mail" size={17} />
              {t.contact}
            </a>
          </div>

          <dl className="hero-meta hero-anim" style={{ '--d': '460ms' }}>
            <div className="hero-meta-item">
              <dt>{t.basedIn}</dt>
              <dd>
                <Icon name="mapPin" size={15} />
                {t.location}
              </dd>
            </div>
            <div className="hero-meta-item">
              <dt>{t.lookingFor}</dt>
              <dd>
                <Icon name="target" size={15} />
                {t.seeking}
              </dd>
            </div>
          </dl>
        </div>

        <div className="hero-visual hero-anim" style={{ '--d': '260ms' }} lang={locale}>
          <div className="code-card">
            <div className="code-head">
              <div className="code-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="code-file">
                <Icon name="code" size={14} />
                <span>{t.codeFile}</span>
              </div>
            </div>

            <pre className="code-body">
              <code>
                <span className="code-line tok-comment">{t.codeComment}</span>
                <span className="code-line">
                  <span className="tok-kw">const</span>{' '}
                  <span className="tok-var">profile</span>{' '}
                  <span className="tok-punc">= {'{'}</span>
                </span>
                {codeProps.map(([key, value], index) => (
                  <span className="code-line code-prop" key={key}>
                    <span className="tok-key">{key}</span>
                    <span className="tok-punc">: </span>
                    <span className="tok-str">&quot;{value}&quot;</span>
                    <span className="tok-punc">{index < codeProps.length - 1 ? ',' : ''}</span>
                  </span>
                ))}
                <span className="code-line">
                  <span className="tok-punc">{'};'}</span>
                </span>
              </code>
            </pre>

            <div className="code-foot">
              <span className="code-foot-label">{t.stackLabel}</span>
              <ul className="code-stack" aria-label={t.stackLabel}>
                {profile.coreStack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
