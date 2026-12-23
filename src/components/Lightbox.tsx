import React, { useEffect } from 'react';

export interface LightboxItem {
  src: string;
  alt: string;
  caption?: string;
  type?: 'image' | 'video';
}

interface LightboxProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) return null;

  const item = items[activeIndex];
  const countText = `${String(activeIndex + 1).padStart(2, '0')} / ${String(
    items.length
  ).padStart(2, '0')}`;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      onClick={onClose}
    >
      <div className="lightbox__bar" onClick={(e) => e.stopPropagation()}>
        <span className="lightbox__counter">{countText}</span>
        <button
          type="button"
          className="lightbox__close"
          onClick={onClose}
          aria-label="Close viewer"
        >
          CLOSE ✕
        </button>
      </div>

      <div
        className="lightbox__stage"
        onClick={(e) => e.stopPropagation()}
      >
        {items.length > 1 && (
          <button
            type="button"
            className="lightbox__arrow lightbox__arrow--prev"
            onClick={() =>
              onChangeIndex((activeIndex - 1 + items.length) % items.length)
            }
            aria-label="Previous item"
          >
            ←
          </button>
        )}

        <div className="lightbox__media">
          {item.type === 'video' ? (
            <video
              key={item.src}
              src={item.src}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="lightbox__video"
            />
          ) : (
            <img
              key={item.src}
              src={item.src}
              alt={item.alt}
              className="lightbox__img"
            />
          )}
        </div>

        {items.length > 1 && (
          <button
            type="button"
            className="lightbox__arrow lightbox__arrow--next"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next item"
          >
            →
          </button>
        )}
      </div>

      {item.caption && (
        <div className="lightbox__caption" onClick={(e) => e.stopPropagation()}>
          {item.caption}
        </div>
      )}
    </div>
  );
};
