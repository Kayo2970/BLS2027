import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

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
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative pt-24 pb-12 md:pb-16 overflow-hidden bg-canvas border-b border-hairline">
      <div className="absolute inset-0 bg-grid-architectural pointer-events-none" />

      <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.2, y: 24, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow && (
            <p className="font-mono-code text-xs uppercase tracking-[0.16em] text-saffron-600 dark:text-saffron-400 font-semibold mb-3 inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indiaGreen-500 dark:bg-emerald-400 inline-block" />
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-4xl md:text-5xl font-bold text-ink tracking-tight mb-4">
            {title}{' '}
            {highlight && <span className="text-saffron-600 dark:text-saffron-400">{highlight}</span>}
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
