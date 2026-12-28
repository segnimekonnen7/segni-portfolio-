import React from 'react';
import { FaGithub, FaPython, FaShieldAlt, FaBell, FaDatabase, FaLinux, FaExternalLinkAlt, FaLock } from 'react-icons/fa';
import { SiDocker, SiFastapi, SiMariadb, SiPostgresql, SiRedis } from 'react-icons/si';

const techBadges = {
  Python: <FaPython title="Python" />,
  Docker: <SiDocker title="Docker" />,
  FastAPI: <SiFastapi title="FastAPI" />,
  PostgreSQL: <SiPostgresql title="PostgreSQL" />,
  Redis: <SiRedis title="Redis" />,
  MariaDB: <SiMariadb title="MariaDB" />,
  Linux: <FaLinux title="Linux" />,
};

const projects = [
  {
    title: 'Distributed Database System',
    description: 'Three-node MariaDB Galera cluster that keeps accepting writes with a node offline, with SQL indexing benchmarks on 100,000 synthetic records.',
    tech: ['MariaDB', 'Galera Cluster', 'SQL', 'Linux'],
    github: 'distributed-database-system',
    demo: null,
    icon: <FaDatabase />,
    metrics: ['Dec 2026', '3 nodes', '11.11 ms to 0.12 ms'],
    features: [
      'Built a three-node Galera cluster and automated setup in a Linux VM',
      'Verified writes with one node offline and confirmed matching checksums for 100,000 synthetic records across all three nodes after recovery',
      'Used EXPLAIN to tune 3 reporting queries with covering indexes',
      'Cut median daily revenue query time from 11.11 ms to 0.12 ms across 21 timed runs per configuration'
    ]
  },
  {
    title: 'Class Seat Alerts',
    description: 'Deployed course monitor that sends Telegram and email alerts when seats reopen.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Celery', 'Redis', 'Docker'],
    github: 'class-seat-alerts',
    demo: null,
    icon: <FaBell />,
    metrics: ['Aug 2026', '143 tests'],
    features: [
      'Polls each section once per cycle across all subscribers',
      'Prevents duplicate alerts during retries using a PostgreSQL uniqueness constraint and a conditional update that lets only one worker claim each notification',
      '143 automated tests covering course page parsing, seat availability changes, worker retries and alert delivery'
    ]
  },
  {
    title: 'Secure Transaction Monitoring System',
    description: 'Transaction risk API with 6 configurable rules, JWT authentication, role-based access control and an append-only audit log that redacts sensitive fields.',
    tech: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic'],
    github: 'secure-transaction-monitoring',
    demo: null,
    icon: <FaShieldAlt />,
    metrics: ['Jul 2026', '117 tests'],
    features: [
      "Limits risk calculations to the account's 200 most recent transactions",
      'Uses idempotency keys to prevent duplicate alerts from repeat submissions',
      'Saves transactions, rule matches, alerts and audit entries in a single commit',
      '117 automated tests, migration checks, Ruff and mypy integrated into GitHub Actions'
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
          {techBadges[t]}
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
