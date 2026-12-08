import { CONFIG, GALLERY_BY_GROUP, STAY_OPTIONS } from '../config/siteConfig';
import { buildWhatsAppUrl, formatStayWhatsAppMessage } from '../utils/booking';

export function StaySection() {
  return (
    <section id="stay" className="scroll-mt-20 reveal-section py-16 sm:py-20 bg-[#FFFDF5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl text-[#0E5A1E] tracking-tight text-balance">
            Choose your stay
          </h2>
          <div className="mt-3 mx-auto h-1 w-20 rounded-full bg-[#F5C518]" aria-hidden="true" />
          <p className="mt-4 text-base sm:text-lg text-[#1A2A1A]/80 font-semibold">
            Ask on WhatsApp about availability.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {STAY_OPTIONS.map((option) => {
            const firstPhoto = GALLERY_BY_GROUP[option.key]?.[0];
            const message = formatStayWhatsAppMessage(option.title, option.priceLine);
            const whatsappHref = buildWhatsAppUrl(CONFIG.whatsapp, message);

            return (
              <article
                key={option.key}
                className="bg-white rounded-[20px] border-t-4 border-t-[#F5C518] border border-[#0E5A1E]/10 shadow-[0_8px_28px_rgba(14,90,30,0.08)] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0"
              >
                <div className="aspect-[4/3] w-full bg-[#0E5A1E]/5 overflow-hidden">
                  {firstPhoto ? (
                    <img
                      src={firstPhoto.src}
                      alt={firstPhoto.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm font-bold text-[#0E5A1E]/70">
                      Photos coming soon
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-xl sm:text-2xl text-[#0E5A1E]">
                    {option.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#1A2A1A]/85 leading-relaxed">
                    {option.description}
                  </p>

                  <dl className="mt-5 pt-4 border-t border-[#E8A317]/25 space-y-2">
                    {option.prices.map((tier) => (
                      <div
                        key={tier.label}
                        className="flex items-center justify-between text-sm sm:text-base"
                      >
                        <dt className="font-bold text-[#1A2A1A]">{tier.label}</dt>
                        <dd className="font-extrabold text-[#0E5A1E] tabular-nums">
                          {tier.amount}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 pt-2 mt-auto">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#2FA93C] hover:bg-[#0E5A1E] text-white font-extrabold text-sm sm:text-base whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5A1E]"
                    >
                      Book on WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
