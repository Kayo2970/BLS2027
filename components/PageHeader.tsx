import React from 'react';
import { motion } from 'framer-motion';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  highlight?: string;
  eyebrow?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  highlight,
  eyebrow,
}) => {
  return (
    <div className="relative pt-24 pb-12 md:pb-16 overflow-hidden bg-canvas border-b border-hairline">
      <div className="absolute inset-0 bg-grid-architectural pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          {eyebrow && (
            <p className="font-mono-code text-xs uppercase tracking-[0.16em] text-ember-600 font-semibold mb-3">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-4xl md:text-5xl font-bold text-ink tracking-tight mb-4">
            {title}{' '}
            {highlight && <span className="text-ember-600">{highlight}</span>}
          </h1>
          <p className="text-lg md:text-xl text-ink-secondary max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default PageHeader;
