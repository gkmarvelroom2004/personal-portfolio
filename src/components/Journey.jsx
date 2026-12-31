import { journey } from '../data/portfolio';
import { ArrowDownIcon } from './Icons';
import Reveal from './Reveal';

export default function Journey() {
  return (
    <section id="journey" className="page journey">
      <div className="section-container vertical-container">
        <Reveal className="section-heading">
          <p className="small-heading">{journey.eyebrow}</p>
          <h1>{journey.title}</h1>
          <div className="underline" />
          <p>{journey.subtitle}</p>
        </Reveal>

        <div className="timeline">
          {journey.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 90} className="timeline-item">
              <div className="timeline-dot" aria-hidden="true" />
              <div className="timeline-card">
                <span className="date">{item.date}</span>
                <h2>{item.title}</h2>
                <h3>{item.subtitle}</h3>
                <p>{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <a href="#skills" className="scroll-btn" aria-label="Scroll to Skills section">
        <ArrowDownIcon size={17} />
      </a>
    </section>
  );
}
