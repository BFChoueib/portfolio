import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import { projects } from './data/projects';
import { translations } from './data/translations';

const THEME_KEY = 'portfolio-theme';
const LOCALE_KEY = 'portfolio-locale';

function readStored(key, allowed, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return allowed.includes(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [theme, setTheme] = useState(() => readStored(THEME_KEY, ['dark', 'light'], 'dark'));
  const [locale, setLocale] = useState(() => readStored(LOCALE_KEY, ['en', 'fr'], 'en'));
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const tr = translations[locale] ?? translations.en;

  // Theme: keep <html data-theme> and browser UI colour in sync.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#060a13' : '#f5f7fb',
    );
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage can be unavailable in private mode — the toggle still works */
    }
  }, [theme]);

  // Language: document language, title, meta description and Open Graph locale.
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = tr.meta.title;

    document.querySelector('meta[name="description"]')?.setAttribute('content', tr.meta.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', tr.meta.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', tr.meta.description);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', locale === 'fr' ? 'fr_FR' : 'en_US');
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', tr.meta.title);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', tr.meta.description);

    try {
      window.localStorage.setItem(LOCALE_KEY, locale);
    } catch {
      /* ignore */
    }
  }, [locale, tr]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  const openProject = useCallback((id) => setSelectedProjectId(id), []);
  const closeProject = useCallback(() => setSelectedProjectId(null), []);

  const selectedProject = projects.find((project) => project.id === selectedProjectId) ?? null;

  return (
    <>
      <a className="skip-link" href="#main-content">
        {tr.a11y.skipToContent}
      </a>

      <Header
        locale={locale}
        onLocaleChange={setLocale}
        theme={theme}
        onToggleTheme={toggleTheme}
        tr={tr}
      />

      <main id="main-content" tabIndex={-1}>
        <Hero tr={tr} locale={locale} />
        <About tr={tr} locale={locale} />
        <Skills tr={tr} />
        <Projects tr={tr} locale={locale} onOpenProject={openProject} />
        <Journey tr={tr} locale={locale} />
        <Contact tr={tr} />
      </main>

      <Footer tr={tr} />

      <ProjectModal
        project={selectedProject}
        locale={locale}
        tr={tr}
        onClose={closeProject}
      />
    </>
  );
}
