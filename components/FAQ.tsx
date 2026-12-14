import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
      className={`summit-card overflow-hidden transition-colors ${
        isOpen ? 'border-ember-600 ring-1 ring-ember-600/15' : ''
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
                ? 'bg-ember-50 text-ember-700 border-ember-200'
                : 'bg-subtle text-ink-muted border-hairline'
            }`}
          >
            {numLabel}
          </span>
          <span
            className={`font-display text-lg font-bold transition-colors ${
              isOpen ? 'text-ember-600' : 'text-ink group-hover:text-ember-600'
            }`}
          >
            {item.question}
          </span>
        </div>

        <span
          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
            isOpen
              ? 'bg-ember-600 text-white'
              : 'bg-subtle text-ink-secondary group-hover:bg-ink group-hover:text-white'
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
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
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

  return (
    <div className="bg-canvas relative border-t border-hairline overflow-hidden">
      <div className="absolute inset-0 bg-grid-architectural opacity-60 pointer-events-none" />

      <SectionWrapper id="faq" className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface border border-hairline rounded-full text-xs font-mono-code font-medium text-ink-secondary uppercase tracking-wider mb-4">
              <HelpCircle size={14} className="text-ember-600" />
              Information Desk
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
              Frequently Asked <span className="text-ember-600">Questions</span>
            </h2>
          </div>
          <p className="text-ink-secondary max-w-md text-base">
            Essential details for founders, delegates, and institutional partners attending Bharat Lead Summit 2027.
          </p>
        </div>

        <div className="grid gap-4 max-w-4xl">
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
            className="inline-flex items-center gap-1.5 font-semibold text-ember-600 hover:text-ember-700 transition-colors"
          >
            Contact our desk <ArrowRight size={15} />
          </Link>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default FAQ;
