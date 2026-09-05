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
            <span className="experience-meta">Remote · July 2026 – Present</span>
          </div>
          <ul>
            <li>Built an isolated sandbox harness that runs a fresh model against a candidate problem and diffs its output against a held-out reference solution, cutting evaluation turnaround from days to minutes.</li>
            <li>Authored 6 evaluation problems measuring frontier AI coding agents across software engineering, time-series analysis, computer vision, 3D rendering, and access control; 3 were accepted into the production test set, where the best models failed all 5 attempts.</li>
            <li>Hardened the grading pipeline against submissions that scored without solving the problem — closed a file-path shortcut to the hidden answer key and removed untrusted code execution — then verified both fixes with 9 adversarial mutations of my own reference solution.</li>
          </ul>
        </div>
        <div className="experience-item" data-reveal>
          <div className="experience-header">
            <strong>Django Software Foundation — Open Source Software Developer</strong>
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
            <li>Led a 4-person team building a benchmarking harness comparing 4 AutoML frameworks (AutoGluon, FLAML, H2O, LightAutoML) against 3 gradient-boosting libraries under identical stratified 5-fold splits, seeds, and time budgets.</li>
            <li>Enforced leakage-free preprocessing with scikit-learn Pipelines fit only on training folds and reported mean ± SD with bootstrap 95% confidence intervals and paired significance tests, making every reported result independently reproducible.</li>
          </ul>
        </div>
      </div>
    </section>

    <section className="resume-block" data-reveal>
      <h3>Technical Skills</h3>
      <div className="skills-grid">
        <div className="skill-row"><strong>Languages:</strong> Python, JavaScript, SQL (PostgreSQL)</div>
        <div className="skill-row"><strong>Web &amp; Backend:</strong> FastAPI, REST APIs, SQLAlchemy, Alembic, React, Celery, Redis, WebSockets</div>
        <div className="skill-row"><strong>Tools &amp; Cloud:</strong> Git, GitHub Actions (CI/CD), Pytest, Ruff, mypy, Docker, Linux, AWS</div>
        <div className="skill-row"><strong>Data:</strong> pandas, NumPy, scikit-learn, Data Analysis and Visualization</div>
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
