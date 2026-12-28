import React, { useEffect, useState, useCallback } from 'react';
import './App.css';
import Resume from './Resume';
import Projects from './Projects';
import { FaEnvelope, FaLinkedin, FaGithub, FaPython, FaGitAlt, FaReact, FaAws } from 'react-icons/fa';
import { SiDjango, SiFastapi, SiMariadb, SiPostgresql, SiRedis, SiDocker, SiSqlalchemy, SiCelery, SiGithubactions, SiPytest, SiScikitlearn } from 'react-icons/si';

const LINKEDIN_URL = 'https://www.linkedin.com/in/segni-mekonnen'; // Updated to real LinkedIn
const GITHUB_URL = 'https://github.com/segnimekonnen7'; // Updated to real GitHub

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'techstack', label: 'Tech Stack' },
  { id: 'resume', label: 'Resume' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const TECH = [
  { icon: <FaPython />, label: 'Python' },
  { icon: <SiFastapi />, label: 'FastAPI' },
  { icon: <SiDjango />, label: 'Django' },
  { icon: <SiPostgresql />, label: 'PostgreSQL' },
  { icon: <SiMariadb />, label: 'MariaDB' },
  { icon: <SiSqlalchemy />, label: 'SQLAlchemy' },
  { icon: <SiRedis />, label: 'Redis' },
  { icon: <SiCelery />, label: 'Celery' },
  { icon: <SiDocker />, label: 'Docker' },
  { icon: <FaReact />, label: 'React' },
  { icon: <SiScikitlearn />, label: 'scikit-learn' },
  { icon: <SiGithubactions />, label: 'GitHub Actions' },
  { icon: <SiPytest />, label: 'pytest' },
  { icon: <FaAws />, label: 'AWS' },
  { icon: <FaGitAlt />, label: 'Git' },
];

const STATS = [
  { value: '6', label: 'AI evaluation tasks designed' },
  { value: '1', label: 'Django PR merged' },
  { value: '260', label: 'automated tests written' },
  { value: '4', label: 'AutoML frameworks compared' },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

/* Reveal-on-scroll, as progressive enhancement.
   Content is visible by default; the hidden state is only opted into once this
   runs (html.reveal-ready), so a failed observer or disabled JS can never leave
   the page blank. A timeout also force-reveals anything still hidden. */
function useScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const nodes = Array.from(document.querySelectorAll('[data-reveal]'));
    const revealAll = () => nodes.forEach((n) => n.classList.add('is-in'));

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      revealAll();
      return undefined;
    }

    root.classList.add('reveal-ready');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
    );
    nodes.forEach((n) => io.observe(n));

    // Safety net: never leave content hidden (e.g. background tab throttling).
    const failsafe = window.setTimeout(revealAll, 1500);
    return () => {
      window.clearTimeout(failsafe);
      io.disconnect();
    };
  }, []);
}

/* Highlights the nav item for whichever section is currently in view. */
function useActiveSection() {
  const [active, setActive] = useState('hero');
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5] }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
}

function App() {
  const active = useActiveSection();
  useScrollReveal();

  /* Feeds the cursor position to the hero glow. */
  const onHeroMove = useCallback((e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, []);

  return (
    <div className="App">
      <div className="bg-grid" aria-hidden="true" />

      <nav className="navbar" aria-label="Section navigation">
        <ul>
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <button
                type="button"
                className={`nav-link${active === id ? ' is-active' : ''}`}
                aria-current={active === id ? 'true' : undefined}
                onClick={() => scrollToSection(id)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <section id="hero" className="hero-section section" onMouseMove={onHeroMove}>
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-inner">
          <p className="hero-eyebrow" data-reveal>
            <span className="pulse-dot" aria-hidden="true" />
            Backend systems · AI evaluation · Mankato, MN
          </p>
          <h1 className="hero-title" data-reveal>
            AI Engineer &amp; <span className="accent-word">Backend Software Engineer</span>
          </h1>
          <p className="hero-tagline" data-reveal>
            Python · FastAPI · PostgreSQL · Docker | Building APIs, distributed databases, and AI evaluation tools
          </p>
          <div className="hero-actions" data-reveal>
            <button type="button" className="btn btn-primary" onClick={() => scrollToSection('projects')}>
              View projects
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => scrollToSection('contact')}>
              Get in touch
            </button>
          </div>
        </div>
      </section>

      <div className="stat-strip" data-reveal>
        {STATS.map((s) => (
          <div className="stat" key={s.label}>
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      <section id="about" className="section">
        <h2 data-reveal>About</h2>
        <p data-reveal>Computer Science student with a Mathematics minor at Minnesota State University, Mankato, graduating in May 2027. Most recently I was a part-time contract AI Engineer at Handshake AI, where I built a Python sandbox that runs and grades the work of AI coding agents. Before that I led a team of 4 in machine learning research at Minnesota State and contributed to Django. I build backend systems with Python, FastAPI, and PostgreSQL.</p>
        <div className="learning-now" data-reveal>
          <span className="learning-now-label">Currently</span>
          Focused on backend systems, distributed databases, and AI evaluation.
        </div>
      </section>

      <section id="techstack" className="section tech-stack-section">
        <h2 data-reveal>Tech Stack</h2>
        <div className="marquee" data-reveal>
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div className="marquee-group" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
                {TECH.map((t) => (
                  <div className="tech-icon-label" key={`${copy}-${t.label}`}>
                    <span className="tech-glyph">{t.icon}</span>
                    <span>{t.label}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="resume" className="section">
        <Resume />
      </section>

      <section id="projects" className="section">
        <Projects githubUrl={GITHUB_URL} />
      </section>

      <section id="contact" className="section">
        <div className="contact-panel" data-reveal>
          <h2>Contact</h2>
          <p className="contact-lead">Open to backend and AI engineering internships. The fastest way to reach me is email.</p>
          <div className="contact-icons">
            <a href="mailto:segnimekonnen7@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Email Segni Mekonnen" className="contact-icon email"><FaEnvelope /></a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="Segni Mekonnen on LinkedIn" className="contact-icon linkedin"><FaLinkedin /></a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="Segni Mekonnen on GitHub" className="contact-icon github"><FaGithub /></a>
          </div>
          <p>(571) 502-1555 · segnimekonnen7@gmail.com</p>
        </div>
      </section>
    </div>
  );
}

export default App;
