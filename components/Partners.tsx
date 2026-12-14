import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PARTNERS } from '../constants';

interface PartnersProps {
  showCollaborators?: boolean;
  className?: string;
  id?: string;
}

const Partners: React.FC<PartnersProps> = ({
  showCollaborators = true,
  className = '',
  id,
}) => {
  return (
    <section
      id={id}
      className={`py-20 md:py-24 bg-surface border-b border-hairline ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight mb-3">
              Partners &amp; <span className="text-ember-600">Ecosystem Network</span>
            </h2>
            <p className="text-base text-ink-secondary max-w-2xl">
              Backed by institutional collaborators, national media, and industry organizations
              shaping India&apos;s entrepreneurial landscape.
            </p>
          </div>
          <Link
            to="/sponsorship"
            className="btn-tactile inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-ember-600 transition-colors shrink-0"
          >
            <span>Become a Partner</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {showCollaborators && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10"
          >
            {PARTNERS.collaborators.map((partner) => (
              <div
                key={partner.name}
                className="summit-card p-6 flex flex-col items-center justify-center text-center gap-4"
              >
                <span className="font-mono-code text-[11px] uppercase tracking-wider text-ink-muted">
                  Institutional Collaborator
                </span>
                <div className="h-16 flex items-center justify-center">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-14 w-auto object-contain"
                  />
                </div>
                <span className="text-xs font-semibold text-ink">{partner.name}</span>
              </div>
            ))}

            <div className="summit-card p-6 flex flex-col items-center justify-center text-center gap-4">
              <span className="font-mono-code text-[11px] uppercase tracking-wider text-ember-600 font-semibold">
                Official Media Partner
              </span>
              <div className="h-16 flex items-center justify-center">
                <img
                  src={PARTNERS.media.logo}
                  alt={PARTNERS.media.name}
                  className="max-h-12 w-auto object-contain"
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
                className="px-4 py-2 rounded-lg bg-surface border border-hairline text-xs sm:text-sm font-medium text-ink-secondary hover:border-hairline-strong hover:text-ink transition-colors"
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
