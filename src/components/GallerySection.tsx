import { useState } from 'react';
import {
  CONFIG,
  GALLERY_BY_GROUP,
  STAY_OPTIONS,
  type GalleryPhoto,
  type StayKey,
} from '../config/siteConfig';
import { buildWhatsAppUrl, formatStayWhatsAppMessage } from '../utils/booking';

interface GallerySectionProps {
  onOpenLightbox: (photos: GalleryPhoto[], index: number, groupTitle: string) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  const [activeGroup, setActiveGroup] = useState<StayKey>('picnic');

  const activeOption = STAY_OPTIONS.find((item) => item.key === activeGroup) ?? STAY_OPTIONS[0];
  const photos = GALLERY_BY_GROUP[activeGroup] ?? [];
  const whatsappHref = buildWhatsAppUrl(
    CONFIG.whatsapp,
    formatStayWhatsAppMessage(activeOption.title, activeOption.priceLine),
  );

  return (
    <section id="gallery" className="scroll-mt-20 reveal-section py-16 sm:py-20 bg-[#FFFDF5] border-t border-[#E8A317]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl text-[#0E5A1E] tracking-tight">
            Gallery
          </h2>
          <div className="mt-3 mx-auto h-1 w-20 rounded-full bg-[#F5C518]" aria-hidden="true" />
        </div>

        <div
          role="tablist"
          aria-label="Gallery categories"
          className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-4 max-w-xl mx-auto"
        >
          {STAY_OPTIONS.map((option) => {
            const isSelected = option.key === activeGroup;
            return (
              <button
                key={option.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveGroup(option.key)}
                className={`py-3.5 px-3 sm:px-6 rounded-2xl font-extrabold text-sm sm:text-base whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5A1E] ${
                  isSelected
                    ? 'bg-[#0E5A1E] text-white shadow-[0_6px_18px_rgba(14,90,30,0.22)] border-2 border-[#F5C518]'
                    : 'bg-white text-[#1A2A1A] hover:bg-[#0E5A1E]/5 border border-[#E8A317]/35 shadow-sm'
                }`}
              >
                {option.selectorLabel}
              </button>
            );
          })}
        </div>

        <div key={activeGroup} className="gallery-fade mt-8">
          {photos.length === 0 ? (
            <div className="bg-white rounded-[20px] border border-[#E8A317]/30 p-12 text-center shadow-sm">
              <p className="font-bold text-lg text-[#0E5A1E]">Photos coming soon</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5">
              {photos.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => onOpenLightbox(photos, index, activeOption.selectorLabel)}
                  aria-label={`View ${activeOption.selectorLabel} photo ${index + 1} of ${photos.length}`}
                  className="group relative aspect-[4/5] w-full rounded-[18px] overflow-hidden bg-white border border-[#E8A317]/25 shadow-[0_6px_20px_rgba(14,90,30,0.07)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5A1E]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                  />
                </button>
              ))}
            </div>
          )}

          <div className="mt-8 bg-white rounded-[20px] border border-[#E8A317]/30 shadow-[0_6px_22px_rgba(14,90,30,0.06)] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <p className="text-sm font-bold text-[#1A2A1A]/70">{activeOption.title}</p>
              <p className="font-display text-xl sm:text-2xl text-[#0E5A1E] tabular-nums mt-0.5">
                {activeOption.priceLine}
              </p>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-[#2FA93C] hover:bg-[#0E5A1E] text-white font-extrabold text-sm sm:text-base whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5A1E]"
            >
              Book on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
