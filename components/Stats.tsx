import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { STATS } from '../constants';

const POWER3_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Stats: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-surface border-b border-hairline">
      <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-hairline">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={prefersReducedMotion ? false : { opacity: 0.2, y: 32, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.06, ease: POWER3_OUT }}
              className="py-8 sm:py-10 px-4 sm:px-6 flex flex-col justify-between group relative"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono-code text-xs text-ink-muted">
                  0{idx + 1}
                </span>
                <span
                  className={`w-2 h-2 rounded-full transition-colors ${
                    idx % 2 === 0
                      ? 'bg-hairline-strong group-hover:bg-saffron-600 dark:group-hover:bg-saffron-400'
                      : 'bg-hairline-strong group-hover:bg-indiaGreen-500 dark:group-hover:bg-emerald-400'
                  }`}
                />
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
