import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PORTFOLIO, Project } from '../data/portfolioData';
import { ArrowIcon } from '../components/ArrowIcon';
import { Lightbox, LightboxItem } from '../components/Lightbox';

interface ProjectPageProps {
  project: Project;
  onClose: () => void;
  onNextProject: (slug: string) => void;
}

export const ProjectPage: React.FC<ProjectPageProps> = ({
  project,
  onClose,
  onNextProject,
}) => {
  const titleLines = project.title.split('\n');
  const isFeatured = project.id < PORTFOLIO.projects.length;
  const nextProject = isFeatured
    ? PORTFOLIO.projects[(project.id + 1) % PORTFOLIO.projects.length]
    : PORTFOLIO.projects[0];

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const leftRef = useRef<HTMLDivElement | null>(null);
  const titleLineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const plateRefs = useRef<(HTMLDivElement | null)[]>([]);

  const lightboxItems: LightboxItem[] = project.gallery.map((g) => ({
    src: g.src,
    alt: g.alt,
    caption: g.caption,
    type: g.type ?? 'image',
  }));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setLightboxIndex(null);

    const lines = titleLineRefs.current.filter(Boolean) as HTMLSpanElement[];
    const plates = plateRefs.current.filter(Boolean) as HTMLDivElement[];

    gsap.killTweensOf([...lines, ...plates, leftRef.current]);

    const tl = gsap.timeline();
    tl.fromTo(
      lines,
      { yPercent: 112 },
      { yPercent: 0, duration: 0.9, stagger: 0.07, ease: 'expo.out' },
      0.08
    );

    tl.fromTo(
      plates,
      { clipPath: 'inset(12% 0% 100% 0%)', y: 36 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        y: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: 'expo.out',
      },
      0.16
    );
  }, [project.slug]);

  return (
    <article
      className="page-project"
      data-darker-color={project.darkerColor}
      style={
        {
          color: project.isLight ? '#111111' : '#F2F0E9',
          '--case-base': project.darkerColor,
        } as React.CSSProperties
      }
    >
      {/* Single Stationary Organic Liquid-Mesh Gradient Layer (zero grain, zero image effects) */}
      <div className="page-project__bg" aria-hidden="true">
        <div className="page-project__bg-mesh">
          <span className="page-project__blob page-project__blob--crest" />
          <span className="page-project__blob page-project__blob--ribbon" />
          <span className="page-project__blob page-project__blob--pool" />
          <span className="page-project__blob page-project__blob--anchor" />
        </div>
        <div className="page-project__bg-vignette" />
      </div>

      <nav className="page-project__nav" aria-label="Case study controls">
        <button
          type="button"
          className="page-project__nav-btn"
          onClick={onClose}
        >
          CLOSE
        </button>
        <button
          type="button"
          className="page-project__nav-btn"
          onClick={() => onNextProject(nextProject.slug)}
        >
          {isFeatured ? 'NEXT PROJECT' : 'FEATURED WORK'}
        </button>
      </nav>

      <div className="page-project__layout">
        <aside ref={leftRef} className="page-project__left">
          <h1
            className="page-project__title"
            style={{ color: project.accentColor }}
          >
            {titleLines.map((line, i) => (
              <span className="b-line" key={`${project.slug}-dt-${i}`}>
                <span
                  className="b-line-item"
                  ref={(el) => {
                    titleLineRefs.current[i] = el;
                  }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div className="page-project__info">
            <div>
              <div
                className="page-project__meta-label"
                style={{ color: project.accentColor }}
              >
                TYPE
              </div>
              <div className="page-project__meta-value">{project.category}</div>
            </div>

            <div>
              <div
                className="page-project__meta-label"
                style={{ color: project.accentColor }}
              >
                COMPLETED
              </div>
              <div className="page-project__meta-value">{project.year}</div>
            </div>

            <div>
              <div
                className="page-project__meta-label"
                style={{ color: project.accentColor }}
              >
                CLIENT
              </div>
              <div className="page-project__meta-value">
                {project.organisation}
              </div>
            </div>
          </div>

          <div className="page-project__overview">
            <div
              className="page-project__meta-label"
              style={{ color: project.accentColor }}
            >
              OVERVIEW
            </div>
            <p className="page-project__overview-text">{project.overview}</p>
          </div>

          {project.externalLink && (
            <div className="page-project__link">
              <a
                href={project.externalLink.url}
                target={
                  project.externalLink.url.startsWith('http')
                    ? '_blank'
                    : undefined
                }
                rel={
                  project.externalLink.url.startsWith('http')
                    ? 'noopener noreferrer'
                    : undefined
                }
              >
                {project.externalLink.label}
                <ArrowIcon />
              </a>
            </div>
          )}
        </aside>

        <section className="page-project__right" aria-label="Case study details">
          {project.gallery.length > 0 &&
            project.gallery.map((item, idx) => (
              <div
                key={`${project.slug}-gal-${idx}`}
                ref={(el) => {
                  plateRefs.current[idx] = el;
                }}
              >
                <button
                  type="button"
                  className={`page-project__plate page-project__plate-btn${
                    item.fit === 'contain' ? ' page-project__plate--contain' : ''
                  }`}
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View larger: ${item.alt}`}
                >
                  {item.type === 'video' ? (
                    <video
                      src={item.src}
                      controls
                      preload="metadata"
                      playsInline
                      className="page-project__video"
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    <img src={item.src} alt={item.alt} loading="lazy" />
                  )}
                  {item.type !== 'video' && (
                    <span className="page-project__zoom-hint">EXPAND ↗</span>
                  )}
                </button>
                {item.caption && (
                  <p className="page-project__caption">{item.caption}</p>
                )}
              </div>
            ))}

          <div
            className={`page-project__notes${
              project.textLed ? ' page-project__notes--lead' : ''
            }`}
          >
            {project.scopeHighlights.map((row) => (
              <div key={row.label} className="page-project__note-row">
                <div
                  className="page-project__note-label"
                  style={{ color: project.accentColor }}
                >
                  {row.label}
                </div>
                <div className="page-project__note-detail">{row.detail}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Lightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </article>
  );
};
