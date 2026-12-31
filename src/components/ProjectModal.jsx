import { useEffect } from 'react';
import { ArrowUpRightIcon, CheckIcon, CloseIcon, GitHubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <CloseIcon />
        </button>

        <div className="modal-image">
          <img src={project.image} alt={project.alt} />
        </div>

        <div className="modal-body">
          <span className="project-number">{project.number}</span>
          <h2 id="project-modal-title">{project.title}</h2>
          <p className="modal-description">{project.details || project.description}</p>

          {project.highlights?.length > 0 && (
            <div className="modal-section">
              <h3>Key Highlights</h3>
              <ul className="modal-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>
                    <span className="highlight-check" aria-hidden="true">
                      <CheckIcon size={13} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="modal-section">
            <h3>Built With</h3>
            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="primary-btn"
            >
              <GitHubIcon size={15} />
              <span>VIEW ON GITHUB</span>
              <ArrowUpRightIcon size={14} />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="secondary-btn"
              >
                <span>LIVE DEMO</span>
                <ArrowUpRightIcon size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
