import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ENTREPRENEURSHIP_PILLARS, SUMMIT_META } from '../constants';

const POWER3_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HomeAboutTeaser: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-20 md:py-28 bg-canvas">
      <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.2, y: 40, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: POWER3_OUT }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink leading-[1.08] tracking-tight">
              Where Campus Ambition Meets{' '}
              <span className="text-saffron-600 dark:text-saffron-400">Institutional Capital.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.2, y: 40, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: POWER3_OUT }}
            className="lg:col-span-5"
          >
            <p className="text-base text-ink-secondary leading-relaxed mb-5">
              Hosted by {SUMMIT_META.organizer} in Bengaluru, {SUMMIT_META.title} convenes
              founders, venture investors, and deep-tech researchers around four core
              entrepreneurial pillars.
            </p>
            <Link
              to="/about"
              className="btn-tactile inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors"
            >
              <span>About the Summit &amp; Leadership</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ENTREPRENEURSHIP_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isGreen = idx % 2 === 1;
            return (
              <motion.div
                key={pillar.id}
                initial={prefersReducedMotion ? false : { opacity: 0.2, y: 40, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.07, ease: POWER3_OUT }}
                className={`summit-card summit-card-shimmer ${
                  isGreen ? 'summit-card-green' : 'summit-card-accent'
                } p-6 flex flex-col justify-between group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`font-mono-code text-xs font-semibold ${
                        isGreen
                          ? 'text-indiaGreen-600 dark:text-emerald-400'
                          : 'text-saffron-600 dark:text-saffron-400'
                      }`}
                    >
                      {pillar.index}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-lg bg-subtle border border-hairline flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 ${
                        isGreen
                          ? 'text-indiaGreen-600 dark:text-emerald-400'
                          : 'text-saffron-600 dark:text-saffron-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomeAboutTeaser;
