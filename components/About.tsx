import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Target, Compass, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ENTREPRENEURSHIP_PILLARS, SUMMIT_META } from '../constants';

const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const About: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const revealInitial = prefersReducedMotion
    ? { opacity: 1 }
    : { opacity: 0.2, y: 40, scale: 0.98 };

  const revealTarget = { opacity: 1, y: 0, scale: 1 };

  return (
    <section id="about" className="relative py-16 md:py-24 bg-canvas border-b border-hairline">
      <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Institutional Narrative + Vision/Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
          <motion.div
            initial={revealInitial}
            whileInView={revealTarget}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: MOTION_EASE }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-widest text-saffron-600 dark:text-saffron-400 mb-3">
              <span className="w-2 h-2 rounded-full bg-saffron-600 dark:bg-saffron-400" />
              About the Centre &amp; Governance
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink leading-tight mb-5">
              Centre for Leadership Empowering Attitude Development for Sustainability.
            </h2>
            <p className="text-ink-secondary text-base leading-relaxed mb-4">
              The <strong className="text-ink font-semibold">LEADS Next-Gen Centre</strong>, operating in strategic academic collaboration with the <strong className="text-ink font-semibold">{SUMMIT_META.organizer}</strong>, is a premier centre for excellence fostering multidisciplinary, non-technical leadership skill development towards strategic governance and future-ready capabilities across India.
            </p>
            <p className="text-ink-secondary text-base leading-relaxed mb-6">
              At <strong className="text-ink font-semibold">Bharat Lead Summit 2027</strong> at {SUMMIT_META.venue}, we combine empirical academic rigor with practical national leadership execution to empower future founders and institutional changemakers.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/summit"
                className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-saffron-600 text-white text-sm font-semibold hover:bg-saffron-700"
              >
                Explore Engagement Activities
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/register"
                className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface border border-hairline text-ink text-sm font-semibold hover:border-ink"
              >
                Registration Opening Soon
              </Link>
            </div>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div
              initial={revealInitial}
              whileInView={revealTarget}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.05, ease: MOTION_EASE }}
              className="group summit-card summit-card-shimmer summit-card-accent overflow-hidden flex flex-col justify-between"
            >
              <div className="h-1 w-full bg-saffron-400" />
              <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-lg bg-saffron-50 border border-saffron-100 dark:bg-saffron-400/15 dark:border-saffron-400/30 flex items-center justify-center text-saffron-600 dark:text-saffron-400 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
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
                    To empower future leaders to be purpose-driven, ethical changemakers who champion sustainable innovation, non-technical capability excellence, and shape an equitable, resilient future for Bharat and the world.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-hairline font-mono-code text-xs text-saffron-700 dark:text-saffron-400">
                  Viksit Bharat 2047 Alignment
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={revealInitial}
              whileInView={revealTarget}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.1, ease: MOTION_EASE }}
              className="group summit-card summit-card-shimmer summit-card-green overflow-hidden flex flex-col justify-between"
            >
              <div className="h-1 w-full bg-indiaGreen-500 dark:bg-emerald-400" />
              <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-lg bg-indiaGreen-50 border border-indiaGreen-100 dark:bg-emerald-400/15 dark:border-emerald-400/30 flex items-center justify-center text-indiaGreen-600 dark:text-emerald-400 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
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
                    To build an active ecosystem where experiential learning, high-stakes leadership simulations, and executive mentorship elevate individuals, enterprises, and communities — turning raw knowledge into purposeful, sustainable leadership action.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-hairline font-mono-code text-xs text-indiaGreen-600 dark:text-emerald-400">
                  Build for Bharat. Scale for the World.
                </div>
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
            <span className="font-mono-code text-xs text-indiaGreen-600 dark:text-emerald-400 font-semibold uppercase tracking-wider">
              4 Core Tracks | 2 Days
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ENTREPRENEURSHIP_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isGreen = idx % 2 === 1;
              return (
                <motion.div
                  key={pillar.id}
                  initial={revealInitial}
                  whileInView={revealTarget}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, delay: idx * 0.06, ease: MOTION_EASE }}
                  className={`group summit-card summit-card-shimmer ${
                    isGreen ? 'summit-card-green' : 'summit-card-accent'
                  } p-6 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 ${
                          isGreen
                            ? 'bg-indiaGreen-50 border border-indiaGreen-100 text-indiaGreen-600 dark:bg-emerald-400/15 dark:border-emerald-400/30 dark:text-emerald-400'
                            : 'bg-saffron-50 border border-saffron-100 text-saffron-600 dark:bg-saffron-400/15 dark:border-saffron-400/30 dark:text-saffron-400'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`font-mono-code text-xs font-semibold ${
                          isGreen ? 'text-indiaGreen-600 dark:text-emerald-400' : 'text-saffron-600 dark:text-saffron-400'
                        }`}
                      >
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
