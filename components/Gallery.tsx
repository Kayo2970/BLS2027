import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_IMAGES } from '../constants';

const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Gallery: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_IMAGES.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <section id="gallery" className="py-16 md:py-24 bg-canvas border-b border-hairline">
      <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
              Summit Archive &amp; Moments
            </h2>
            <p className="text-ink-secondary text-base mt-2 max-w-2xl">
              Highlights from keynotes, founder panels, Startup Expo showcases, and delegate dialogues at RUAS.
            </p>
          </div>
          <span className="font-mono-code text-xs text-saffron-600 dark:text-saffron-400 font-semibold uppercase tracking-wider">
            {GALLERY_IMAGES.length} Frames
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.button
              key={img.src}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.2, y: 30, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: Math.min(idx * 0.025, 0.25), ease: MOTION_EASE }}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-hairline bg-subtle text-left focus:outline-none focus:ring-2 focus:ring-saffron-600 dark:focus:ring-saffron-400"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5">
                <div>
                  <span className="font-mono-code text-[10px] text-saffron-400 block">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-semibold text-white">
                    {img.alt}
                  </span>
                </div>
                <span className="w-7 h-7 rounded-lg bg-white/95 dark:bg-[#0B1A4A]/95 text-ink dark:border dark:border-hairline flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-navy-deep/90 dark:bg-[#030717]/90 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-surface rounded-xl border border-hairline dark:border-hairline-strong overflow-hidden shadow-ink-md"
            >
              <div className="tricolor-bar" />
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-hairline bg-canvas">
                <div className="flex items-center gap-3">
                  <span className="font-mono-code text-xs font-semibold text-saffron-600 dark:text-saffron-400">
                    {String(selectedIndex + 1).padStart(2, '0')} / {String(GALLERY_IMAGES.length).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-semibold text-ink">
                    {GALLERY_IMAGES[selectedIndex].alt}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close gallery"
                  className="btn-tactile w-8 h-8 rounded-lg bg-surface border border-hairline flex items-center justify-center text-ink hover:bg-saffron-600 hover:text-white hover:border-saffron-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative bg-navy-deep dark:bg-[#04091E] flex items-center justify-center max-h-[75dvh]">
                <img
                  src={GALLERY_IMAGES[selectedIndex].src}
                  alt={GALLERY_IMAGES[selectedIndex].alt}
                  className="max-h-[75dvh] w-auto object-contain"
                />

                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="btn-tactile absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-white/95 dark:bg-[#0B1A4A]/95 border border-hairline flex items-center justify-center text-ink hover:bg-saffron-600 hover:text-white hover:border-saffron-600"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="btn-tactile absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-white/95 dark:bg-[#0B1A4A]/95 border border-hairline flex items-center justify-center text-ink hover:bg-saffron-600 hover:text-white hover:border-saffron-600"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
