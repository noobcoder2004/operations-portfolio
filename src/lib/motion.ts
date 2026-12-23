import gsap from 'gsap';

/**
 * Shared cubic-bezier timing curve matching 2022.kenyzachelin.com exactly:
 * cubic-bezier(.34, .52, 0, 1)
 */
export const REF_EASE = 'power4.out';
export const REF_EASE_SLOW = 'expo.out';

let isTransitioning = false;

/**
 * Preload an array of image URLs and report progress 0..100
 */
export function preloadImages(
  urls: string[],
  onProgress: (percent: number) => void
): Promise<void> {
  const uniqueUrls = Array.from(new Set(urls.filter(Boolean)));
  if (uniqueUrls.length === 0) {
    onProgress(100);
    return Promise.resolve();
  }

  let loaded = 0;
  const total = uniqueUrls.length;

  return new Promise((resolve) => {
    const safetyTimer = window.setTimeout(() => {
      onProgress(100);
      resolve();
    }, 3200);

    const markDone = () => {
      loaded += 1;
      onProgress(Math.round((loaded / total) * 100));
      if (loaded >= total) {
        window.clearTimeout(safetyTimer);
        resolve();
      }
    };

    uniqueUrls.forEach((src) => {
      const img = new Image();
      img.onload = markDone;
      img.onerror = markDone;
      img.src = src;
    });
  });
}

/**
 * Run Highway.js-inspired dark curtain wipe transition between pages.
 * Explicitly resets translate y:0 and toggles visibility to prevent stuck overlays.
 */
export function runRouteTransition(
  curtainEl: HTMLDivElement | null,
  onMidpoint: () => void
) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  if (!curtainEl || prefersReduced) {
    onMidpoint();
    return;
  }

  if (isTransitioning) {
    return;
  }

  isTransitioning = true;
  document.body.style.cursor = 'wait';
  gsap.killTweensOf(curtainEl);

  const cleanup = () => {
    gsap.set(curtainEl, { y: 0, yPercent: 100, visibility: 'hidden' });
    document.body.style.cursor = '';
    isTransitioning = false;
  };

  // Failsafe timer in case tab loses focus mid-tween
  const safety = window.setTimeout(cleanup, 1600);

  gsap.set(curtainEl, { y: 0, yPercent: 100, visibility: 'visible' });

  const tl = gsap.timeline({
    onComplete: () => {
      window.clearTimeout(safety);
      cleanup();
    },
  });

  tl.to(curtainEl, {
    y: 0,
    yPercent: 0,
    duration: 0.48,
    ease: 'power3.inOut',
  })
    .call(() => {
      onMidpoint();
    })
    .to(curtainEl, {
      y: 0,
      yPercent: -100,
      duration: 0.62,
      ease: 'power3.out',
      delay: 0.06,
    });
}
