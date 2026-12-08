import { HAPPY_GUESTS, type GalleryPhoto } from '../config/siteConfig';

interface HappyGuestsSectionProps {
  onOpenLightbox: (photos: GalleryPhoto[], index: number, groupTitle: string) => void;
}

export function HappyGuestsSection({ onOpenLightbox }: HappyGuestsSectionProps) {
  if (HAPPY_GUESTS.length === 0) {
    return null;
  }

  return (
    <section
      id="happy-guests"
      className="scroll-mt-20 reveal-section py-16 sm:py-20 bg-white border-t border-[#E8A317]/20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl text-[#0E5A1E] tracking-tight">
            Happy Guests
          </h2>
          <div className="mt-3 mx-auto h-1 w-20 rounded-full bg-[#F5C518]" aria-hidden="true" />
          <p className="mt-4 text-base sm:text-lg text-[#1A2A1A]/80 font-semibold">
            Moments shared by our guests at Lebakeng.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {HAPPY_GUESTS.map((photo, index) => (
            <figure key={photo.src} className="flex flex-col">
              <button
                type="button"
                onClick={() => onOpenLightbox(HAPPY_GUESTS, index, 'Happy Guests')}
                aria-label={`View Happy Guests photo ${index + 1} of ${HAPPY_GUESTS.length}`}
                className="group relative aspect-[4/5] w-full rounded-[18px] overflow-hidden bg-[#FFFDF5] border border-[#E8A317]/30 shadow-[0_6px_20px_rgba(14,90,30,0.07)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5A1E]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                />
              </button>
              {photo.caption && (
                <figcaption className="mt-2 px-1 text-sm font-semibold text-[#1A2A1A]/85 text-center">
                  {photo.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
