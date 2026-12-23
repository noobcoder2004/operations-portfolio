import React, { useEffect, useState } from 'react';
import { MEDIA_CONFIG } from '../data/mediaConfig';

/**
 * Reusable fixed background layer matching the exact Homepage animated GIF,
 * static fallback (loading / error / prefers-reduced-motion), and dark scrim.
 */
export const AmbientBackground: React.FC = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [bgFailed, setBgFailed] = useState(false);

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

  return (
    <div className="ambient-bg" aria-hidden="true">
      <img
        src={
          prefersReducedMotion || bgFailed
            ? MEDIA_CONFIG.background.fallback
            : MEDIA_CONFIG.background.gif
        }
        alt=""
        className="page-index__bg-media"
        decoding="async"
        onError={() => setBgFailed(true)}
      />
      <div className="page-index__bg-overlay" />
    </div>
  );
};
