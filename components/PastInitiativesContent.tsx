import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Layers, History } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  PAST_INITIATIVES,
  LEGACY_STATS,
  ADDITIONAL_INITIATIVES,
} from '../constants';

const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PastInitiativesContent: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const revealInitial = prefersReducedMotion
    ? { opacity: 1 }
    : { opacity: 0.2, y: 40, scale: 0.98 };

  return (
    <section className="py-16 md:py-24 bg-canvas">
      <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Flagship Past Initiatives Grid */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-widest text-saffron-600 dark:text-saffron-400 mb-2">
                <History className="w-3.5 h-3.5" />
                Institutional Track Record
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
                Flagship Conclaves &amp; Meets
              </h2>
            </div>
            <p className="text-sm text-ink-secondary max-w-md">
              Building momentum toward Bharat Lead Summit 2027 through research symposia, climate-tech conferences, and regional startup showcases.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {PAST_INITIATIVES.map((item, idx) => {
              const isGreen = idx % 2 === 1;
              return (
                <motion.article
                  key={item.title}
                  initial={revealInitial}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, delay: idx * 0.06, ease: MOTION_EASE }}
                  className={`group summit-card summit-card-shimmer ${
                    isGreen ? 'summit-card-green' : 'summit-card-accent'
                  } overflow-hidden flex flex-col`}
                >
                  <div className="relative aspect-[16/10] bg-subtle overflow-hidden border-b border-hairline">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-surface/95 backdrop-blur-sm border border-hairline font-mono-code text-xs font-semibold ${
                        isGreen
                          ? 'text-indiaGreen-600 dark:text-emerald-400'
                          : 'text-saffron-600 dark:text-saffron-400'
                      }`}
                    >
                      {item.year}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-xl md:text-2xl font-bold text-ink mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Legacy Milestones Ledger */}
        <div className="pt-12 border-t border-hairline">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-ink">
                Milestone Conferences
              </h2>
              <p className="text-sm text-ink-secondary mt-1">
                Major academic and entrepreneurial convenings delivered by the LEADS Next Gen Centre.
              </p>
            </div>
            <span className="font-mono-code text-xs text-indiaGreen-600 dark:text-emerald-400 font-semibold uppercase tracking-wider">
              0{LEGACY_STATS.length} Flagship Editions
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {LEGACY_STATS.map((stat, idx) => {
              const isGreen = idx % 2 === 1;
              return (
                <motion.div
                  key={stat.event}
                  initial={revealInitial}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.05, ease: MOTION_EASE }}
                  className={`summit-card summit-card-shimmer ${
                    isGreen ? 'summit-card-green' : 'summit-card-accent'
                  } p-5 flex flex-col justify-between`}
                >
                  <span
                    className={`font-mono-code text-2xl font-bold mb-4 ${
                      isGreen
                        ? 'text-indiaGreen-600 dark:text-emerald-400'
                        : 'text-saffron-600 dark:text-saffron-400'
                    }`}
                  >
                    {stat.count}
                  </span>
                  <h3 className="font-display text-base font-bold text-ink leading-snug">
                    {stat.event}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Additional Ecosystem Series */}
        <div className="pt-12 border-t border-hairline">
          <motion.div
            initial={revealInitial}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: MOTION_EASE }}
            className="summit-card overflow-hidden bg-surface"
          >
            <div className="tricolor-bar" />
            <div className="p-6 md:p-10">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 pb-6 border-b border-hairline">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-widest text-saffron-600 dark:text-saffron-400 mb-2">
                    <Layers className="w-3.5 h-3.5" />
                    Continuous Programming
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-ink">
                    Year-Round Venture &amp; Leadership Series
                  </h2>
                </div>
                <Link
                  to="/register"
                  className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-saffron-600 text-white text-sm font-semibold hover:bg-saffron-700 self-start lg:self-auto"
                >
                  View Registration Status
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {ADDITIONAL_INITIATIVES.map((initiative, idx) => (
                  <div
                    key={initiative}
                    className="px-4 py-3.5 rounded-lg bg-canvas border border-hairline flex items-center gap-3 hover:border-indiaGreen-500 dark:hover:border-emerald-400 transition-colors"
                  >
                    <span className="font-mono-code text-xs font-semibold text-indiaGreen-600 dark:text-emerald-400 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-semibold text-ink leading-snug">
                      {initiative}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PastInitiativesContent;
