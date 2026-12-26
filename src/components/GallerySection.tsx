import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GALLERY_FRAMES } from '../data/motorcycle';
import { useInView } from '../hooks/useInView';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  useEffect(() => {
    if (selectedIndex === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((idx) =>
          idx === null ? null : (idx + 1) % GALLERY_FRAMES.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((idx) =>
          idx === null
            ? null
            : (idx - 1 + GALLERY_FRAMES.length) % GALLERY_FRAMES.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex]);

  const activeFrame =
    selectedIndex !== null ? GALLERY_FRAMES[selectedIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative bg-[#0b0d11] py-24 md:py-36 hairline-top"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1440px] px-6 md:px-10 reveal-base ${
          inView ? 'reveal-visible' : ''
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#60a5fa]">
              04 · Visual Gallery
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 font-display text-[clamp(2.6rem,5.4vw,4.75rem)] font-bold leading-[0.94] tracking-[-0.01em] text-metallic"
            >
              Craft examined up close.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#8f99ab]">
            Select any study to inspect high-resolution carbon weave, weld geometry, braking hardware, and nighttime circuit lighting.
          </p>
        </div>

        {/* Asymmetric editorial photography mosaic */}
        <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {GALLERY_FRAMES.map((frame, index) => (
            <button
              key={frame.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`Open full view of ${frame.title}`}
              className={`group relative overflow-hidden rounded-sm hairline-box bg-[#060709] text-left focus-visible:ring-2 focus-visible:ring-[#3b82f6] ${frame.layoutClass}`}
            >
              <ResilientImage
                src={frame.src}
                alt={frame.alt}
                containerClassName="h-full w-full"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                label={frame.title}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060709]/88 via-[#060709]/15 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                <p className="text-[11px] font-medium tracking-[0.06em] text-[#93c5fd]">
                  {frame.meta}
                </p>
                <p className="mt-1 font-display text-2xl md:text-3xl font-semibold text-white leading-tight">
                  {frame.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeFrame && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFrame.title}
          className="fixed inset-0 z-[70] flex flex-col bg-[#060709]/96 backdrop-blur-md"
        >
          <div className="flex items-center justify-between px-6 py-4 md:px-10 hairline-bottom">
            <div className="flex items-center gap-3 text-xs text-[#9aa3b2]">
              <span className="font-mono-tabular text-white">
                {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                {String(GALLERY_FRAMES.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{activeFrame.meta}</span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close gallery viewer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/[0.14] text-white transition-colors hover:border-white/40 hover:bg-white/[0.06]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center px-4 py-6 md:px-16 overflow-hidden">
            <button
              type="button"
              onClick={() =>
                setSelectedIndex(
                  (selectedIndex - 1 + GALLERY_FRAMES.length) %
                    GALLERY_FRAMES.length
                )
              }
              aria-label="Previous image"
              className="hidden md:inline-flex absolute left-6 z-10 h-12 w-12 items-center justify-center rounded-sm border border-white/[0.14] bg-[#0b0d11]/80 text-white transition-colors hover:border-[#3b82f6] hover:bg-[#171e2c]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <img
              src={activeFrame.src}
              alt={activeFrame.alt}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain rounded-sm shadow-2xl"
            />

            <button
              type="button"
              onClick={() =>
                setSelectedIndex((selectedIndex + 1) % GALLERY_FRAMES.length)
              }
              aria-label="Next image"
              className="hidden md:inline-flex absolute right-6 z-10 h-12 w-12 items-center justify-center rounded-sm border border-white/[0.14] bg-[#0b0d11]/80 text-white transition-colors hover:border-[#3b82f6] hover:bg-[#171e2c]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-6 py-5 md:px-10 hairline-top bg-[#0b0d11]/80">
            <div>
              <p className="font-display text-2xl font-semibold text-white">
                {activeFrame.title}
              </p>
              <p className="text-sm text-[#9aa3b2]">{activeFrame.detail}</p>
            </div>

            <div className="flex md:hidden items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + GALLERY_FRAMES.length) %
                      GALLERY_FRAMES.length
                  )
                }
                aria-label="Previous image"
                className="inline-flex h-11 flex-1 items-center justify-center gap-1 rounded-sm border border-white/[0.14] px-4 text-sm text-white"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % GALLERY_FRAMES.length)
                }
                aria-label="Next image"
                className="inline-flex h-11 flex-1 items-center justify-center gap-1 rounded-sm border border-white/[0.14] px-4 text-sm text-white"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
