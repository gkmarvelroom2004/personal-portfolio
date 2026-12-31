import { profile } from '../data/portfolio';
import { ArrowUpIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

export default function SocialSidebar() {
  return (
    <aside className="social-links" aria-label="Social links">
      <a
        href={profile.github}
        target="_blank"
        rel="noreferrer"
        title="GitHub"
        aria-label="GitHub"
      >
        <GitHubIcon size={17} />
      </a>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noreferrer"
        title="LinkedIn"
        aria-label="LinkedIn"
      >
        <LinkedInIcon size={17} />
      </a>
      <a
        href={`mailto:${profile.email}`}
        title="Email"
        aria-label="Email"
      >
        <MailIcon size={17} />
      </a>
      <a href="#home" title="Back to top" aria-label="Back to top">
        <ArrowUpIcon size={16} />
      </a>
    </aside>
  );
}
