import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Clock, Tag, ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionWrapper from './SectionWrapper';

const RegisterContent: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="bg-canvas relative overflow-hidden border-t border-hairline">
      <div className="absolute inset-0 bg-grid-architectural opacity-50 pointer-events-none" />

      <div className="relative z-10">
        <SectionWrapper>
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0.2, y: 30, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mx-auto"
          >
            <div className="summit-card summit-card-shimmer overflow-hidden">
              <div className="tricolor-bar h-1 w-full" />

              <div className="p-6 sm:p-10 md:p-12">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-saffron-50 border border-saffron-200 text-saffron-700 dark:bg-saffron-400/15 dark:border-saffron-400/30 dark:text-orange-300 text-xs font-mono-code font-semibold uppercase tracking-wider mb-6">
                  <Clock size={14} className="shrink-0" />
                  <span>Registration opening soon</span>
                </div>

                <h2 className="font-display text-3xl md:text-4xl font-bold text-ink tracking-tight mb-4">
                  Delegate Registration{' '}
                  <span className="text-saffron-600 dark:text-saffron-400">Opening Soon</span>
                </h2>

                <p className="text-base md:text-lg text-ink-secondary leading-relaxed mb-8">
                  Delegate registration and payment for Bharat Lead Summit 2027 are not open yet.
                  Official pass details and prices are coming soon.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="p-5 rounded-xl bg-subtle border border-hairline">
                    <div className="flex items-center gap-2.5 text-xs font-mono-code uppercase tracking-wider text-saffron-600 dark:text-saffron-400 font-semibold mb-2">
                      <Calendar size={15} className="shrink-0" />
                      <span>Registration Status</span>
                    </div>
                    <p className="font-display text-lg font-bold text-ink">
                      Registration opening soon
                    </p>
                    <p className="text-sm text-ink-secondary mt-1">
                      Applications will open shortly for all delegate tracks.
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-subtle border border-hairline">
                    <div className="flex items-center gap-2.5 text-xs font-mono-code uppercase tracking-wider text-indiaGreen-600 dark:text-emerald-400 font-semibold mb-2">
                      <Tag size={15} className="shrink-0" />
                      <span>Delegate Passes</span>
                    </div>
                    <p className="font-display text-lg font-bold text-ink">
                      Prices coming soon
                    </p>
                    <p className="text-sm text-ink-secondary mt-1">
                      Pass details and pricing will be published ahead of launch.
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-hairline flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link
                    to="/contact"
                    className="btn-tactile px-6 py-3.5 rounded-lg bg-saffron-600 hover:bg-saffron-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Mail size={16} />
                    <span>Contact Organizing Team</span>
                  </Link>
                  <Link
                    to="/summit"
                    className="btn-tactile px-6 py-3.5 rounded-lg bg-subtle hover:bg-surface text-ink border border-hairline font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Explore The Summit</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </SectionWrapper>
      </div>
    </div>
  );
};

export default RegisterContent;
