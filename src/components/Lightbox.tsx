import { useEffect, useRef } from 'react';
import type { GalleryPhoto } from '../config/siteConfig';
import { getNextIndex, getPrevIndex } from '../utils/booking';

interface LightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  groupTitle: string;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function Lightbox({
  photos,
  currentIndex,
  groupTitle,
  onClose,
  onSelectIndex,
}: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = currentIndex !== null && photos.length > 0;
  const activeIndex = isOpen ? Math.min(Math.max(currentIndex, 0), photos.length - 1) : 0;
  const activePhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onSelectIndex(getNextIndex(activeIndex, photos.length));
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex(getPrevIndex(activeIndex, photos.length));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onSelectIndex]);

  if (!isOpen || !activePhoto) return null;

  const handlePrev = () => {
    onSelectIndex(getPrevIndex(activeIndex, photos.length));
  };

  const handleNext = () => {
    onSelectIndex(getNextIndex(activeIndex, photos.length));
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${groupTitle} photo viewer`}
      className="fixed inset-0 z-50 bg-[#0B2210]/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="relative w-full max-w-4xl flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full flex items-center justify-between gap-4 mb-3 px-1">
          <p className="text-sm sm:text-base font-bold text-[#FFFDF5] tabular-nums">
            {groupTitle} · {activeIndex + 1} / {photos.length}
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="w-11 h-11 rounded-full bg-white text-[#1A2A1A] hover:bg-[#F5C518] font-extrabold text-lg flex items-center justify-center shadow-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C518]"
          >
            ✕
          </button>
        </div>

        <div className="relative w-full bg-[#1A2A1A] rounded-[20px] overflow-hidden border border-[#F5C518]/30 shadow-2xl flex items-center justify-center max-h-[75vh]">
          <img
            src={activePhoto.src}
            alt={activePhoto.alt}
            className="max-h-[75vh] w-auto max-w-full object-contain select-none"
          />

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 hover:bg-[#F5C518] text-[#1A2A1A] flex items-center justify-center shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C518]"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 hover:bg-[#F5C518] text-[#1A2A1A] flex items-center justify-center shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C518]"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </>
          )}
        </div>

        {activePhoto.caption && (
          <p className="mt-3 text-center text-sm sm:text-base text-[#FFFDF5] font-semibold px-4">
            {activePhoto.caption}
          </p>
        )}
      </div>
    </div>
  );
}
