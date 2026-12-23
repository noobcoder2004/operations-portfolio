import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArchiveEntry, PORTFOLIO } from '../data/portfolioData';
import { ArrowIcon } from '../components/ArrowIcon';
import { Lightbox, LightboxItem } from '../components/Lightbox';

interface ArchivePageProps {
  onNavigate?: (path: string) => void;
}

export const ArchivePage: React.FC<ArchivePageProps> = ({ onNavigate }) => {
  const [hoveredEntry, setHoveredEntry] = useState<ArchiveEntry | null>(null);
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const titleRef = useRef<HTMLSpanElement | null>(null);
  const tableRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);

  const targetPosRef = useRef({ x: 0, y: 0 });
  const currentPosRef = useRef({ x: 0, y: 0 });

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
      tableRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' },
      0.24
    );
  }, []);

  useEffect(() => {
    let initialized = false;
    const handleMouseMove = (e: MouseEvent) => {
      targetPosRef.current = { x: e.clientX, y: e.clientY };
      if (!initialized) {
        currentPosRef.current = { x: e.clientX, y: e.clientY };
        initialized = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let rafId = 0;
    const tick = () => {
      currentPosRef.current.x +=
        (targetPosRef.current.x - currentPosRef.current.x) * 0.1;
      currentPosRef.current.y +=
        (targetPosRef.current.y - currentPosRef.current.y) * 0.1;

      if (previewRef.current) {
        previewRef.current.style.left = `${currentPosRef.current.x.toFixed(1)}px`;
        previewRef.current.style.top = `${currentPosRef.current.y.toFixed(1)}px`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleEntryClick = (entry: ArchiveEntry) => {
    if (entry.route && onNavigate) {
      setHoveredEntry(null);
      onNavigate(entry.route);
      return;
    }
    if (entry.lightboxItems && entry.lightboxItems.length > 0) {
      setHoveredEntry(null);
      setLightboxItems(
        entry.lightboxItems.map((m) => ({
          src: m.src,
          alt: m.alt,
          caption: m.caption,
          type: m.type ?? 'image',
        }))
      );
      setLightboxIndex(0);
    }
  };

  return (
    <section className="page-archive" aria-label="Archive">
      <h1 className="page-archive__title">
        <span className="b-line">
          <span className="b-line-item" ref={titleRef}>
            ARCHIVE
          </span>
        </span>
      </h1>

      <div ref={tableRef} className="page-archive__table">
        <div className="page-archive__head">
          <div>DATE</div>
          <div>ORGANISATION</div>
          <div>NAME</div>
        </div>

        <div className="page-archive__body">
          {PORTFOLIO.archive.map((group) => (
            <div className="page-archive__year-row" key={group.year}>
              <div className="page-archive__year">{group.year}</div>

              <div className="page-archive__entries">
                {group.entries.map((entry) => {
                  const isInteractive = Boolean(
                    entry.route ||
                      entry.url ||
                      (entry.lightboxItems && entry.lightboxItems.length > 0)
                  );
                  const content = (
                    <>
                      <div className="page-archive__entry-org">
                        {entry.organisation}
                      </div>
                      <div className="page-archive__entry-name">
                        <span>{entry.name}</span>
                        <span className="page-archive__entry-meta">
                          <span className="page-archive__entry-cat">
                            [{entry.category}]
                          </span>
                          {isInteractive && (
                            <ArrowIcon className="page-archive__entry-arrow" />
                          )}
                        </span>
                      </div>
                    </>
                  );

                  if (entry.url) {
                    return (
                      <a
                        key={entry.id}
                        href={entry.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="page-archive__entry-row"
                        onMouseEnter={() =>
                          entry.previewImage && setHoveredEntry(entry)
                        }
                        onMouseLeave={() => setHoveredEntry(null)}
                      >
                        {content}
                      </a>
                    );
                  }

                  if (isInteractive) {
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        className="page-archive__entry-row page-archive__entry-btn"
                        onClick={() => handleEntryClick(entry)}
                        onMouseEnter={() =>
                          entry.previewImage && setHoveredEntry(entry)
                        }
                        onMouseLeave={() => setHoveredEntry(null)}
                      >
                        {content}
                      </button>
                    );
                  }

                  return (
                    <div
                      key={entry.id}
                      className="page-archive__entry-row page-archive__entry-row--static"
                    >
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        ref={previewRef}
        id="archive-preview"
        className={`page-archive__preview${hoveredEntry ? ' visible' : ''}`}
        aria-hidden="true"
      >
        {hoveredEntry && (
          <img src={hoveredEntry.previewImage} alt={hoveredEntry.name} />
        )}
      </div>

      <Lightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
};
