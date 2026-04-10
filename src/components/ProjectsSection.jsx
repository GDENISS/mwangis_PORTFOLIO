import FadeIn from './FadeIn'
import { PROJECTS } from '../data'

export default function ProjectsSection() {
  return (
    <section className="section" id="projects">
      <div className="section-header">
        <h2 className="section-title">Selected Work</h2>
        <hr className="section-rule" />
      </div>
      <FadeIn>
        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <div key={i} className="project-card">
              <span className="project-year">{p.year}</span>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.description}</p>
              <div className="project-tech">
                {p.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View on {p.linkLabel} &rarr;
              </a>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}
