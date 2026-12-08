import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HappyGuestsSection } from './components/HappyGuestsSection';
import { HeroSection } from './components/HeroSection';
import { Lightbox } from './components/Lightbox';
import { Navbar } from './components/Navbar';
import { StaySection } from './components/StaySection';
import type { GalleryPhoto } from './config/siteConfig';

interface LightboxState {
  photos: GalleryPhoto[];
  index: number;
  groupTitle: string;
}

export default function App() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('.reveal-section'));
    if (sections.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      sections.forEach((section) => section.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleOpenLightbox = (photos: GalleryPhoto[], index: number, groupTitle: string) => {
    setLightbox({ photos, index, groupTitle });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF5] text-[#1A2A1A]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <StaySection />
        <GallerySection onOpenLightbox={handleOpenLightbox} />
        <HappyGuestsSection onOpenLightbox={handleOpenLightbox} />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />

      <Lightbox
        photos={lightbox?.photos ?? []}
        currentIndex={lightbox ? lightbox.index : null}
        groupTitle={lightbox?.groupTitle ?? ''}
        onClose={() => setLightbox(null)}
        onSelectIndex={(nextIndex) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />
    </div>
  );
}
