import React from 'react';
import { motion } from 'framer-motion';
import { STATS } from '../constants';

const Stats: React.FC = () => {
  return (
    <section className="bg-surface border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-hairline">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="py-8 sm:py-10 px-4 sm:px-6 flex flex-col justify-between group relative"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono-code text-xs text-ink-muted">
                  0{idx + 1}
                </span>
                <span className="w-2 h-2 rounded-full bg-hairline-strong group-hover:bg-ember-600 transition-colors" />
              </div>
              <div className="font-mono-code text-4xl sm:text-5xl font-semibold text-ink tracking-tight tabular-nums mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-ink-secondary">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
