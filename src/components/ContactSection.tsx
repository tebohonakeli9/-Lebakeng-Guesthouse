import { useRef, useState } from 'react';
import { CONFIG } from '../config/siteConfig';
import {
  buildMapUrl,
  buildPhoneHref,
  buildWhatsAppUrl,
  validateContactForm,
} from '../utils/booking';

export function ContactSection() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const hiddenAnchorRef = useRef<HTMLAnchorElement | null>(null);

  const mapUrl = buildMapUrl(CONFIG.plusCode);
  const phoneHref = buildPhoneHref(CONFIG.phone);
  const directWhatsappHref = buildWhatsAppUrl(
    CONFIG.whatsapp,
    'Hello Lebakeng Guesthouse, I would like to enquire about a stay.',
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(name, message);

    if (!validation.valid || !validation.formattedMessage) {
      setErrors({
        name: validation.nameError,
        message: validation.messageError,
      });
      setSubmittedUrl(null);
      return;
    }

    const url = buildWhatsAppUrl(CONFIG.whatsapp, validation.formattedMessage);
    setErrors({});
    setSubmittedUrl(url);

    requestAnimationFrame(() => {
      hiddenAnchorRef.current?.click();
    });
  };

  return (
    <section id="contact" className="scroll-mt-20 reveal-section py-16 sm:py-20 bg-[#FFFDF5] border-t border-[#E8A317]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl text-[#0E5A1E] tracking-tight">
            Find Us and Contact
          </h2>
          <div className="mt-3 mx-auto h-1 w-20 rounded-full bg-[#F5C518]" aria-hidden="true" />
        </div>

        <div className="mt-10 bg-white rounded-[20px] border border-[#E8A317]/30 shadow-[0_8px_28px_rgba(14,90,30,0.08)] p-4 sm:p-6">
          <div className="w-full overflow-hidden rounded-2xl border border-[#0E5A1E]/15 bg-[#FFFDF5]">
            <iframe
              src="https://www.google.com/maps?q=GRCW%2BH9+Phuthaditjhaba&output=embed"
              title="Map to Lebakeng Guesthouse"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full h-[300px] md:h-[380px] border-0"
            />
          </div>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
            <p className="text-base sm:text-lg font-bold text-[#1A2A1A]">
              {CONFIG.address}
            </p>
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#F5C518] hover:bg-[#E8A317] text-[#1A2A1A] font-extrabold text-sm sm:text-base whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5A1E]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>View on map</span>
            </a>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <div className="md:col-span-6 bg-white rounded-[20px] border border-[#E8A317]/30 shadow-[0_8px_28px_rgba(14,90,30,0.08)] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl sm:text-2xl text-[#0E5A1E]">
                Reach us directly
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#1A2A1A]/80 font-semibold">
                {CONFIG.address}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col p-4 rounded-2xl bg-[#FFFDF5] border border-[#E8A317]/30 hover:border-[#2FA93C] transition-colors"
                >
                  <span className="text-xs font-extrabold text-[#0E5A1E]">WhatsApp</span>
                  <span className="mt-1 text-base font-extrabold text-[#1A2A1A] tabular-nums">
                    {CONFIG.whatsappDisplay}
                  </span>
                </a>

                <a
                  href={phoneHref}
                  className="flex flex-col p-4 rounded-2xl bg-[#FFFDF5] border border-[#E8A317]/30 hover:border-[#0E5A1E] transition-colors"
                >
                  <span className="text-xs font-extrabold text-[#0E5A1E]">Call</span>
                  <span className="mt-1 text-base font-extrabold text-[#1A2A1A] tabular-nums">
                    {CONFIG.phone}
                  </span>
                </a>

                {CONFIG.tiktok && (
                  <a
                    href={CONFIG.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col p-4 rounded-2xl bg-[#FFFDF5] border border-[#E8A317]/30 hover:border-[#0E5A1E] transition-colors sm:col-span-2"
                  >
                    <span className="text-xs font-extrabold text-[#0E5A1E]">TikTok</span>
                    <span className="mt-1 text-base font-extrabold text-[#1A2A1A]">
                      {CONFIG.tiktokHandle}
                    </span>
                  </a>
                )}

                {CONFIG.facebook && (
                  <a
                    href={CONFIG.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col p-4 rounded-2xl bg-[#FFFDF5] border border-[#E8A317]/30 hover:border-[#0E5A1E] transition-colors sm:col-span-2"
                  >
                    <span className="text-xs font-extrabold text-[#0E5A1E]">Facebook</span>
                    <span className="mt-1 text-base font-extrabold text-[#1A2A1A]">
                      Follow on Facebook
                    </span>
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="md:col-span-6 bg-white rounded-[20px] border border-[#E8A317]/30 shadow-[0_8px_28px_rgba(14,90,30,0.08)] p-6 sm:p-8">
            <h3 className="font-display text-xl sm:text-2xl text-[#0E5A1E]">
              Send a WhatsApp message
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#1A2A1A]/80 font-semibold">
              Enter your name and message to open a pre-filled WhatsApp chat.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="visitor-name" className="block text-sm font-extrabold text-[#1A2A1A]">
                  Your name
                </label>
                <input
                  id="visitor-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="e.g. Thabo"
                  className="mt-1.5 w-full px-4 py-3 rounded-xl bg-[#FFFDF5] border border-[#0E5A1E]/25 text-[#1A2A1A] font-semibold focus:outline-none focus:border-[#0E5A1E] focus:ring-2 focus:ring-[#F5C518]/60"
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-sm font-bold text-red-700">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="visitor-message" className="block text-sm font-extrabold text-[#1A2A1A]">
                  Your message
                </label>
                <textarea
                  id="visitor-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Ask about availability, student rooms, picnic or chilling sessions..."
                  className="mt-1.5 w-full px-4 py-3 rounded-xl bg-[#FFFDF5] border border-[#0E5A1E]/25 text-[#1A2A1A] font-semibold focus:outline-none focus:border-[#0E5A1E] focus:ring-2 focus:ring-[#F5C518]/60 resize-y"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-sm font-bold text-red-700">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-2xl bg-[#2FA93C] hover:bg-[#0E5A1E] text-white font-extrabold text-sm sm:text-base whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5A1E]"
              >
                Send on WhatsApp
              </button>

              <a
                ref={hiddenAnchorRef}
                href={submittedUrl ?? directWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden="true"
                className="sr-only"
              >
                Open WhatsApp
              </a>

              {submittedUrl && (
                <div
                  role="status"
                  className="mt-4 p-4 rounded-2xl bg-[#0E5A1E]/5 border border-[#2FA93C]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <p className="text-sm font-bold text-[#0E5A1E]">
                    Your message is ready for WhatsApp.
                  </p>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#0E5A1E] hover:bg-[#2FA93C] text-white text-xs sm:text-sm font-extrabold whitespace-nowrap"
                  >
                    Open WhatsApp
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
