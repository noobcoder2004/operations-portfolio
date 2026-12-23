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

export const SkillsPage: React.FC = () => {
  const titleRef = useRef<HTMLSpanElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    const tl = gsap.timeline();
    tl.fromTo(
      titleRef.current,
      { yPercent: 112 },
      { yPercent: 0, duration: 0.9, ease: 'expo.out' },
      0.08
    );

    tl.fromTo(
      contentRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      0.24
    );
  }, []);

  return (
    <section className="page-skills" aria-label="Skills and Capabilities">
      {/* Exact Homepage Animated Background Layer (reusable, continuous across scroll) */}
      <AmbientBackground />

      <div className="page-skills__hero">
        <h1 className="page-skills__title">
          <span className="b-line">
            <span className="b-line-item" ref={titleRef}>
              SKILLS
            </span>
          </span>
        </h1>
        <p className="page-skills__subtitle">
          {PORTFOLIO.skillsIntro}
        </p>
      </div>

      <div ref={contentRef} className="page-skills__grid">
        {PORTFOLIO.skillCategories.map((group, idx) => (
          <article className="skill-card" key={group.category}>
            <div className="skill-card__head">
              <span className="skill-card__index">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h2 className="skill-card__title">{group.category}</h2>
            </div>
            <p className="skill-card__desc">{group.summary}</p>
            <ul className="skill-card__list">
              {group.items.map((item) => (
                <li key={item} className="skill-card__item">
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="page-skills__languages">
        <span className="page-skills__lang-label">LANGUAGES</span>
        <div className="page-skills__lang-items">
          {PORTFOLIO.languages.map((lang) => (
            <span key={lang} className="page-skills__lang-pill">
              {lang}
            </span>
          ))}
        </div>
      </div>

      <footer className="page-about__footer" aria-label="Contact">
        <div className="page-about__hr" />
        <div className="page-about__footer-row">
          <div>{PORTFOLIO.footerCredit}</div>
          <div className="page-about__footer-links">
            <a href={`mailto:${PORTFOLIO.contact.email}`} className="page-about__footer-link">
              <MailIcon />
              EMAIL
              <ArrowIcon />
            </a>
            <a href={`tel:${PORTFOLIO.contact.phone.replace(/\s+/g, '')}`} className="page-about__footer-link">
              <PhoneIcon />
              {PORTFOLIO.contact.phone}
              <ArrowIcon />
            </a>
            <a href={PORTFOLIO.contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="page-about__footer-link">
              <LinkedInIcon />
              LINKEDIN
              <ArrowIcon />
            </a>
            <a href={PORTFOLIO.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="page-about__footer-link">
              <InstagramIcon />
              INSTAGRAM
              <ArrowIcon />
            </a>
            <a href={PORTFOLIO.contact.resumeUrl} download="Bhavishya-Mangal-CV.pdf" className="page-about__footer-link">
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
