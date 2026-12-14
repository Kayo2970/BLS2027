import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PARTNERS } from '../constants';

interface PartnersProps {
  showCollaborators?: boolean;
  className?: string;
  id?: string;
}

const POWER3_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Partners: React.FC<PartnersProps> = ({
  showCollaborators = true,
  className = '',
  id,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id={id}
      className={`py-20 md:py-24 bg-surface border-b border-hairline ${className}`}
    >
      <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight mb-3">
              Partners &amp; <span className="text-saffron-600 dark:text-saffron-400">Ecosystem Network</span>
            </h2>
            <p className="text-base text-ink-secondary max-w-2xl">
              Backed by institutional collaborators, national media, and industry organizations
              shaping India&apos;s entrepreneurial landscape.
            </p>
          </div>
          <Link
            to="/sponsorship"
            className="btn-tactile inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors shrink-0"
          >
            <span>Become a Partner</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {showCollaborators && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.2, y: 36, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: POWER3_OUT }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
          >
            {PARTNERS.collaborators.map((partner, idx) => (
              <div
                key={partner.name}
                className={`summit-card summit-card-shimmer ${
                  idx % 2 === 0 ? 'summit-card-accent' : 'summit-card-green'
                } p-6 flex flex-col items-center justify-center text-center gap-4 group`}
              >
                <span className="font-mono-code text-[11px] uppercase tracking-wider text-ink-muted">
                  Institutional Collaborator
                </span>
                <div className="h-16 w-full max-w-[200px] px-4 py-2 rounded-lg dark:bg-white/95 dark:shadow-sm flex items-center justify-center">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <span className="text-xs font-semibold text-ink">{partner.name}</span>
              </div>
            ))}

            <div className="summit-card summit-card-shimmer summit-card-accent p-6 flex flex-col items-center justify-center text-center gap-4 group">
              <span className="font-mono-code text-[11px] uppercase tracking-wider text-saffron-600 dark:text-saffron-400 font-semibold">
                Official Media Partner
              </span>
              <div className="h-16 w-full max-w-[200px] px-4 py-2 rounded-lg dark:bg-white/95 dark:shadow-sm flex items-center justify-center">
                <img
                  src={PARTNERS.media.logo}
                  alt={PARTNERS.media.name}
                  className="max-h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <span className="text-xs font-semibold text-ink">{PARTNERS.media.name}</span>
            </div>
          </motion.div>
        )}

        <div className="rounded-xl border border-hairline bg-canvas p-6 sm:p-8">
          <div className="font-mono-code text-xs uppercase tracking-wider text-ink-muted mb-5">
            Past &amp; Ecosystem Organizations
          </div>
          <div className="flex flex-wrap gap-3">
            {PARTNERS.industry.map((org) => (
              <span
                key={org}
                className="px-4 py-2 rounded-lg bg-surface border border-hairline text-xs sm:text-sm font-medium text-ink-secondary hover:border-saffron-400 hover:text-ink transition-colors"
              >
                {org}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
