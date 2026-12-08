import { CONFIG, HAPPY_GUESTS, LOGO_MEDIA } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/booking';

export function Navbar() {
  const whatsappHref = buildWhatsAppUrl(
    CONFIG.whatsapp,
    'Hello Lebakeng Guesthouse, I would like to enquire about a booking.',
  );

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#stay', label: 'Prices' },
    { href: '#gallery', label: 'Gallery' },
    ...(HAPPY_GUESTS.length > 0 ? [{ href: '#happy-guests', label: 'Guests' }] : []),
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E8A317]/30 shadow-[0_2px_14px_rgba(14,90,30,0.06)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#home"
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5A1E] rounded-lg"
          aria-label="Lebakeng Guesthouse Home"
        >
          <img
            src={LOGO_MEDIA.src}
            alt={LOGO_MEDIA.alt}
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-bold text-[#1A2A1A]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0E5A1E] border-b-2 border-transparent hover:border-[#F5C518] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E5A1E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-[#0E5A1E] hover:bg-[#2FA93C] text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors duration-150 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5A1E]"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="w-4 h-4 fill-current shrink-0"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.01c-.24.68-1.42 1.3-1.97 1.38-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.9-4.27-5.05-4.47-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .39.01.56.01.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.39-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.12.66-.07.18-.2.76-.88.96-1.18.2-.3.41-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.07.12.07.72-.17 1.4z" />
            </svg>
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
