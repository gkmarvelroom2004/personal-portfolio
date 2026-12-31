import { skills } from '../data/portfolio';
import { ArrowDownIcon } from './Icons';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="skills" className="page skills">
      <div className="section-container vertical-container">
        <Reveal className="section-heading">
          <p className="small-heading">{skills.eyebrow}</p>
          <h1>{skills.title}</h1>
          <div className="underline" />
          <p>{skills.subtitle}</p>
        </Reveal>

        <div className="skills-grid">
          {skills.items.map((skill, index) => (
            <Reveal key={skill.number} delay={index * 60}>
              <div className="skill-card">
                <div className="skill-icon">{skill.number}</div>
                <h2>{skill.title}</h2>
                <p>{skill.description}</p>
                <div className="tags">
                  {skill.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <a href="#projects" className="scroll-btn" aria-label="Scroll to Projects section">
        <ArrowDownIcon size={17} />
      </a>
    </section>
  );
}
