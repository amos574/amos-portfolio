import { useState } from "react";
import {
  PROFILE,
  EXPERIENCE,
  PROJECTS,
  CERTIFICATIONS,
  EDUCATION,
  SKILLS
} from "./data/portfolioData";

const FILTERS = ["All", "React", "Firebase", "Automation", "Tools"];

export default function App() {
  const [filter, setFilter] = useState("All");

  const visibleProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="page">
      <header className="nav">
        <a href="#top" className="brand">
          Amos
        </a>
        <nav className="nav-links">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#certs">Certifications</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top" className="container">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">📍 {PROFILE.location}</p>
            <h1>{PROFILE.name}</h1>
            <p className="subtitle">{PROFILE.role}</p>
            <p className="bio">{PROFILE.bio}</p>
            <div className="actions">
              <a href="#projects" className="btn primary">View Projects</a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn">GitHub</a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn">LinkedIn</a>
              <a href={PROFILE.whatsapp} target="_blank" rel="noreferrer" className="btn">WhatsApp</a>
            </div>
          </div>
          <img className="hero-photo" src="./profile.png" alt={`${PROFILE.name} profile`} />
        </section>

        <section id="experience" className="section">
          <h2>Experience & Internships</h2>
          <div className="grid two">
            {EXPERIENCE.map((item) => (
              <article key={item.role + item.org} className="card">
                <div className="card-top">
                  <h3>{item.role}</h3>
                  <span className="pill">{item.period}</span>
                </div>
                <p className="muted">{item.org}</p>
                <p>{item.details}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-head">
            <h2>Featured Projects</h2>
            <div className="filters">
              {FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-btn ${filter === cat ? "active" : ""}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid two">
            {visibleProjects.map((project) => (
              <article key={project.title} className="card project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag">{tech}</span>
                  ))}
                </div>
                <div className="card-links">
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer">
                      Live App ↗
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      GitHub ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="certs" className="section">
          <h2>Certifications & Hackathons</h2>
          <div className="grid two">
            {CERTIFICATIONS.map((cert) => (
              <article key={cert.title} className="card">
                <div className="card-top">
                  <h3>{cert.title}</h3>
                  <span className="pill">{cert.date}</span>
                </div>
                <p className="muted">{cert.issuer}</p>
                <p className="code">{cert.id}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Education</h2>
          <div className="grid three">
            {EDUCATION.map((edu) => (
              <article key={edu.degree} className="card">
                <h3>{edu.degree}</h3>
                <p className="muted">{edu.school}</p>
                <p>{edu.year} • <strong>{edu.result}</strong></p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Skills & Tools</h2>
          <div className="tags large">
            {SKILLS.map((skill) => (
              <span key={skill} className="tag">{skill}</span>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="footer">
        <h2>Let’s Connect</h2>
        <div className="footer-links">
          <a href={PROFILE.email}>Email</a>
          <a href={PROFILE.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={PROFILE.instagram} target="_blank" rel="noreferrer">Instagram</a>
        </div>
        <p className="muted">© 2026 {PROFILE.name} • ZUNARO_LABS</p>
      </footer>
    </div>
  );
}