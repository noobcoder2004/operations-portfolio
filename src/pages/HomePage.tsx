import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CollageCard, PORTFOLIO } from '../data/portfolioData';
import { MEDIA_CONFIG } from '../data/mediaConfig';

interface HomePageProps {
  initialIndex: number;
  loaderDone: boolean;
  onIndexChange: (index: number) => void;
  onOpenProject: (slug: string) => void;
}

const SLIDE_STEP_PX = 80; // 64px thumb + 16px gap

export const HomePage: React.FC<HomePageProps> = ({
  initialIndex,
  loaderDone,
  onIndexChange,
  onOpenProject,
}) => {
  const projects = PORTFOLIO.projects;
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [cycleTick, setCycleTick] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [bgFailed, setBgFailed] = useState(false);

  const isAnimatingRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const collageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleLineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const clientTextRef = useRef<HTMLDivElement | null>(null);
  const typeTextRef = useRef<HTMLDivElement | null>(null);
  const roleTagRef = useRef<HTMLDivElement | null>(null);

  // Smooth mouse parallax target & current values
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const mouseCurrentRef = useRef({ x: 0, y: 0 });

  const activeProject = projects[activeIndex];
  const titleLines = activeProject.title.split('\n');

  // Switch active project with editorial clip-wipe & vertical masked title reveal
  const goToIndex = useCallback(
    (nextIndex: number) => {
      const clamped = (nextIndex + projects.length) % projects.length;
      if (clamped === activeIndex || isAnimatingRef.current) return;

      isAnimatingRef.current = true;
      const direction = nextIndex > activeIndex ? 1 : -1;

      const cards = collageRefs.current.filter(Boolean) as HTMLDivElement[];
      const lines = titleLineRefs.current.filter(Boolean) as HTMLSpanElement[];

      // Phase 1: Exit animation (clip cards + slide title lines out)
      const tlOut = gsap.timeline({
        onComplete: () => {
          setActiveIndex(clamped);
          onIndexChange(clamped);
          setCycleTick(0);
        },
      });

      tlOut.to(
        lines,
        {
          yPercent: direction > 0 ? -115 : 115,
          duration: 0.42,
          stagger: 0.04,
          ease: 'power3.in',
        },
        0
      );

      tlOut.to(
        cards,
        {
          clipPath:
            direction > 0
              ? 'inset(0% 0% 100% 0%)'
              : 'inset(100% 0% 0% 0%)',
          scale: 0.95,
          duration: 0.48,
          stagger: 0.035,
          ease: 'power3.inOut',
        },
        0
      );

      tlOut.to(
        [ctaRef.current, clientTextRef.current, typeTextRef.current],
        {
          opacity: 0,
          y: direction > 0 ? -8 : 8,
          duration: 0.28,
          ease: 'power2.in',
        },
        0
      );
    },
    [activeIndex, onIndexChange, projects.length]
  );

  // Phase 2: Enter animation whenever activeIndex updates or loader completes
  useEffect(() => {
    if (!loaderDone) return;

    const cards = collageRefs.current.filter(Boolean) as HTMLDivElement[];
    const lines = titleLineRefs.current.filter(Boolean) as HTMLSpanElement[];

    gsap.killTweensOf([...cards, ...lines, ctaRef.current, clientTextRef.current, typeTextRef.current, roleTagRef.current]);

    const tlIn = gsap.timeline({
      onComplete: () => {
        isAnimatingRef.current = false;
      },
    });

    tlIn.fromTo(
      cards,
      {
        clipPath: 'inset(100% 0% 0% 0%)',
        scale: 1.06,
      },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        scale: 1,
        duration: 0.95,
        stagger: 0.06,
        ease: 'expo.out',
      },
      0.04
    );

    tlIn.fromTo(
      lines,
      { yPercent: 112 },
      {
        yPercent: 0,
        duration: 0.85,
        stagger: 0.06,
        ease: 'expo.out',
      },
      0.12
    );

    tlIn.fromTo(
      [roleTagRef.current, ctaRef.current, clientTextRef.current, typeTextRef.current],
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.04,
        ease: 'power3.out',
      },
      0.24
    );
  }, [activeIndex, loaderDone]);

  // Keep reduced-motion preference in sync so background falls back cleanly to a static image
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    setPrefersReducedMotion(mq.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  // Ensure silent autoplay starts once without restarting on slide changes
  useEffect(() => {
    if (prefersReducedMotion || bgFailed) return;
    const video = bgVideoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    if (video.paused) {
      const p = video.play();
      if (p !== undefined) {
        p.catch(() => {
          // Autoplay blocked by browser policy — static poster stays visible
        });
      }
    }
  }, [prefersReducedMotion, bgFailed]);

  // Subtle ambient image alternation inside the floating preview cards (like ref_vd.mp4 00:00–00:06)
  useEffect(() => {
    if (!loaderDone) return;
    const interval = window.setInterval(() => {
      setCycleTick((prev) => (prev + 1) % 2);
    }, 3600);
    return () => window.clearInterval(interval);
  }, [loaderDone, activeIndex]);

  // Smooth cursor-reactive parallax lerp loop for the 4 depth-layered cards
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseTargetRef.current = { x: nx, y: ny };
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let rafId = 0;
    const depths = [
      { x: -16, y: -12 },
      { x: -28, y: -20 },
      { x: 18, y: 14 },
      { x: 30, y: 22 },
    ];

    const animate = () => {
      mouseCurrentRef.current.x +=
        (mouseTargetRef.current.x - mouseCurrentRef.current.x) * 0.07;
      mouseCurrentRef.current.y +=
        (mouseTargetRef.current.y - mouseCurrentRef.current.y) * 0.07;

      collageRefs.current.forEach((el, idx) => {
        if (!el) return;
        const d = depths[idx] || { x: 12, y: 12 };
        const tx = mouseCurrentRef.current.x * d.x;
        const ty = mouseCurrentRef.current.y * d.y;
        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      });

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Desktop wheel & keyboard horizontal project switching
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 18 && Math.abs(e.deltaX) < 18) return;
      if (isAnimatingRef.current) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (delta > 0) {
        goToIndex(activeIndex + 1);
      } else {
        goToIndex(activeIndex - 1);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        goToIndex(activeIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        goToIndex(activeIndex - 1);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, goToIndex]);

  // Mobile touch swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0].clientY;
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const dx = touchStartXRef.current - e.changedTouches[0].clientX;
    const dy = touchStartYRef.current - e.changedTouches[0].clientY;
    if (Math.abs(dx) > 40 || Math.abs(dy) > 50) {
      if (Math.abs(dx) >= Math.abs(dy)) {
        goToIndex(activeIndex + (dx > 0 ? 1 : -1));
      } else {
        goToIndex(activeIndex + (dy > 0 ? 1 : -1));
      }
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  const renderCardContent = (card: CollageCard, slotIdx: number) => {
    const collageList = activeProject.collageCards ?? [];
    const altCard = collageList[(slotIdx + 2) % 4];
    const shouldSwap = cycleTick === 1 && (slotIdx === 0 || slotIdx === 2) && altCard;
    const activeSrc = shouldSwap ? altCard.src : card.src;

    if (card.variant === 'editorial-light' || card.variant === 'editorial-dark') {
      const isDark = card.variant === 'editorial-dark';
      return (
        <div
          className={`collage-card__editorial${
            isDark ? ' collage-card__editorial--dark' : ''
          }`}
        >
          <div className="collage-card__editorial-copy">
            <span
              className="collage-card__eyebrow"
              style={{ color: isDark ? activeProject.accentColor : undefined }}
            >
              {card.eyebrow}
            </span>
            <p className="collage-card__headline">{card.headline}</p>
          </div>
          <div className="collage-card__editorial-photo">
            <img src={activeSrc} alt={card.alt} loading="lazy" />
          </div>
        </div>
      );
    }

    return (
      <img
        src={activeSrc}
        alt={card.alt}
        className="collage-card__img"
        loading="lazy"
      />
    );
  };

  // Keep active thumbnail visible inside mobile 224px slider viewport
  const mobileOffset =
    typeof window !== 'undefined' && window.innerWidth <= 992
      ? -Math.max(0, Math.min(projects.length - 3, activeIndex - 1)) * SLIDE_STEP_PX
      : 0;

  return (
    <section
      className="page-index"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Project Showcase"
    >
      {/* Single Shared Seamless H.264 MP4 Background Layer (static fallback on error or reduced motion) */}
      <div className="page-index__bg" aria-hidden="true">
        {prefersReducedMotion || bgFailed ? (
          <img
            src={MEDIA_CONFIG.background.fallback}
            alt=""
            className="page-index__bg-media"
            decoding="async"
          />
        ) : (
          <video
            ref={bgVideoRef}
            className="page-index__bg-media"
            src={MEDIA_CONFIG.background.video}
            poster={MEDIA_CONFIG.background.fallback}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            onError={() => setBgFailed(true)}
          />
        )}
        <div className="page-index__bg-overlay" />
      </div>

      {/* 4 Staggered Overlapping Floating Preview Cards positioned cleanly in upper band */}
      <div className="collage-stage" aria-hidden="true">
        {(activeProject.collageCards ?? []).map((card, slotIdx) => (
          <div
            key={`${activeProject.slug}-slot-${slotIdx}`}
            ref={(el) => {
              collageRefs.current[slotIdx] = el;
            }}
            className={`collage-card collage-card--slot-${slotIdx}`}
          >
            <div className="collage-card__media">
              {renderCardContent(card, slotIdx)}
            </div>
          </div>
        ))}
      </div>

      {/* Clear Center Foreground Text Block — zero image overlap across screen sizes */}
      <div className="page-index__center">
        <div ref={roleTagRef} className="page-index__role-tag">
          {PORTFOLIO.professionalTitle}
        </div>

        <div
          className="page-index__title-wrap"
          onClick={() => onOpenProject(activeProject.slug)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenProject(activeProject.slug);
            }
          }}
        >
          <h1
            className="page-index__section-title"
            style={{ color: activeProject.accentColor }}
          >
            {titleLines.map((line, i) => (
              <span className="b-line" key={`${activeProject.slug}-line-${i}`}>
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
        </div>

        <p className="page-index__short-intro">
          {activeProject.shortDescription}
        </p>

        <div ref={ctaRef} className="page-index__section-link">
          <button
            type="button"
            className="page-index__cta"
            onClick={() => onOpenProject(activeProject.slug)}
          >
            READ THE CASE
          </button>
        </div>
      </div>

      {/* Bottom Info Row (CLIENT left | TYPE right) */}
      <div className="page-index__section-info">
        <div className="page-index__info-block">
          <div
            className="page-index__section-info-label"
            style={{ color: activeProject.accentColor }}
          >
            CLIENT
          </div>
          <div ref={clientTextRef} className="page-index__section-info-text">
            {activeProject.organisation}
          </div>
        </div>

        <div className="page-index__info-block page-index__info-block--right">
          <div
            className="page-index__section-info-label"
            style={{ color: activeProject.accentColor }}
          >
            TYPE
          </div>
          <div ref={typeTextRef} className="page-index__section-info-text">
            {activeProject.category}
          </div>
        </div>
      </div>

      {/* Bottom Centered 6-Thumbnail Slider with Signature White Frame */}
      <div className="page-index__slider" role="tablist" aria-label="Select project">
        <button
          type="button"
          className="page-index__mobile-arrows"
          onClick={() => goToIndex(activeIndex - 1)}
          aria-label="Previous project"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>

        <div className="page-index__slider-viewport">
          <div
            className="page-index__slider-track"
            style={{
              transform: mobileOffset ? `translateX(${mobileOffset}px)` : undefined,
              transition: 'transform 0.9s cubic-bezier(0.34, 0.52, 0, 1)',
            }}
          >
            <span
              className="page-index__slider-bar"
              style={{
                transform: `translateY(-50%) translateX(${activeIndex * SLIDE_STEP_PX}px)`,
              }}
              aria-hidden="true"
            />
            {projects.map((proj, idx) => (
              <button
                key={proj.slug}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`${idx + 1}. ${proj.plainTitle}`}
                className={`page-index__slider-slide${idx === activeIndex ? ' active' : ''}`}
                onClick={() => goToIndex(idx)}
              >
                <img src={proj.thumbnail} alt={proj.plainTitle} />
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="page-index__mobile-arrows"
          onClick={() => goToIndex(activeIndex + 1)}
          aria-label="Next project"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>
    </section>
  );
};
