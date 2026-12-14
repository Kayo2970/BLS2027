import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
              Summit Archive &amp; Moments
            </h2>
            <p className="text-ink-secondary text-base mt-2 max-w-2xl">
              Highlights from keynotes, founder panels, Startup Expo showcases, and delegate dialogues at RUAS.
            </p>
          </div>
          <span className="font-mono-code text-xs text-ink-muted uppercase tracking-wider">
            {GALLERY_IMAGES.length} Frames
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.button
              key={img.src}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.02, 0.25) }}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-hairline bg-subtle text-left focus:outline-none focus:ring-2 focus:ring-ember-600"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5">
                <div>
                  <span className="font-mono-code text-[10px] text-white/80 block">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-semibold text-white">
                    {img.alt}
                  </span>
                </div>
                <span className="w-7 h-7 rounded-lg bg-surface/90 text-ink flex items-center justify-center">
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
            className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-surface rounded-xl border border-hairline overflow-hidden shadow-ink-md"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-hairline bg-canvas">
                <div className="flex items-center gap-3">
                  <span className="font-mono-code text-xs font-semibold text-ember-600">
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
                  className="btn-tactile w-8 h-8 rounded-lg bg-surface border border-hairline flex items-center justify-center text-ink hover:bg-ink hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative bg-ink flex items-center justify-center max-h-[75dvh]">
                <img
                  src={GALLERY_IMAGES[selectedIndex].src}
                  alt={GALLERY_IMAGES[selectedIndex].alt}
                  className="max-h-[75dvh] w-auto object-contain"
                />

                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="btn-tactile absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-surface/90 border border-hairline flex items-center justify-center text-ink hover:bg-ember-600 hover:text-white hover:border-ember-600"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="btn-tactile absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-surface/90 border border-hairline flex items-center justify-center text-ink hover:bg-ember-600 hover:text-white hover:border-ember-600"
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
