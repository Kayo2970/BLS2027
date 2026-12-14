import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Linkedin } from 'lucide-react';
import { SPEAKERS } from '../constants';

const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface SpeakerItem {
  name: string;
  image: string;
  title: string;
  role: string;
  linkedin: string | null;
}

type SpeakerCategory = 'all' | 'governing' | 'corporate' | 'academic';

const SpeakerCard: React.FC<{ speaker: SpeakerItem }> = ({ speaker }) => (
  <div className="group summit-card summit-card-shimmer overflow-hidden flex flex-col justify-between">
    <div className="relative aspect-square bg-subtle overflow-hidden border-b border-hairline">
      <img
        src={speaker.image}
        alt={speaker.name}
        loading="lazy"
        className="w-full h-full object-cover object-top portrait-grayscale group-hover:scale-105 transition-transform duration-500"
      />
      {speaker.linkedin && (
        <a
          href={speaker.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${speaker.name} on LinkedIn`}
          className="btn-tactile absolute top-3 right-3 w-8 h-8 rounded-lg bg-white/90 dark:bg-[#0B1A4A]/90 backdrop-blur-sm border border-hairline flex items-center justify-center text-ink hover:bg-saffron-600 hover:text-white hover:border-saffron-600"
        >
          <Linkedin className="w-4 h-4" />
        </a>
      )}
    </div>
    <div className="p-5">
      <h4 className="font-display text-lg font-bold text-ink leading-snug">
        {speaker.name}
      </h4>
      <p className="font-mono-code text-xs text-saffron-600 dark:text-saffron-400 font-medium mt-1 leading-snug">
        {speaker.title}
      </p>
      <p className="text-xs text-ink-muted mt-1 leading-snug">
        {speaker.role}
      </p>
    </div>
  </div>
);

const Speakers: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<SpeakerCategory>('all');

  const revealInitial = prefersReducedMotion
    ? { opacity: 1 }
    : { opacity: 0.2, y: 40, scale: 0.98 };

  const groups: {
    key: Exclude<SpeakerCategory, 'all'>;
    id: string;
    code: string;
    title: string;
    subtitle: string;
    items: SpeakerItem[];
  }[] = [
    {
      key: 'governing',
      id: 'speakers-governing',
      code: '01',
      title: 'Governing Council',
      subtitle: 'National policy architects, science leadership, and ecosystem enablers.',
      items: SPEAKERS.governing,
    },
    {
      key: 'corporate',
      id: 'speakers-corporate',
      code: '02',
      title: 'Corporate Advisory',
      subtitle: 'Enterprise executives, venture financiers, and technology leaders.',
      items: SPEAKERS.corporate,
    },
    {
      key: 'academic',
      id: 'speakers-academic',
      code: '03',
      title: 'Academic Advisory',
      subtitle: 'Global faculty researchers and entrepreneurship scholars.',
      items: SPEAKERS.academic,
    },
  ];

  const visibleGroups =
    filter === 'all' ? groups : groups.filter((g) => g.key === filter);

  return (
    <section id="speakers" className="py-16 md:py-24 bg-surface border-b border-hairline">
      <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-8 border-b border-hairline">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
              Advisory Board &amp; Speakers
            </h2>
            <p className="text-ink-secondary text-base mt-2 max-w-2xl">
              Policymakers, venture operators, and global scholars guiding the 2027 Entrepreneurship agenda.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: 'all', label: 'All Advisors' },
                { key: 'governing', label: 'Governing Council' },
                { key: 'corporate', label: 'Corporate' },
                { key: 'academic', label: 'Academic' },
              ] as { key: SpeakerCategory; label: string }[]
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`btn-tactile px-3.5 py-2 rounded-lg text-xs font-mono-code font-semibold border transition-colors ${
                  filter === tab.key
                    ? 'bg-saffron-600 text-white border-saffron-600'
                    : 'bg-canvas text-ink-secondary border-hairline hover:text-ink hover:border-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-16">
          {visibleGroups.map((group) => (
            <motion.div
              key={group.key}
              id={group.id}
              initial={revealInitial}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, ease: MOTION_EASE }}
              className="scroll-mt-24"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-code text-sm font-semibold text-indiaGreen-600 dark:text-emerald-400">
                    {group.code}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-ink">
                    {group.title}
                  </h3>
                </div>
                <p className="text-sm text-ink-muted">{group.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {group.items.map((speaker) => (
                  <SpeakerCard
                    key={`${group.key}-${speaker.name}`}
                    speaker={speaker}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Speakers;
