import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HIGHLIGHTS, VENTURE_TRACKS } from '../constants';

interface HighlightsProps {
  limit?: number;
  showTitle?: boolean;
}

const POWER3_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Highlights: React.FC<HighlightsProps> = ({ limit, showTitle = true }) => {
  const prefersReducedMotion = useReducedMotion();
  const displayHighlights = limit ? HIGHLIGHTS.slice(0, limit) : HIGHLIGHTS;

  return (
    <section className="py-20 md:py-28 bg-surface border-t border-hairline">
      <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8">
        {showTitle && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indiaGreen-50 border border-indiaGreen-200 text-indiaGreen-700 dark:bg-emerald-400/15 dark:border-emerald-400/30 dark:text-emerald-300 font-mono-code text-xs uppercase tracking-wider mb-4">
                <span>Venture Architecture</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink tracking-tight">
                Summit <span className="tricolor-gradient-text">Highlights</span>
              </h2>
            </div>

            <Link
              to="/summit"
              className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-canvas border border-hairline-strong hover:border-navy dark:hover:border-saffron-400 text-sm font-semibold text-ink self-start md:self-auto"
            >
              <span>View Full Program</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayHighlights.map((item, idx) => {
            const Icon = item.icon;
            const iconBg =
              idx % 3 === 0
                ? 'bg-saffron-600'
                : idx % 3 === 1
                ? 'bg-navy dark:bg-[#16307D] dark:border dark:border-blue-400/30'
                : 'bg-indiaGreen-600 dark:bg-[#0E6B05] dark:border dark:border-emerald-400/30';
            const hoverVariant =
              idx % 3 === 2 ? 'summit-card-green' : 'summit-card-accent';

            return (
              <motion.div
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0.2, y: 40, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: POWER3_OUT }}
                className={`summit-card summit-card-shimmer ${hoverVariant} p-6 sm:p-7 flex flex-col justify-between group`}
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-lg ${iconBg} text-white flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {showTitle && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.2, y: 40, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: POWER3_OUT }}
            className="mt-10 rounded-xl border border-hairline bg-canvas overflow-hidden"
          >
            <div className="tricolor-bar h-1 w-full" />
            <div className="px-6 py-4 border-b border-hairline flex flex-wrap items-center justify-between gap-2 bg-subtle/60">
              <span className="font-mono-code text-xs uppercase tracking-wider text-ink font-semibold">
                Special Engagement Activities
              </span>
              <Link
                to="/summit#agenda"
                className="font-mono-code text-xs text-saffron-700 hover:text-saffron-900 dark:text-saffron-400 dark:hover:text-orange-300 font-semibold inline-flex items-center gap-1"
              >
                <span>Inspect Agenda</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-hairline">
              {VENTURE_TRACKS.map((track, idx) => (
                <div key={track.code} className="p-5 sm:p-6">
                  <span
                    className={`font-mono-code text-xs font-semibold ${
                      idx % 2 === 0
                        ? 'text-saffron-600 dark:text-saffron-400'
                        : 'text-indiaGreen-600 dark:text-emerald-400'
                    }`}
                  >
                    {track.code}
                  </span>
                  <h4 className="font-display text-base font-bold text-ink mt-1.5 mb-2">
                    {track.name}
                  </h4>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {track.focus}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Highlights;
