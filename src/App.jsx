import React, { useEffect, useState } from "react";
import { languages, messages } from "./i18n";
import { usePreferences } from "./preferences";
import { projects, projectUrl } from "./projects";

const featured = projects.slice(0, 4);
const compact = projects.slice(4);
const image = (name, small, large, width, height) => ({
  src: `/projects/${name}-${large}.webp`,
  srcSet: `/projects/${name}-${small}.webp ${small}w, /projects/${name}-${large}.webp ${large}w`,
  sizes: "(min-width: 48rem) 50vw, calc(100vw - 40px)",
  width,
  height,
});
const images = {
  cantinho: image("lotcraft", 640, 1024, 1024, 576),
  basilica: image("basilica", 560, 1080, 1080, 810),
  flybrain: image("flybrain", 560, 1080, 1080, 680),
};

function useCurrentSection() {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) visible.add(target.id);
          else visible.delete(target.id);
        }
        setCurrent(["contact", "projects"].find((id) => visible.has(id)) || "");
      },
      { rootMargin: "-20% 0px -55%" },
    );
    for (const id of ["projects", "contact"])
      observer.observe(document.getElementById(id));
    return () => observer.disconnect();
  }, []);
  return current;
}

function Header({ language, changeLanguage, t, portfolio }) {
  const current = useCurrentSection();
  const location = (id) => (current === id ? "location" : undefined);
  const select = (event, locale) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    if (locale !== language) changeLanguage(locale);
  };
  return (
    <header className="header">
      <div className="header-inner">
        <a className="name" href="#main">
          Raphael Rocha
        </a>
        <nav className="sections" aria-label={t.navigation}>
          <a href="#projects" aria-current={location("projects")}>
            {t.projects}
          </a>
          <a href={portfolio}>{t.portfolio}</a>
          <a href="#contact" aria-current={location("contact")}>
            {t.contact}
          </a>
        </nav>
        <nav className="languages" aria-label={t.language}>
          {Object.entries(languages).map(([locale, label]) => (
            <a
              key={locale}
              href={`https://raphaelrocha.com/home/${locale}/`}
              hrefLang={locale}
              lang={locale}
              aria-label={`${locale.toUpperCase()}, ${label}`}
              aria-current={language === locale ? "page" : undefined}
              onClick={(event) => select(event, locale)}
            >
              {locale.toUpperCase()}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Media({ id, language, alt }) {
  if (id !== "vira")
    return (
      <span className={`media media--${id}`}>
        <img {...images[id]} alt={alt} loading="lazy" decoding="async" />
      </span>
    );
  // Vira Reader has Portuguese and English screens; Spanish uses the English ones.
  const locale = language === "pt" ? "pt" : "en";
  return (
    <span className="media media--vira">
      <img
        src={`/projects/vira-${locale}-shelf.webp`}
        width="640"
        height="1138"
        alt={alt}
        loading="lazy"
        decoding="async"
      />
      <img
        src={`/projects/vira-${locale}-page.webp`}
        width="480"
        height="1035"
        alt=""
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}

export default function App({ initialLanguage = "en" }) {
  const { language, theme, changeLanguage, changeTheme } =
    usePreferences(initialLanguage);
  const t = messages[language];
  const portfolio = `https://portfolio.raphaelrocha.com/${language}/`;
  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header
        language={language}
        changeLanguage={changeLanguage}
        t={t}
        portfolio={portfolio}
      />
      <main id="main" tabIndex={-1}>
        <section className="intro" aria-labelledby="intro-title">
          <h1 id="intro-title">Raphael Rocha</h1>
          <div className="intro-copy">
            <p className="role">{t.role}</p>
            <p className="summary">{t.summary}</p>
            <a className="text-link" href={portfolio}>
              {t.work}
            </a>
          </div>
        </section>
        <section className="current-work" aria-labelledby="current-work-title">
          <div>
            <p className="label">{t.currentWork}</p>
            <h2 id="current-work-title">
              <a href="https://modpro.ai/">ModPro AI</a>
            </h2>
          </div>
          <div className="current-work-copy">
            <p>{t.currentDescription}</p>
            <p>{t.currentContribution}</p>
            <nav className="current-work-links" aria-label={t.currentLinks}>
              <a href="https://app.modpro.ai/">{t.openWeb}</a>
              <a href="https://apps.apple.com/us/app/modpro-ai/id6755011876">
                App Store
              </a>
              <a href="https://play.google.com/store/apps/details?id=ai.modpro.app">
                Google Play
              </a>
            </nav>
          </div>
        </section>
        <section
          id="projects"
          className="projects"
          aria-labelledby="projects-title"
        >
          <h2 id="projects-title">{t.projects}</h2>
          <div className="featured">
            {featured.map((p) => (
              <a
                className="project project--featured"
                href={projectUrl(p, language)}
                key={p.id}
              >
                <Media id={p.id} language={language} alt={t.alts[p.id]} />
                <h3>{p.name}</h3>
                <span className="type">{t[p.type]}</span>
                <p>{t.descriptions[p.id]}</p>
              </a>
            ))}
          </div>
          <h3 className="more-title">{t.more}</h3>
          <div className="more">
            {compact.map((p) => (
              <a
                className="project project--row"
                href={projectUrl(p, language)}
                key={p.id}
              >
                <h4>{p.name}</h4>
                <p>{t.descriptions[p.id]}</p>
                <span className="type">{t[p.type]}</span>
              </a>
            ))}
          </div>
        </section>
        <section className="portfolio" aria-labelledby="portfolio-title">
          <h2 id="portfolio-title">{t.behind}</h2>
          <div>
            <p>{t.experience}</p>
            <a className="text-link" href={portfolio}>
              {t.visit}
            </a>
          </div>
        </section>
      </main>
      <footer id="contact">
        <h2>{t.contact}</h2>
        <nav className="contact-links" aria-label={t.contacts}>
          <a href="mailto:raphaelrochabcc@gmail.com">{t.email}</a>
          <a href="https://www.linkedin.com/in/raphael-rocha-903014103/">
            LinkedIn
          </a>
          <a href="https://github.com/RaphaelSR">GitHub</a>
        </nav>
        <label className="theme">
          {t.theme}
          <select value={theme} onChange={(e) => changeTheme(e.target.value)}>
            <option value="system">{t.system}</option>
            <option value="light">{t.light}</option>
            <option value="dark">{t.dark}</option>
          </select>
        </label>
        <a className="back-top" href="#main">
          {t.backTop}
        </a>
      </footer>
    </>
  );
}
