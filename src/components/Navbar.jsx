import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data/portfolio';
import {
  ArrowRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MoonIcon,
  SunIcon,
} from './Icons';

export default function Navbar({ activeSection, darkMode, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 820) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          {profile.logo}
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={activeSection === link.id ? 'active' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <button
            id="themeBtn"
            type="button"
            className="theme-btn"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <SunIcon /> : <MoonIcon />}
          </button>

          <a href="#contact" className="hire-btn desktop-hire">
            HIRE ME
          </a>

          <button
            type="button"
            className={`hamburger-btn ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <div
          id="mobile-menu"
          className={`mobile-menu ${menuOpen ? 'open' : ''}`}
          aria-hidden={!menuOpen}
        >
          <div className="mobile-menu-inner">
            <nav className="mobile-nav-links" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={activeSection === link.id ? 'active' : undefined}
                  onClick={closeMenu}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  <span>{link.label}</span>
                  <span className="mobile-nav-arrow" aria-hidden="true">
                    <ArrowRightIcon size={14} />
                  </span>
                </a>
              ))}
            </nav>

            <a
              href="#contact"
              className="mobile-hire-btn"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span>HIRE ME</span>
              <ArrowRightIcon size={14} />
            </a>

            <div className="mobile-menu-socials">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                tabIndex={menuOpen ? 0 : -1}
              >
                <GitHubIcon size={17} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                tabIndex={menuOpen ? 0 : -1}
              >
                <LinkedInIcon size={17} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                tabIndex={menuOpen ? 0 : -1}
              >
                <MailIcon size={17} />
              </a>
            </div>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="menu-backdrop"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
    </>
  );
}
