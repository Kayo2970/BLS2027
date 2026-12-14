import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ENTREPRENEURSHIP_PILLARS, SUMMIT_META } from '../constants';

const HomeAboutTeaser: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink leading-[1.08] tracking-tight">
              Where Campus Ambition Meets{' '}
              <span className="text-ember-600">Institutional Capital.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-base text-ink-secondary leading-relaxed mb-5">
              Hosted by {SUMMIT_META.organizer} in Bengaluru, {SUMMIT_META.title} convenes
              founders, venture investors, and deep-tech researchers around four core
              entrepreneurial pillars.
            </p>
            <Link
              to="/about"
              className="btn-tactile inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-ember-600 transition-colors"
            >
              <span>About the Summit &amp; Leadership</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ENTREPRENEURSHIP_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="summit-card summit-card-accent p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono-code text-xs font-semibold text-ember-600">
                      {pillar.index}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-subtle border border-hairline flex items-center justify-center text-ink">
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
