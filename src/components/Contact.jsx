import { useState } from 'react';
import { contact, profile } from '../data/portfolio';
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons';
import Reveal from './Reveal';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('');

  const handleCopyEmail = async (event) => {
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status) setStatus('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    )}`;

    window.location.href = mailtoUrl;
    setStatus('Opening your email app with your message pre-filled...');
  };

  return (
    <section id="contact" className="page contact">
      <div className="section-container contact-container">
        <Reveal className="contact-info">
          <p className="small-heading">{contact.eyebrow}</p>
          <h1>{contact.title}</h1>
          <div className="underline" />
          <p>{contact.subtitle}</p>

          <div className="contact-details">
            <div className="contact-item contact-item-email">
              <a href={`mailto:${profile.email}`} className="contact-item-link">
                <span className="contact-icon" aria-hidden="true">
                  <MailIcon size={19} />
                </span>
                <div>
                  <h4>Email</h4>
                  <p>{profile.email}</p>
                </div>
              </a>
              <button
                type="button"
                className="footer-copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-item"
            >
              <span className="contact-icon" aria-hidden="true">
                <LinkedInIcon size={19} />
              </span>
              <div>
                <h4>LinkedIn</h4>
                <p>Connect with me professionally</p>
              </div>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="contact-item"
            >
              <span className="contact-icon" aria-hidden="true">
                <GitHubIcon size={19} />
              </span>
              <div>
                <h4>GitHub</h4>
                <p>Explore my coding projects</p>
              </div>
            </a>
          </div>
        </Reveal>

        <Reveal delay={100} className="contact-form-wrap">
          <form className="contact-form" id="contactForm" onSubmit={handleSubmit}>
            <h2>{contact.formTitle}</h2>

            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Enter subject"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            {status && (
              <p className="form-status" role="status">
                {status}
              </p>
            )}

            <button type="submit" className="primary-btn">
              <span>SEND MESSAGE</span>
              <ArrowRightIcon size={15} />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
