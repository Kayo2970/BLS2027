import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus, Minus, HelpCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionWrapper from './SectionWrapper';
import { FAQ_DATA } from '../constants';

const FAQItem: React.FC<{
  item: (typeof FAQ_DATA)[0];
  index: number;
  isOpen: boolean;
  toggle: () => void;
}> = ({ item, index, isOpen, toggle }) => {
  const numLabel = String(index + 1).padStart(2, '0');

  return (
    <div
      className={`summit-card summit-card-shimmer transition-colors ${
        isOpen
          ? 'border-saffron-600 ring-1 ring-saffron-600/20 dark:border-saffron-400/70 dark:ring-saffron-400/25'
          : 'summit-card-accent'
      }`}
    >
      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 p-6 text-left focus:outline-none group"
      >
        <div className="flex items-center gap-4">
          <span
            className={`font-mono-code text-xs font-semibold px-2.5 py-1 rounded-lg border transition-colors ${
              isOpen
                ? 'bg-saffron-50 text-saffron-700 border-saffron-200 dark:bg-saffron-400/15 dark:text-orange-300 dark:border-saffron-400/30'
                : 'bg-subtle text-ink-muted border-hairline'
            }`}
          >
            {numLabel}
          </span>
          <span
            className={`font-display text-lg font-bold transition-colors ${
              isOpen
                ? 'text-saffron-600 dark:text-saffron-400'
                : 'text-ink group-hover:text-saffron-600 dark:group-hover:text-saffron-400'
            }`}
          >
            {item.question}
          </span>
        </div>

        <span
          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105 ${
            isOpen
              ? 'bg-saffron-600 text-white'
              : 'bg-subtle text-ink-secondary group-hover:bg-navy dark:group-hover:bg-saffron-600 group-hover:text-white'
          }`}
        >
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2 border-t border-hairline">
              <p className="text-ink-secondary leading-relaxed pl-0 sm:pl-12">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="bg-canvas relative border-t border-hairline overflow-hidden">
      <div className="absolute inset-0 bg-grid-architectural opacity-60 pointer-events-none" />

      <SectionWrapper id="faq" className="relative z-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0.2, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface border border-hairline rounded-full text-xs font-mono-code font-medium text-ink-secondary uppercase tracking-wider mb-4">
                <HelpCircle size={14} className="text-saffron-600 dark:text-saffron-400" />
                Information Desk
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
                Frequently Asked <span className="text-saffron-600 dark:text-saffron-400">Questions</span>
              </h2>
            </div>
            <p className="text-ink-secondary max-w-md text-base">
              Essential details for founders, delegates, and institutional partners attending Bharat Lead Summit 2027.
            </p>
          </div>

          <div className="grid gap-4 max-w-4xl 2xl:max-w-5xl">
            {FAQ_DATA.map((item, idx) => (
              <FAQItem
                key={idx}
                item={item}
                index={idx}
                isOpen={openIndex === idx}
                toggle={() => setOpenIndex(openIndex === idx ? null : idx)}
              />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3 text-sm text-ink-secondary">
            <span>Still have a specific question for the organizing team?</span>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 font-semibold text-saffron-600 hover:text-saffron-700 dark:text-saffron-400 dark:hover:text-orange-300 transition-colors"
            >
              Contact our desk <ArrowRight size={15} />
            </Link>
          </div>
        </motion.div>
      </SectionWrapper>
    </div>
  );
};

export default FAQ;
