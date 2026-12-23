import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PORTFOLIO } from '../data/portfolioData';
import { AmbientBackground } from '../components/AmbientBackground';
import { ArrowIcon } from '../components/ArrowIcon';
import {
  DownloadIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from '../components/SocialIcons';

interface AboutPageProps {
  onNavigate?: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const heroLineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    const lines = heroLineRefs.current.filter(Boolean) as HTMLSpanElement[];
    gsap.killTweensOf([...lines, bodyRef.current]);

    const tl = gsap.timeline();
    tl.fromTo(
      lines,
      { yPercent: 112 },
      { yPercent: 0, duration: 0.95, stagger: 0.08, ease: 'expo.out' },
      0.08
    );

    tl.fromTo(
      bodyRef.current,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
      0.28
    );
  }, []);

  return (
    <section className="page-about" aria-label="About Bhavishya Mangal">
      {/* Exact Homepage Animated Background Layer (reusable, continuous across scroll) */}
      <AmbientBackground />

      {/* Spacious Hero */}
      <div className="page-about__hero">
        <span className="page-about__eyebrow">
          {PORTFOLIO.professionalTitle}
        </span>
        <h1 className="page-about__hero-title">
          {PORTFOLIO.aboutHeroLines.map((line, idx) => (
            <span className="b-line" key={`about-line-${idx}`}>
              <span
                className="b-line-item"
                ref={(el) => {
                  heroLineRefs.current[idx] = el;
                }}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>
      </div>

      {/* Redesigned Spacious Two-Column Portrait + Introduction Composition */}
      <div ref={bodyRef} className="page-about__content">
        <div className="page-about__profile-grid">
          <figure className="page-about__portrait-card">
            <div className="page-about__portrait-frame">
              <img
                src={PORTFOLIO.portrait.src}
                alt={PORTFOLIO.portrait.alt}
                className="page-about__portrait-img"
              />
            </div>
            <figcaption className="page-about__portrait-cap">
              <span>{PORTFOLIO.name}</span>
              <span>{PORTFOLIO.contact.location}</span>
            </figcaption>
          </figure>

          <div className="page-about__bio-col">
            <p className="page-about__introduction">{PORTFOLIO.aboutIntro}</p>
            <p className="page-about__secondary">{PORTFOLIO.aboutSecondary}</p>
            <blockquote className="page-about__closing">
              {PORTFOLIO.aboutClosing}
            </blockquote>

            <div className="page-about__actions">
              {onNavigate && (
                <button
                  type="button"
                  className="page-about__action-btn"
                  onClick={() => onNavigate('/skills')}
                >
                  EXPLORE SKILLS
                  <ArrowIcon />
                </button>
              )}
              <a
                href={PORTFOLIO.contact.resumeUrl}
                download="Bhavishya-Mangal-CV.pdf"
                className="page-about__action-btn page-about__action-btn--ghost"
              >
                <DownloadIcon />
                {PORTFOLIO.contact.resumeLabel}
              </a>
            </div>
          </div>
        </div>

        {/* Clean Spacious Editorial 2x2 Facts Grid (Zero Clutter, Clear Hierarchy) */}
        <div className="page-about__facts-grid">
          {PORTFOLIO.aboutFacts.map((fact, idx) => (
            <article className="page-about__fact-card" key={fact.title}>
              <div className="page-about__fact-head">
                <span className="page-about__fact-num">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h2 className="page-about__fact-title">{fact.title}</h2>
              </div>
              <ul className="page-about__fact-list">
                {fact.lines.map((line, i) => (
                  <li key={`${fact.title}-${i}`}>{line}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      {/* Contact Footer with Consistent Icon Style */}
      <footer className="page-about__footer" aria-label="Contact">
        <div className="page-about__hr" />
        <div className="page-about__footer-row">
          <div>{PORTFOLIO.footerCredit}</div>

          <div className="page-about__footer-links">
            <a
              href={`mailto:${PORTFOLIO.contact.email}`}
              className="page-about__footer-link"
            >
              <MailIcon />
              EMAIL
              <ArrowIcon />
            </a>

            <a
              href={`tel:${PORTFOLIO.contact.phone.replace(/\s+/g, '')}`}
              className="page-about__footer-link"
            >
              <PhoneIcon />
              {PORTFOLIO.contact.phone}
              <ArrowIcon />
            </a>

            <a
              href={PORTFOLIO.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="page-about__footer-link"
            >
              <LinkedInIcon />
              LINKEDIN
              <ArrowIcon />
            </a>

            <a
              href={PORTFOLIO.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="page-about__footer-link"
            >
              <InstagramIcon />
              INSTAGRAM
              <ArrowIcon />
            </a>

            <a
              href={PORTFOLIO.contact.resumeUrl}
              download="Bhavishya-Mangal-CV.pdf"
              className="page-about__footer-link"
            >
              <DownloadIcon />
              {PORTFOLIO.contact.resumeLabel}
              <ArrowIcon />
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
};
