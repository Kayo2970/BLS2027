import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HIGHLIGHTS, VENTURE_TRACKS } from '../constants';

interface HighlightsProps {
  limit?: number;
  showTitle?: boolean;
}

const Highlights: React.FC<HighlightsProps> = ({ limit, showTitle = true }) => {
  const displayHighlights = limit ? HIGHLIGHTS.slice(0, limit) : HIGHLIGHTS;

  return (
    <section className="py-20 md:py-28 bg-surface border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showTitle && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ember-50 border border-ember-200 text-ember-700 font-mono-code text-xs uppercase tracking-wider mb-4">
                <span>Venture Architecture</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink tracking-tight">
                Summit <span className="text-ember-600">Highlights</span>
              </h2>
            </div>

            <Link
              to="/summit"
              className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-canvas border border-hairline-strong hover:border-ink text-sm font-semibold text-ink self-start md:self-auto"
            >
              <span>View Full Program</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayHighlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="summit-card summit-card-accent p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-lg ${item.color} text-white flex items-center justify-center mb-6`}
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
          <div className="mt-10 rounded-xl border border-hairline bg-canvas overflow-hidden">
            <div className="px-6 py-4 border-b border-hairline flex flex-wrap items-center justify-between gap-2 bg-subtle/60">
              <span className="font-mono-code text-xs uppercase tracking-wider text-ink font-semibold">
                2027 Venture Tracks
              </span>
              <Link
                to="/summit#agenda"
                className="font-mono-code text-xs text-ember-600 hover:text-ember-700 font-semibold inline-flex items-center gap-1"
              >
                <span>Inspect Agenda</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-hairline">
              {VENTURE_TRACKS.map((track) => (
                <div key={track.code} className="p-5 sm:p-6">
                  <span className="font-mono-code text-xs font-semibold text-ember-600">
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
          </div>
        )}
      </div>
    </section>
  );
};

export default Highlights;
