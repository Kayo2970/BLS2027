import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LEGACY_STATS } from '../constants';

const Legacy: React.FC = () => {
  return (
    <section className="py-20 md:py-24 bg-subtle border-y border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight mb-4">
              Built on a Proven <span className="text-ember-600">Track Record.</span>
            </h2>
            <p className="text-base text-ink-secondary leading-relaxed mb-8">
              From international renewable energy conclaves to regional innovation meets,
              LEADS Next Gen Centre has consistently convened founders, researchers, and
              industry leaders across Karnataka.
            </p>
            <Link
              to="/past-initiatives"
              className="btn-tactile inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-ink hover:bg-ink-secondary text-white text-sm font-semibold shadow-ink-sm"
            >
              <span>Explore Past Initiatives</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="summit-card overflow-hidden divide-y divide-hairline">
              {LEGACY_STATS.map((item) => (
                <div
                  key={item.count}
                  className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-canvas transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-mono-code text-xs font-semibold text-ember-600 shrink-0">
                      {item.count}
                    </span>
                    <span className="font-display font-bold text-base text-ink truncate">
                      {item.event}
                    </span>
                  </div>
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-ink-muted shrink-0">
                    Conclave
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
