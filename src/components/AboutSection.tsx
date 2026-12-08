import { ABOUT_MEDIA } from '../config/siteConfig';

interface Amenity {
  label: string;
  icon: React.ReactNode;
}

const AMENITIES: Amenity[] = [
  {
    label: 'Free Wi-Fi',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M1.42 9a16 16 0 0 1 21.16 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <circle cx="12" cy="20" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: 'Key-access controlled security',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
        <circle cx="7.5" cy="15.5" r="4.5" />
        <path d="m21 2-9.6 9.6" />
        <path d="m15.5 7.5 3 3L22 7l-3-3" />
      </svg>
    ),
  },
  {
    label: 'Off-campus living',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    label: 'Student homes',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
        <path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
        <path d="M9 22V12h6v10" />
      </svg>
    ),
  },
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 reveal-section py-16 sm:py-20 bg-white border-y border-[#E8A317]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="md:col-span-6">
            <h2 className="font-display text-3xl sm:text-4xl text-[#0E5A1E] tracking-tight">
              About Lebakeng
            </h2>
            <div className="mt-3 h-1 w-20 rounded-full bg-[#F5C518]" aria-hidden="true" />

            <p className="mt-5 text-base sm:text-lg text-[#1A2A1A] font-semibold leading-relaxed">
              Lebakeng Rooms / Guesthouse is a student accommodation and guesthouse option in Phuthaditjhaba, near the UFS Qwaqwa campus.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {AMENITIES.map((amenity) => (
                <div
                  key={amenity.label}
                  className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#FFFDF5] border border-[#E8A317]/30 shadow-[0_2px_10px_rgba(14,90,30,0.05)]"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#0E5A1E] text-[#F5C518] flex items-center justify-center shrink-0">
                    {amenity.icon}
                  </span>
                  <span className="font-bold text-sm sm:text-base text-[#1A2A1A] leading-snug">
                    {amenity.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="rounded-[20px] overflow-hidden border border-[#E8A317]/35 shadow-[0_12px_34px_rgba(14,90,30,0.1)] bg-[#FFFDF5]">
              <img
                src={ABOUT_MEDIA.src}
                alt={ABOUT_MEDIA.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
