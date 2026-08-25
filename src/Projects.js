import React from 'react';
import { FaGithub, FaPython, FaShieldAlt, FaBell, FaBriefcase, FaExternalLinkAlt, FaLock } from 'react-icons/fa';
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
    description: 'Background service that monitors class sections on the university\'s public course schedule and sends real-time alerts (Telegram/email) the moment a full section opens, so students can register before it fills again.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Celery', 'Redis', 'Docker'],
    github: null,
    demo: null,
    icon: <FaBell />,
    metrics: ['Aug 2026', '24/7 polling', 'Idempotent alerts'],
    features: [
      '✅ Scheduled Celery + Redis workers poll section status 24/7',
      '✅ Rate limiting, backoff, and idempotent notifications prevent duplicate alerts',
      '✅ FastAPI interface to add, list, and remove watched sections',
      '✅ Watch and status history persisted in PostgreSQL',
      '✅ Deployed with Docker for continuous, always-on operation'
    ]
  },
  {
    title: 'Secure Transaction Monitoring System',
    description: 'Fraud-detection backend that ingests banking transactions, scores each against 6 configurable rules to produce a risk score, and raises analyst alerts above a threshold. Guaranteed idempotent submissions with a client transaction ID and a unique database constraint so retried requests never double-process.',
    tech: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'JWT', 'Docker'],
    github: null,
    demo: null,
    icon: <FaShieldAlt />,
    metrics: ['Jul 2026', '54 tests', 'CI pipeline'],
    features: [
      '✅ Risk scoring across 6 configurable fraud rules',
      '✅ Idempotent submissions via unique constraint on client transaction ID',
      '✅ JWT auth with RBAC (Admin/Analyst/Viewer)',
      '✅ Append-only audit logging with automatic secret redaction',
      '✅ 54 unit/integration tests + GitHub Actions CI (Ruff, mypy, Pytest, Alembic checks)'
    ]
  },
  {
    title: 'CareerTrack',
    description: 'Full-stack job application tracker with spaCy NLP to extract skills from resumes and job descriptions, scoring match quality using a weighted formula across required and preferred skills.',
    tech: ['FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'Python'],
    github: null,
    demo: null,
    icon: <FaBriefcase />,
    metrics: ['Feb 2026', 'Celery', 'pytest'],
    features: [
      '✅ spaCy NLP for skills extraction',
      '✅ Weighted match scoring (required & preferred skills)',
      '✅ Celery + Redis background workers for reminders and analytics',
      '✅ 5 microservices orchestrated with Docker Compose, deployed to production',
      '✅ pytest coverage for auth and match scoring'
    ]
  },
];

const ProjectCard = ({ title, description, tech, github, demo, githubUrl, icon, metrics, features }) => (
  <div className="project-card">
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
    <h2>Projects</h2>
    <div className="projects-flex">
      {projects.map((p) => (
        <ProjectCard key={p.title} {...p} githubUrl={githubUrl} />
      ))}
    </div>
  </div>
);

export default Projects;
