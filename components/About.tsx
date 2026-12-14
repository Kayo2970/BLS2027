import React from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ENTREPRENEURSHIP_PILLARS, SUMMIT_META } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="relative py-16 md:py-24 bg-canvas border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Institutional Narrative + Vision/Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-widest text-ember-600 mb-3">
              <span className="w-2 h-2 rounded-full bg-ember-600" />
              2027 Mandate: Entrepreneurship
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink leading-tight mb-5">
              From Campus Prototypes to Category-Defining Ventures.
            </h2>
            <p className="text-ink-secondary text-base leading-relaxed mb-4">
              Hosted by the <strong className="text-ink font-semibold">{SUMMIT_META.organizer}</strong>, Bharat Lead Summit 2027 convenes founders, deep-tech researchers, venture investors, and policy architects at {SUMMIT_META.venue}.
            </p>
            <p className="text-ink-secondary text-base leading-relaxed mb-6">
              Under the 2027 theme of <strong className="text-ink font-semibold">Entrepreneurship</strong>, our focus shifts from passive dialogue to venture execution: zero-to-one product discipline, sovereign AI and deep-tech commercialization, and direct capital readiness.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/summit"
                className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-ink text-white text-sm font-semibold hover:bg-ember-600"
              >
                Explore Venture Tracks
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/register"
                className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface border border-hairline text-ink text-sm font-semibold hover:border-ink"
              >
                Delegate Passes
              </Link>
            </div>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="summit-card p-6 md:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-lg bg-ember-50 border border-ember-100 flex items-center justify-center text-ember-600">
                    <Compass className="w-5 h-5" />
                  </div>
                  <span className="font-mono-code text-xs text-ink-muted tracking-wider">
                    01 / VISION
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-ink mb-3">
                  Our Vision
                </h3>
                <p className="text-ink-secondary text-sm leading-relaxed">
                  To cultivate an ecosystem where India's next generation of founders build globally competitive, capital-efficient, and socially grounded enterprises aligned with Viksit Bharat 2047.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-hairline font-mono-code text-xs text-ink-muted">
                Viksit Bharat 2047 Alignment
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="summit-card p-6 md:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-lg bg-subtle border border-hairline flex items-center justify-center text-ink">
                    <Target className="w-5 h-5" />
                  </div>
                  <span className="font-mono-code text-xs text-ink-muted tracking-wider">
                    02 / MISSION
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-ink mb-3">
                  Our Mission
                </h3>
                <p className="text-ink-secondary text-sm leading-relaxed">
                  To bridge academic research, operator mentorship, and institutional capital through live pitch rooms, deep-tech dialogues, and hands-on venture clinics in Bengaluru.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-hairline font-mono-code text-xs text-ink-muted">
                Build for Bharat. Scale for the World.
              </div>
            </motion.div>
          </div>
        </div>

        {/* 4 Entrepreneurship Pillars */}
        <div className="pt-10 border-t border-hairline">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-ink">
                Four Pillars of the 2027 Summit
              </h3>
              <p className="text-ink-secondary text-sm md:text-base mt-1">
                Every keynote, panel, and workshop is anchored to one of four core venture disciplines.
              </p>
            </div>
            <span className="font-mono-code text-xs text-ink-muted uppercase tracking-wider">
              4 Core Tracks | 2 Days
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ENTREPRENEURSHIP_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="summit-card summit-card-accent p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-lg bg-ember-50 border border-ember-100 flex items-center justify-center text-ember-600">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono-code text-xs font-semibold text-ember-600">
                        {pillar.index}
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-bold text-ink mb-2">
                      {pillar.title}
                    </h4>
                    <p className="text-ink-secondary text-sm leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
