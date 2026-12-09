import { CONFIG, HERO_MEDIA } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/booking';

export function HeroSection() {
  const whatsappHref = buildWhatsAppUrl(
    CONFIG.whatsapp,
    'Hello Lebakeng Guesthouse, I would like to ask about booking a room or session.',
  );

  return (
    <section
      id="home"
      className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-center overflow-hidden"
    >
      <img
        src={HERO_MEDIA.src}
        alt={HERO_MEDIA.alt}
        fetchPriority="high"
        className="hero-bg-zoom absolute inset-0 w-full h-full object-cover object-left md:object-center"
      />

      <div className="relative z-10 w-full pl-14 pr-4 sm:pl-20 sm:pr-8 lg:pr-12 py-14 sm:py-20 flex justify-end">
        <div className="w-full max-w-sm sm:max-w-md text-right">
          <h1
            className="font-display uppercase tracking-tight leading-[1.02] text-white text-[clamp(1.75rem,3.6vw,2.85rem)]"
            style={{
              textShadow:
                '0 3px 16px rgba(14, 90, 30, 0.9), 0 2px 8px rgba(0, 0, 0, 0.95), 0 1px 2px rgba(0, 0, 0, 1)',
            }}
          >
            LEBAKENG <span className="block text-[#F5C518]">GUESTHOUSE</span>
          </h1>

          <div className="mt-4 flex justify-end">
            <span
              className="inline-block h-1 w-24 rounded-full bg-[#F5C518] shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
              aria-hidden="true"
            />
          </div>

          <p
            className="font-tagline mt-4 text-2xl sm:text-3xl text-[#F5C518] tracking-wide"
            style={{
              textShadow:
                '0 2px 14px rgba(14, 90, 30, 0.92), 0 2px 8px rgba(0, 0, 0, 0.95), 0 1px 3px rgba(0, 0, 0, 1)',
            }}
          >
            {CONFIG.tagline}
          </p>

          <p
            className="mt-3.5 text-base sm:text-lg text-white font-bold max-w-md ml-auto leading-relaxed"
            style={{
              textShadow:
                '0 2px 14px rgba(0, 0, 0, 0.96), 0 0 8px rgba(0, 0, 0, 0.94), 0 1px 3px rgba(0, 0, 0, 1)',
            }}
          >
            Student accommodation, picnic and chilling sessions, and overnight stays in Phuthaditjhaba.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 justify-end">
            <a
              href="#stay"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-2xl bg-[#F5C518] hover:bg-[#E8A317] text-[#1A2A1A] font-extrabold text-sm sm:text-base whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              See prices
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#2FA93C] hover:bg-[#0E5A1E] text-white font-extrabold text-sm sm:text-base whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,0.28)] border border-white/25 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
