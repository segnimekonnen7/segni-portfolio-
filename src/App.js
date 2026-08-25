import React from 'react';
import './App.css';
import Resume from './Resume';
import Projects from './Projects';
import { FaEnvelope, FaLinkedin, FaGithub, FaPython, FaGitAlt, FaReact, FaAws } from 'react-icons/fa';
import { SiFastapi, SiPostgresql, SiRedis, SiDocker, SiSqlalchemy, SiCelery, SiGithubactions, SiPytest, SiScikitlearn } from 'react-icons/si';

const LINKEDIN_URL = 'https://www.linkedin.com/in/segni-mekonnen-16928125b'; // Updated to real LinkedIn
const GITHUB_URL = 'https://github.com/segnimekonnen7'; // Updated to real GitHub

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <ul>
          <li onClick={() => scrollToSection('hero')}>Home</li>
          <li onClick={() => scrollToSection('about')}>About</li>
          <li onClick={() => scrollToSection('techstack')}>Tech Stack</li>
          <li onClick={() => scrollToSection('resume')}>Resume</li>
          <li onClick={() => scrollToSection('projects')}>Projects</li>
          <li onClick={() => scrollToSection('contact')}>Contact</li>
        </ul>
      </nav>
      <section id="hero" className="hero-section section">
        <h1 className="hero-title">AI Engineer &amp; Backend Software Engineer</h1>
        <p className="hero-tagline">Python · FastAPI · PostgreSQL · Docker | Building scalable APIs, ML systems, and AI evaluation infrastructure</p>
      </section>
      <hr className="section-divider" />
      <section id="about" className="section">
        <h2>About</h2>
        <p>Computer Information Science student with a Mathematics minor at Minnesota State University, Mankato, currently working as an AI Engineer at Handshake AI, where I design benchmark tasks and grading infrastructure used to evaluate frontier coding agents. I build scalable backend systems and full-stack applications with Python, FastAPI, and React, with open-source experience at the Django Software Foundation and ML research leadership at MSU.</p>
        <div className="learning-now">
          <span role="img" aria-label="rocket">🚀</span> Focused on production systems, REST APIs, and AI evaluation infrastructure.
        </div>
      </section>
      <hr className="section-divider" />
      <section id="techstack" className="section tech-stack-section">
        <h2>Tech Stack</h2>
        <div className="tech-icons">
          <div className="tech-icon-label"><FaPython title="Python" /><span>Python</span></div>
          <div className="tech-icon-label"><SiFastapi title="FastAPI" /><span>FastAPI</span></div>
          <div className="tech-icon-label"><SiPostgresql title="PostgreSQL" /><span>PostgreSQL</span></div>
          <div className="tech-icon-label"><SiSqlalchemy title="SQLAlchemy" /><span>SQLAlchemy</span></div>
          <div className="tech-icon-label"><SiRedis title="Redis" /><span>Redis</span></div>
          <div className="tech-icon-label"><SiCelery title="Celery" /><span>Celery</span></div>
          <div className="tech-icon-label"><SiDocker title="Docker" /><span>Docker</span></div>
          <div className="tech-icon-label"><FaReact title="React" /><span>React</span></div>
          <div className="tech-icon-label"><SiScikitlearn title="scikit-learn" /><span>scikit-learn</span></div>
          <div className="tech-icon-label"><SiGithubactions title="GitHub Actions" /><span>CI/CD</span></div>
          <div className="tech-icon-label"><SiPytest title="Pytest" /><span>Pytest</span></div>
          <div className="tech-icon-label"><FaAws title="AWS" /><span>AWS</span></div>
          <div className="tech-icon-label"><FaGitAlt title="Git" /><span>Git</span></div>
        </div>
      </section>
      <hr className="section-divider" />
      <section id="resume" className="section">
        <Resume />
      </section>
      <hr className="section-divider" />
      <section id="projects" className="section">
        <Projects githubUrl={GITHUB_URL} />
      </section>
      <hr className="section-divider" />
      <section id="contact" className="section">
        <h2>Contact</h2>
        <div className="contact-icons">
          <a href="mailto:segnimekonnen7@gmail.com" target="_blank" rel="noopener noreferrer" className="contact-icon email"><FaEnvelope /></a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="contact-icon linkedin"><FaLinkedin /></a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="contact-icon github"><FaGithub /></a>
        </div>
        <p>(571) 502-1555 · segnimekonnen7@gmail.com</p>
      </section>
    </div>
  );
}

export default App;
