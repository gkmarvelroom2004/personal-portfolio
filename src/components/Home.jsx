import { profile } from '../data/portfolio';
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
} from './Icons';

export default function Home() {
  return (
    <section id="home" className="page home">
      <div className="home-bg-accent" aria-hidden="true" />

      <div className="home-content">
        <div className="home-text">
          <div className="availability-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>

          <p className="small-heading">{profile.eyebrow}</p>

          <h1>
            Hi, I&apos;m <span>{profile.name}.</span>
          </h1>

          <h2>{profile.role}</h2>

          <p className="home-intro">{profile.intro}</p>

          <div className="home-buttons">
            <a href="#projects" className="primary-btn">
              <span>EXPLORE MY WORK</span>
              <ArrowRightIcon size={15} />
            </a>
            <a href="#contact" className="secondary-btn">
              CONTACT ME
            </a>
          </div>

          <div className="home-social">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              title="Visit my GitHub"
            >
              <span>GitHub</span>
              <ArrowUpRightIcon size={13} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <span>LinkedIn</span>
              <ArrowUpRightIcon size={13} />
            </a>
          </div>
        </div>

        <div className="home-image">
          <img src={profile.portrait} alt={profile.name} />
          <div className="image-label">
            <span>{profile.nameUpper}</span>
            <small>{profile.roleUpper}</small>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-btn" aria-label="Scroll to About section">
        <ArrowDownIcon size={17} />
      </a>
    </section>
  );
}
