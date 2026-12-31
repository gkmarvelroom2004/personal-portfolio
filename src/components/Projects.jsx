import { projects } from '../data/portfolio';
import { ArrowDownIcon, ArrowUpRightIcon, GitHubIcon } from './Icons';
import Reveal from './Reveal';

export default function Projects({ onSelectProject }) {
  return (
    <section id="projects" className="page projects">
      <div className="section-container vertical-container">
        <Reveal className="section-heading">
          <p className="small-heading">{projects.eyebrow}</p>
          <h1>{projects.title}</h1>
          <div className="underline" />
          <p>{projects.subtitle}</p>
        </Reveal>

        <div className="projects-grid">
          {projects.items.map((project, index) => (
            <Reveal key={project.number} delay={index * 80} className="project-reveal">
              <article className="project-card">
                <button
                  type="button"
                  className="project-image-btn"
                  onClick={() => onSelectProject(project)}
                  aria-label={`View details for ${project.title}`}
                >
                  <div className="project-image">
                    <img src={project.image} alt={project.alt} />
                  </div>
                </button>

                <div className="project-info">
                  <span className="project-number">{project.number}</span>
                  <h2>
                    <button
                      type="button"
                      className="project-title-btn"
                      onClick={() => onSelectProject(project)}
                    >
                      {project.title}
                    </button>
                  </h2>
                  <p>{project.description}</p>

                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="project-link project-detail-btn"
                      onClick={() => onSelectProject(project)}
                    >
                      <span>Case study</span>
                    </button>

                    <div className="project-ext-links">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="project-ext-link"
                        aria-label={`${project.title} source code on GitHub`}
                      >
                        <GitHubIcon size={14} />
                        <span>Code</span>
                        <ArrowUpRightIcon size={12} />
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-ext-link"
                        >
                          <span>Live</span>
                          <ArrowUpRightIcon size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <a href="#contact" className="scroll-btn" aria-label="Scroll to Contact section">
        <ArrowDownIcon size={17} />
      </a>
    </section>
  );
}
