import { about, profile } from '../data/portfolio';
import {
  ArrowDownIcon,
  ArrowRightIcon,
  CodeIcon,
  GraduationCapIcon,
  MapPinIcon,
  SparkIcon,
} from './Icons';
import Reveal from './Reveal';

const snapshotIcons = {
  education: GraduationCapIcon,
  code: CodeIcon,
  location: MapPinIcon,
  spark: SparkIcon,
};

export default function About() {
  return (
    <section id="about" className="page about">
      <div className="section-container about-grid">
        <Reveal className="snapshot-card-wrap">
          <aside className="snapshot-card" aria-label="Profile overview">
            <div className="snapshot-header">
              <div className="snapshot-monogram">{profile.logo}</div>
              <div>
                <p className="snapshot-eyebrow">{about.snapshot.heading}</p>
                <h3>{profile.name}</h3>
              </div>
            </div>

            <div className="snapshot-list">
              {about.snapshot.items.map((item) => {
                const Icon = snapshotIcons[item.icon] || SparkIcon;
                return (
                  <div key={item.label} className="snapshot-item">
                    <span className="snapshot-icon" aria-hidden="true">
                      <Icon size={16} />
                    </span>
                    <div>
                      <span className="snapshot-label">{item.label}</span>
                      <strong className="snapshot-value">{item.value}</strong>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="snapshot-note">{about.snapshot.note}</p>

            <a href="#projects" className="snapshot-link">
              <span>See what I&apos;ve been building</span>
              <ArrowRightIcon size={14} />
            </a>
          </aside>
        </Reveal>

        <Reveal delay={100} className="section-content">
          <p className="small-heading">{about.eyebrow}</p>
          <h1>{about.title}</h1>
          <div className="underline" />

          {about.paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}

          <div className="identity">
            <h4>{about.identityHeading}</h4>
            <div className="tags">
              {about.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <a href="#journey" className="scroll-btn" aria-label="Scroll to Journey section">
        <ArrowDownIcon size={17} />
      </a>
    </section>
  );
}
