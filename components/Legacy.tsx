import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LEGACY_STATS } from '../constants';

const POWER3_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Legacy: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-20 md:py-24 bg-subtle border-y border-hairline">
      <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.2, x: -40, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: POWER3_OUT }}
            className="lg:col-span-5"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight mb-4">
              Built on a Proven <span className="text-indiaGreen-600 dark:text-emerald-400">Track Record.</span>
            </h2>
            <p className="text-base text-ink-secondary leading-relaxed mb-8">
              From international renewable energy conclaves to regional innovation meets,
              LEADS Next Gen Centre has consistently convened founders, researchers, and
              industry leaders across Karnataka.
            </p>
            <Link
              to="/past-initiatives"
              className="btn-tactile inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy hover:bg-navy-light dark:bg-[#16307D] dark:hover:bg-[#1E3A8A] dark:border dark:border-blue-400/30 text-white text-sm font-semibold shadow-ink-sm"
            >
              <span>Explore Past Initiatives</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.2, x: 40, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: POWER3_OUT }}
            className="lg:col-span-7"
          >
            <div className="summit-card summit-card-shimmer overflow-hidden divide-y divide-hairline">
              {LEGACY_STATS.map((item, idx) => (
                <div
                  key={item.count}
                  className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-canvas transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`font-mono-code text-xs font-semibold shrink-0 ${
                        idx % 2 === 0
                          ? 'text-saffron-600 dark:text-saffron-400'
                          : 'text-indiaGreen-600 dark:text-emerald-400'
                      }`}
                    >
                      {item.count}
                    </span>
                    <span className="font-display font-bold text-base text-ink truncate">
                      {item.event}
                    </span>
                  </div>
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-ink-muted shrink-0">
                    Milestone
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Legacy;
