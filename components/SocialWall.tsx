import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Play } from 'lucide-react';
import { SHOWREEL_EMBED_URL, VIDEO_UPDATES, SOCIAL_LINKS } from '../constants';

const POWER3_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SOCIAL_ITEMS = [
  { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin },
  { label: 'Instagram (BLS)', href: SOCIAL_LINKS.instagram_bls },
  { label: 'Instagram (LEADS)', href: SOCIAL_LINKS.instagram_leads },
  { label: 'YouTube', href: SOCIAL_LINKS.youtube },
  { label: 'Threads', href: SOCIAL_LINKS.threads },
];

const SocialWall: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-20 md:py-28 bg-canvas">
      <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saffron-50 border border-saffron-200 text-saffron-700 dark:bg-saffron-400/15 dark:border-saffron-400/30 dark:text-orange-300 font-mono-code text-xs uppercase tracking-wider mb-4">
              <span>Media &amp; Community</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink tracking-tight">
              Summit Showreel &amp; <span className="text-saffron-600 dark:text-saffron-400">Dispatches</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {SOCIAL_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface border border-hairline hover:border-saffron-400 text-xs font-semibold text-ink-secondary hover:text-saffron-600 dark:hover:text-saffron-400"
              >
                <span>{item.label}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary Showreel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.2, y: 40, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: POWER3_OUT }}
            className="lg:col-span-7 summit-card summit-card-shimmer summit-card-accent overflow-hidden flex flex-col"
          >
            <div className="px-5 py-3.5 border-b border-hairline flex items-center justify-between bg-subtle/50">
              <div className="flex items-center gap-2 font-mono-code text-xs font-semibold text-ink">
                <Play className="w-3.5 h-3.5 text-saffron-600 dark:text-saffron-400" />
                <span>OFFICIAL SUMMIT SHOWREEL</span>
              </div>
              <span className="font-mono-code text-[11px] text-indiaGreen-600 dark:text-emerald-400 font-semibold">
                LINKEDIN FEED
              </span>
            </div>
            <div className="flex-1 bg-surface min-h-[360px] sm:min-h-[440px]">
              <iframe
                src={SHOWREEL_EMBED_URL}
                title="Bharat Lead Summit Official Showreel"
                className="w-full h-full min-h-[360px] sm:min-h-[440px] border-0"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Secondary Dispatches */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {VIDEO_UPDATES.map((video, idx) => (
              <motion.div
                key={video.id}
                initial={prefersReducedMotion ? false : { opacity: 0.2, y: 40, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.08 * (idx + 1), ease: POWER3_OUT }}
                className="summit-card summit-card-shimmer summit-card-green overflow-hidden flex-1 flex flex-col"
              >
                <div className="px-5 py-3 border-b border-hairline flex items-center justify-between bg-subtle/50">
                  <span className="font-mono-code text-xs font-semibold text-ink">
                    {video.title}
                  </span>
                  <span className="font-mono-code text-[11px] text-saffron-700 dark:text-saffron-400 uppercase font-semibold">
                    {video.type}
                  </span>
                </div>
                <div className="bg-surface flex-1 min-h-[200px]">
                  <iframe
                    src={video.url}
                    title={video.title}
                    className="w-full h-full min-h-[200px] border-0"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialWall;
