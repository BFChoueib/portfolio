import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import { profile } from '../data/profile';

function legacyCopy(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.top = '0';
  area.style.left = '-9999px';
  document.body.appendChild(area);
  area.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    area.remove();
  }
}

export default function Contact({ tr }) {
  const t = tr.contact;
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleCopy = async () => {
    let success = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) success = legacyCopy(profile.email);
    if (!success) return;

    setCopied(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact-panel">
          <span className="contact-grid" aria-hidden="true" />
          <span className="contact-glow" aria-hidden="true" />

          <div className="contact-inner">
            <div className="contact-main">
              <p className="eyebrow">{t.eyebrow}</p>
              <h2 id="contact-title" className="contact-title">
                {t.title}
              </h2>
              <p className="contact-intro">{t.intro}</p>

              <a className="contact-email" href={`mailto:${profile.email}`}>
                {profile.email}
                <Icon name="arrowUpRight" size={19} />
              </a>

              <div className="contact-actions">
                <a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
                  <Icon name="mail" size={18} />
                  {t.sendEmail}
                </a>
                <button
                  type="button"
                  className="btn btn-outline btn-lg"
                  onClick={handleCopy}
                  aria-label={copied ? t.copied : t.copyAria}
                >
                  <Icon name={copied ? 'check' : 'copy'} size={18} />
                  {copied ? t.copied : t.copyEmail}
                </button>
              </div>

              <p className="sr-only" role="status" aria-live="polite">
                {copied ? t.copied : ''}
              </p>
            </div>

            <aside className="contact-side" aria-label={t.sideLabel}>
              <p className="contact-side-label">{t.sideLabel}</p>
              <p className="contact-side-text">{t.sideText}</p>

              <div className="social-stack">
                <a
                  className="social-row"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.linkedinAria}
                >
                  <span className="social-icon" aria-hidden="true">
                    <Icon name="linkedin" size={16} />
                  </span>
                  <span className="social-copy">
                    <strong>LinkedIn</strong>
                    <span>choueib-ben-fraj</span>
                  </span>
                  <Icon name="arrowUpRight" size={17} className="social-arrow" />
                </a>

                <a
                  className="social-row"
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.githubAria}
                >
                  <span className="social-icon" aria-hidden="true">
                    <Icon name="github" size={16} />
                  </span>
                  <span className="social-copy">
                    <strong>GitHub</strong>
                    <span>BFChoueib</span>
                  </span>
                  <Icon name="arrowUpRight" size={17} className="social-arrow" />
                </a>
              </div>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
