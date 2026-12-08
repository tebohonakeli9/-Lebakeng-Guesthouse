import { CONFIG, LOGO_MEDIA } from '../config/siteConfig';
import { buildPhoneHref, buildWhatsAppUrl } from '../utils/booking';

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    CONFIG.whatsapp,
    'Hello Lebakeng Guesthouse, I would like to enquire about a booking.',
  );
  const phoneHref = buildPhoneHref(CONFIG.phone);

  return (
    <footer className="bg-[#0E5A1E] text-white border-t-4 border-[#F5C518]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-20 sm:pb-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-md">
            <img
              src={LOGO_MEDIA.src}
              alt={LOGO_MEDIA.alt}
              loading="lazy"
              decoding="async"
              className="h-14 w-auto object-contain"
            />
            <p className="font-tagline mt-3 text-lg text-[#F5C518]">
              {CONFIG.tagline}
            </p>
            <p className="mt-2 text-sm text-white/90 font-semibold">
              {CONFIG.address}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-[#2FA93C] hover:bg-[#F5C518] hover:text-[#1A2A1A] text-white font-extrabold text-sm whitespace-nowrap transition-colors duration-150"
            >
              WhatsApp {CONFIG.whatsappDisplay}
            </a>
            <a
              href={phoneHref}
              className="px-4 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 text-white font-extrabold text-sm whitespace-nowrap transition-colors duration-150"
            >
              Call {CONFIG.phone}
            </a>
            {CONFIG.tiktok && (
              <a
                href={CONFIG.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 text-white font-extrabold text-sm whitespace-nowrap transition-colors duration-150"
              >
                TikTok
              </a>
            )}
            {CONFIG.facebook && (
              <a
                href={CONFIG.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 text-white font-extrabold text-sm whitespace-nowrap transition-colors duration-150"
              >
                Facebook
              </a>
            )}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-white/75">
          <p>{CONFIG.brandName}</p>
          <p className="font-normal text-white/70">{CONFIG.credit}</p>
        </div>
      </div>
    </footer>
  );
}
