import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { preloadImages } from '../lib/motion';

interface LoaderProps {
  assetUrls: string[];
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ assetUrls, onComplete }) => {
  const [displayCount, setDisplayCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const progressObj = { value: 0 };
    let cancelled = false;

    const updateValue = (target: number) => {
      gsap.to(progressObj, {
        value: target,
        duration: 0.45,
        ease: 'power2.out',
        onUpdate: () => {
          if (!cancelled) {
            setDisplayCount(Math.min(100, Math.round(progressObj.value)));
          }
        },
      });
    };

    const startTime = performance.now();

    preloadImages(assetUrls, (pct) => {
      updateValue(pct);
    }).then(() => {
      // Ensure loader feels deliberate and editorial just like reference (~1.0–1.3s)
      const elapsed = performance.now() - startTime;
      const wait = Math.max(0, 950 - elapsed);

      window.setTimeout(() => {
        if (cancelled) return;
        gsap.to(progressObj, {
          value: 100,
          duration: 0.35,
          ease: 'power2.out',
          onUpdate: () => {
            if (!cancelled) {
              setDisplayCount(Math.min(100, Math.round(progressObj.value)));
            }
          },
          onComplete: () => {
            if (cancelled) return;
            window.setTimeout(() => {
              if (!cancelled) {
                setIsLoaded(true);
                onComplete();
              }
            }, 180);
          },
        });
      }, wait);
    });

    return () => {
      cancelled = true;
      gsap.killTweensOf(progressObj);
    };
  }, [assetUrls, onComplete]);

  const padded = String(displayCount).padStart(3, '0');

  return (
    <div
      id="loader"
      className={`loader${isLoaded ? ' loaded' : ''}`}
      aria-hidden={isLoaded}
    >
      <div className="loader__text">LOADING</div>
      <div className="loader__num" id="l-num" aria-label={`${displayCount}%`}>
        <span className="loader__digit">{padded[0]}</span>
        <span className="loader__digit">{padded[1]}</span>
        <span className="loader__digit">{padded[2]}</span>
      </div>
    </div>
  );
};
