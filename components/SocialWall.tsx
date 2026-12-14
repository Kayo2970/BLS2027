import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Play } from 'lucide-react';
import { SHOWREEL_EMBED_URL, VIDEO_UPDATES, SOCIAL_LINKS } from '../constants';

const SOCIAL_ITEMS = [
  { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin },
  { label: 'Instagram (BLS)', href: SOCIAL_LINKS.instagram_bls },
  { label: 'Instagram (LEADS)', href: SOCIAL_LINKS.instagram_leads },
  { label: 'YouTube', href: SOCIAL_LINKS.youtube },
  { label: 'Threads', href: SOCIAL_LINKS.threads },
];

const SocialWall: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ember-50 border border-ember-200 text-ember-700 font-mono-code text-xs uppercase tracking-wider mb-4">
              <span>Media &amp; Community</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink tracking-tight">
              Summit Showreel &amp; <span className="text-ember-600">Dispatches</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {SOCIAL_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface border border-hairline hover:border-ember-500 text-xs font-semibold text-ink-secondary hover:text-ember-600"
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
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 summit-card overflow-hidden flex flex-col"
          >
            <div className="px-5 py-3.5 border-b border-hairline flex items-center justify-between bg-subtle/50">
              <div className="flex items-center gap-2 font-mono-code text-xs font-semibold text-ink">
                <Play className="w-3.5 h-3.5 text-ember-600" />
                <span>OFFICIAL SUMMIT SHOWREEL</span>
              </div>
              <span className="font-mono-code text-[11px] text-ink-muted">LINKEDIN FEED</span>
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
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: 0.08 * (idx + 1), ease: [0.16, 1, 0.3, 1] }}
                className="summit-card overflow-hidden flex-1 flex flex-col"
              >
                <div className="px-5 py-3 border-b border-hairline flex items-center justify-between bg-subtle/50">
                  <span className="font-mono-code text-xs font-semibold text-ink">
                    {video.title}
                  </span>
                  <span className="font-mono-code text-[11px] text-ember-600 uppercase">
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
