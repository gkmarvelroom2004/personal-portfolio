import { useState } from 'react';
import { contact, navLinks, profile, projects } from '../data/portfolio';
import {
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              {profile.logo}
            </a>
            <p className="footer-tagline">
              {profile.role} at Jimma University building clean, responsive, and
              practical web applications.
            </p>
            <div className="footer-socials" aria-label="Footer social links">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <GitHubIcon size={16} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedInIcon size={16} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                title="Email"
              >
                <MailIcon size={16} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>
                    {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Projects</h3>
            <ul>
              {projects.items.map((project) => (
                <li key={project.number}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-ext-link"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRightIcon size={12} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Get In Touch</h3>
            <ul className="footer-contact-list">
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <button
                  type="button"
                  className="footer-copy-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </li>
              <li className="footer-location">{profile.location}</li>
              <li>
                <a href="#contact" className="footer-cta-link">
                  <span>Send a message</span>
                  <ArrowRightIcon size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{contact.footer}</p>
          <div className="footer-bottom-right">
            <span className="footer-built">Built with React &amp; Vite</span>
            <a href="#home" className="footer-top-link">
              <span>Back to top</span>
              <ArrowUpIcon size={13} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
