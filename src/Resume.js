import React from 'react';

const Resume = () => (
  <div className="resume" data-reveal>
    <div className="resume-header">
      <h2>Resume</h2>
      <a
        href={`${process.env.PUBLIC_URL || ''}/resume.pdf`}
        download
        className="resume-button"
      >
        Download PDF
      </a>
    </div>

    <section className="resume-block" data-reveal>
      <h3>Experience</h3>
      <div className="experience-list">
        <div className="experience-item" data-reveal>
          <div className="experience-header">
            <strong>Handshake AI — AI Engineer (Contract, Part-Time)</strong>
            <span className="experience-meta">Remote · Jun. 2026 – Aug. 2026</span>
          </div>
          <ul>
            <li>Built a Python-based sandboxed evaluation system for AI coding agents that executes candidate solutions against held-out reference solutions, reducing evaluation turnaround from days to minutes.</li>
            <li>Authored 6 software/AI evaluation problems across software engineering, time-series analysis, computer vision, 3D rendering, and access control; 3 were accepted into production test sets, where leading models failed all 5 attempts.</li>
            <li>Hardened the grading pipeline against submissions that scored without solving the problem — closed a file-path shortcut to the hidden answer key and removed untrusted code execution — then verified both fixes with 9 adversarial mutations of my own reference solution.</li>
          </ul>
        </div>
        <div className="experience-item" data-reveal>
          <div className="experience-header">
            <strong>Django Software Foundation — Open Source Developer, Django</strong>
            <span className="experience-meta">Remote · Aug. 2025 – Oct. 2025</span>
          </div>
          <ul>
            <li>Fixed a parser bug in Django's core template engine (PR #19944): malformed numeric literals (e.g. 1.1.1) now raise TemplateSyntaxError at parse time instead of failing silently; validated against 1,500+ unit tests with no regressions.</li>
            <li>Took both contributions through Django's core-maintainer review process — ticket triage, patch iteration, and test-coverage requirements — working in an unfamiliar production codebase relied on by developers worldwide.</li>
            <li>Wrote and merged an ORM how-to guide for custom Func, Lookup, and Transform (PR #36657), cross-linked to the reference documentation.</li>
          </ul>
        </div>
        <div className="experience-item" data-reveal>
          <div className="experience-header">
            <strong>Minnesota State University — Machine Learning Research Assistant</strong>
            <span className="experience-meta">Mankato, MN · Oct. 2025 – May 2026</span>
          </div>
          <ul>
            <li>Led a 4-person ML benchmarking effort comparing 4 AutoML frameworks (AutoGluon, FLAML, H2O, LightAutoML) against 3 gradient-boosting libraries under identical stratified 5-fold splits, seeds, and time budgets; automated the training/evaluation workflows, reducing manual modeling time by ~45%.</li>
            <li>Built leakage-free scikit-learn Pipelines fit only on training folds, with stratified 5-fold evaluation, bootstrap 95% confidence intervals, and paired significance tests; identified a top model with ~8% accuracy improvement over baseline.</li>
          </ul>
        </div>
      </div>
    </section>

    <section className="resume-block" data-reveal>
      <h3>Technical Skills</h3>
      <div className="skills-grid">
        <div className="skill-row"><strong>Languages:</strong> Python, JavaScript, SQL (PostgreSQL)</div>
        <div className="skill-row"><strong>Backend &amp; Web:</strong> FastAPI, REST APIs, SQLAlchemy, Alembic, React, Celery, Redis, WebSockets</div>
        <div className="skill-row"><strong>Engineering &amp; Cloud:</strong> Git, GitHub Actions (CI/CD), Pytest, Ruff, mypy, Docker, Linux, AWS</div>
        <div className="skill-row"><strong>AI &amp; Data:</strong> pandas, NumPy, scikit-learn, ML evaluation, statistical experimentation, data analysis</div>
      </div>
    </section>

    <section className="resume-block" data-reveal>
      <h3>Education</h3>
      <div className="education-item">
        <strong>Bachelor of Science in Computer Information Technology, Minor in Mathematics</strong>
        <div className="education-meta">Minnesota State University, Mankato · Expected May 2027</div>
        <p className="education-details">Dean's List · Dean's Scholarship Recipient</p>
        <em>Data Structures &amp; Algorithms, Database Systems, Cloud Computing, Web Development, Machine Learning, Linear Algebra</em>
      </div>
    </section>
  </div>
);

export default Resume;
