import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';
import { COMMITTEES } from '../constants';

interface CommitteeMember {
  name: string;
  image: string;
  role: string;
  designation: string;
  linkedin: string | null;
}

const MemberCard: React.FC<{ member: CommitteeMember; compact?: boolean }> = ({
  member,
  compact = false,
}) => (
  <div className="group summit-card overflow-hidden flex flex-col justify-between">
    <div className="relative aspect-square bg-subtle overflow-hidden border-b border-hairline">
      <img
        src={member.image}
        alt={member.name}
        loading="lazy"
        className="w-full h-full object-cover object-top portrait-grayscale"
      />
      {member.linkedin && (
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${member.name} on LinkedIn`}
          className="btn-tactile absolute top-2.5 right-2.5 w-8 h-8 rounded-lg bg-surface/90 backdrop-blur-sm border border-hairline flex items-center justify-center text-ink hover:bg-ember-600 hover:text-white hover:border-ember-600"
        >
          <Linkedin className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
    <div className={compact ? 'p-4' : 'p-5'}>
      <h4 className={`font-display font-bold text-ink leading-snug ${compact ? 'text-base' : 'text-lg'}`}>
        {member.name}
      </h4>
      <p className="font-mono-code text-[11px] text-ember-600 font-medium mt-1 leading-snug">
        {member.role}
      </p>
      <p className="text-xs text-ink-muted mt-1 leading-snug">
        {member.designation}
      </p>
    </div>
  </div>
);

const Committees: React.FC = () => {
  const sections = [
    {
      id: 'executive-council',
      code: '01',
      title: 'Executive Council',
      subtitle: 'Faculty leadership and strategic oversight from Ramaiah University of Applied Sciences.',
      members: COMMITTEES.executive,
      gridClass: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
      compact: false,
    },
    {
      id: 'organizing-committee',
      code: '02',
      title: 'Organizing Committee',
      subtitle: 'Senior student directors driving summit operations, partnerships, design, and research.',
      members: COMMITTEES.core,
      gridClass: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
      compact: false,
    },
    {
      id: 'organizing-members',
      code: '03',
      title: 'Organizing Members',
      subtitle: 'Core execution leads managing logistics, marketing, finance, and delegate experience.',
      members: COMMITTEES.organizingMembers,
      gridClass: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
      compact: true,
    },
    {
      id: 'collaborative-partners',
      code: '04',
      title: 'Collaborative Partners',
      subtitle: 'Industry and ecosystem specialists supporting strategic partnerships and outreach.',
      members: COMMITTEES.collaborativePartners,
      gridClass: 'grid-cols-1 sm:grid-cols-2 max-w-2xl',
      compact: false,
    },
  ];

  return (
    <section id="committees" className="py-16 md:py-24 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-8 border-b border-hairline">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
              Summit Committees
            </h2>
            <p className="text-ink-secondary text-base mt-2 max-w-2xl">
              The faculty council, student directors, and partner leads orchestrating Bharat Lead Summit 2027.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-hairline text-xs font-medium text-ink-secondary hover:text-ink hover:border-ink"
              >
                <span className="font-mono-code text-ember-600">{sec.code}</span>
                {sec.title}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-16">
          {sections.map((section) => (
            <motion.div
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="scroll-mt-24"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-code text-sm font-semibold text-ember-600">
                    {section.code}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-ink">
                    {section.title}
                  </h3>
                </div>
                <p className="text-sm text-ink-muted">{section.subtitle}</p>
              </div>

              <div className={`grid gap-5 ${section.gridClass}`}>
                {section.members.map((member) => (
                  <MemberCard
                    key={`${section.id}-${member.name}`}
                    member={member}
                    compact={section.compact}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Committees;
