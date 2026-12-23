import React, { useEffect, useRef, useState } from 'react';
import { MEDIA_CONFIG } from '../data/mediaConfig';

/**
 * Reusable fixed background layer using the single seamless H.264 faststart
 * MP4 loop (0.84 MB, converted from 60.12 MB background.gif), static fallback
 * (loading / error / prefers-reduced-motion), and exact dark scrim.
 */
export const AmbientBackground: React.FC = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [bgFailed, setBgFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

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

  useEffect(() => {
    if (prefersReducedMotion || bgFailed) return;
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    if (video.paused) {
      const p = video.play();
      if (p !== undefined) {
        p.catch(() => {
          // Autoplay blocked by browser policy — poster image remains visible
        });
      }
    }
  }, [prefersReducedMotion, bgFailed]);

  return (
    <div className="ambient-bg" aria-hidden="true">
      {prefersReducedMotion || bgFailed ? (
        <img
          src={MEDIA_CONFIG.background.fallback}
          alt=""
          className="page-index__bg-media"
          decoding="async"
        />
      ) : (
        <video
          ref={videoRef}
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
  );
};
