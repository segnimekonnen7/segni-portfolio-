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
            <strong>Handshake AI — AI Engineer (Part-time Contract)</strong>
            <span className="experience-meta">Remote · Jun 2026 – Aug 2026</span>
          </div>
          <ul>
            <li>Built a Python sandbox that automated code execution and grading for AI coding agents, cutting evaluation time from days to minutes.</li>
            <li>Designed 6 software engineering and AI tasks and evaluated agent solutions against hidden reference implementations.</li>
            <li>Tested the grader with 9 adversarial variants of reference solutions to verify it rejected shortcuts and unsafe code.</li>
          </ul>
        </div>
        <div className="experience-item" data-reveal>
          <div className="experience-header">
            <strong>Minnesota State University, Mankato — Machine Learning Research Assistant</strong>
            <span className="experience-meta">Mankato, MN · Oct 2025 – May 2026</span>
          </div>
          <ul>
            <li>Led a team of 4 comparing 4 AutoML frameworks and 3 gradient boosting libraries. Automated training and evaluation to reduce manual modeling time by about 45%.</li>
            <li>Built scikit-learn pipelines with stratified 5-fold cross-validation and bootstrap 95% confidence intervals. The best model improved accuracy by about 8% over baseline.</li>
          </ul>
        </div>
        <div className="experience-item" data-reveal>
          <div className="experience-header">
            <strong>Django — Open Source Contributor</strong>
            <span className="experience-meta">Remote · Aug 2025 – Oct 2025</span>
          </div>
          <ul>
            <li>Clarified model manager behavior in Django's ORM guide. Maintainers merged the update. <a href="https://github.com/django/django/pull/19962" target="_blank" rel="noopener noreferrer">PR #19962</a></li>
            <li>Implemented a template parser patch that raises TemplateSyntaxError for malformed numeric literals. All 1,547 template tests passed. <a href="https://github.com/django/django/pull/19944" target="_blank" rel="noopener noreferrer">PR #19944</a></li>
          </ul>
        </div>
      </div>
    </section>

    <section className="resume-block" data-reveal>
      <h3>Technical Skills</h3>
      <div className="skills-grid">
        <div className="skill-row"><strong>Languages:</strong> Python, SQL, JavaScript</div>
        <div className="skill-row"><strong>Frameworks &amp; DBs:</strong> FastAPI, Django, REST APIs, React, Celery, SQLAlchemy, Alembic, PostgreSQL, Redis, MariaDB</div>
        <div className="skill-row"><strong>Tools &amp; Infrastructure:</strong> AWS, Docker, Linux, Git, GitHub Actions, pytest, Ruff, mypy</div>
        <div className="skill-row"><strong>Machine Learning &amp; Data:</strong> scikit-learn, pandas, NumPy, model evaluation, statistical analysis</div>
      </div>
    </section>

    <section className="resume-block" data-reveal>
      <h3>Education</h3>
      <div className="education-item">
        <strong>Bachelor of Science in Computer Science, Minor in Mathematics</strong>
        <div className="education-meta">Minnesota State University, Mankato · Expected May 2027</div>
        <p className="education-details">Dean's List · Dean's Scholarship</p>
        <em>Data Structures &amp; Algorithms, Database Systems, Cloud Computing, Machine Learning, Linear Algebra</em>
      </div>
    </section>
  </div>
);

export default Resume;
