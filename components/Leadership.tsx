import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Linkedin, Quote } from 'lucide-react';
import { LEADERSHIP_MESSAGES } from '../constants';

const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Leadership: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const revealInitial = prefersReducedMotion
    ? { opacity: 1 }
    : { opacity: 0.2, y: 40, scale: 0.98 };

  return (
    <section id="leadership" className="py-16 md:py-24 bg-surface border-b border-hairline">
      <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
              Institutional Leadership
            </h2>
            <p className="text-ink-secondary text-base mt-2 max-w-2xl">
              Guiding the LEADS Next Gen Centre and Bharat Lead Summit 2027 toward entrepreneurial excellence and academic-industry impact.
            </p>
          </div>
          <span className="font-mono-code text-xs text-saffron-600 dark:text-saffron-400 font-semibold uppercase tracking-wider">
            RUAS | LEADS Next Gen Centre
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {LEADERSHIP_MESSAGES.map((leader, idx) => (
            <motion.article
              key={leader.name}
              initial={revealInitial}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: MOTION_EASE }}
              className="group summit-card summit-card-shimmer overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/3] bg-subtle overflow-hidden border-b border-hairline">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top portrait-grayscale group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 dark:bg-[#0B1A4A]/90 backdrop-blur-sm border border-hairline font-mono-code text-[11px] font-semibold text-ink">
                    0{idx + 1}
                  </div>
                  {leader.linkedin && (
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${leader.name} on LinkedIn`}
                      className="btn-tactile absolute top-3 right-3 w-8 h-8 rounded-lg bg-white/90 dark:bg-[#0B1A4A]/90 backdrop-blur-sm border border-hairline flex items-center justify-center text-ink hover:bg-saffron-600 hover:text-white hover:border-saffron-600"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-start gap-2.5 mb-2">
                    <Quote className="w-4 h-4 text-saffron-600 dark:text-saffron-400 shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300" />
                    <p className="text-ink-secondary text-sm leading-relaxed">
                      "{leader.message}"
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-canvas border-t border-hairline">
                <h3 className="font-display text-lg font-bold text-ink">
                  {leader.name}
                </h3>
                <p className="text-xs text-ink-muted mt-0.5 leading-snug">
                  {leader.role}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
