import React from 'react';
import { FaGithub, FaPython, FaShieldAlt, FaBell, FaExternalLinkAlt, FaLock } from 'react-icons/fa';
import { SiDocker, SiFastapi, SiPostgresql, SiRedis } from 'react-icons/si';

const techBadges = {
  Python: <FaPython title="Python" />,
  Docker: <SiDocker title="Docker" />,
  FastAPI: <SiFastapi title="FastAPI" />,
  PostgreSQL: <SiPostgresql title="PostgreSQL" />,
  Redis: <SiRedis title="Redis" />,
};

const projects = [
  {
    title: 'Class Seat Alerts — MNSU Course Notifier',
    description: 'Always-on course-seat monitoring service that watches sections on the university\'s public course schedule and sends real-time Telegram and email alerts the moment a full section opens.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Celery', 'Redis', 'Docker'],
    github: 'class-seat-alerts',
    demo: null,
    icon: <FaBell />,
    metrics: ['Aug. 2026', '143 tests', 'Exactly-once-style alerts'],
    features: [
      'Celery and Redis workers poll 24/7 with rate limiting and exponential backoff',
      'Exactly-once-style alert semantics: idempotent notifications fire once per closed-to-open transition, enforced by PostgreSQL idempotency constraints',
      'Redis sliding-window rate limiting to stay polite to the upstream schedule',
      'FastAPI interface to add, list, and remove watched sections, with watches and status history persisted in PostgreSQL',
      '143 automated tests covering concurrency and failure handling, run in GitHub Actions CI',
      'Full stack deployed with Docker for continuous operation'
    ]
  },
  {
    title: 'Secure Transaction Monitoring System',
    description: 'FastAPI service that ingests banking transactions, scores each against 6 configurable rules to produce a risk score, and raises analyst alerts above a threshold.',
    tech: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'JWT', 'Docker'],
    github: 'secure-transaction-monitoring',
    demo: null,
    icon: <FaShieldAlt />,
    metrics: ['July 2026', '117 tests', 'Under 1 ms drift'],
    features: [
      'Idempotent submissions guaranteed by a client transaction ID and a unique database constraint, so retried requests never double-process',
      'Bounded scoring cost as account history grows: the rule engine reads at most 200 rows per account off a composite (account_id, occurred_at) index',
      'Load benchmark held per-transaction latency flat, under 1 ms of drift, from an empty account out to 3,000 prior transactions',
      'Schema modeled in PostgreSQL with SQLAlchemy and versioned through Alembic migrations',
      'JWT authentication, role-based access control (Admin/Analyst/Viewer), and append-only audit logging',
      '117 unit and integration tests behind a GitHub Actions CI pipeline running Ruff, mypy, Pytest, and Alembic migration checks on every commit'
    ]
  },
];

/* Tracks the cursor so the card border can light up under it. */
const onCardMove = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

const ProjectCard = ({ title, description, tech, github, demo, githubUrl, icon, metrics, features }) => (
  <div className="project-card" data-reveal onMouseMove={onCardMove}>
    <div className="project-card-header">
      <div className="project-icon">{icon}</div>
      <div className="project-card-title">{title}</div>
      <div className="project-metrics">
        {metrics.map((metric, index) => (
          <span className="metric-badge" key={index}>{metric}</span>
        ))}
      </div>
    </div>
    <div className="project-card-desc">{description}</div>
    <div className="project-features">
      {features.map((feature, index) => (
        <div className="feature-item" key={index}>{feature}</div>
      ))}
    </div>
    <div className="project-card-tech">
      {tech.map((t) => (
        <span className="tech-badge" key={t}>
          {techBadges[t] || <span className="tech-label">{t}</span>}
          <span className="tech-label">{t}</span>
        </span>
      ))}
    </div>
    <div className="project-links">
      {github ? (
        <a href={`${githubUrl}/${github}`} target="_blank" rel="noopener noreferrer" className="github-link">
          <FaGithub /> View Code
        </a>
      ) : (
        <span className="github-link disabled"><FaLock /> Code Private</span>
      )}
      {demo && (
        <a href={demo} target="_blank" rel="noopener noreferrer" className="demo-link">
          <FaExternalLinkAlt /> Live Demo
        </a>
      )}
    </div>
  </div>
);

const Projects = ({ githubUrl }) => (
  <div className="projects-grid">
    <h2 data-reveal>Projects</h2>
    <div className="projects-flex">
      {projects.map((p) => (
        <ProjectCard key={p.title} {...p} githubUrl={githubUrl} />
      ))}
    </div>
  </div>
);

export default Projects;
