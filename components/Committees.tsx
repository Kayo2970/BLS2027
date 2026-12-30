import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Linkedin } from 'lucide-react';
import { COMMITTEES } from '../constants';

const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface CommitteeMember {
  name: string;
  image: string;
  role: string;
  designation: string;
  campus?: 'GG' | 'RTC';
  linkedin?: string | null;
}

const MemberCard: React.FC<{ member: CommitteeMember; compact?: boolean }> = ({
  member,
  compact = false,
}) => (
  <div className="group summit-card summit-card-shimmer overflow-hidden flex flex-col justify-between">
    <div className="relative aspect-[569/730] bg-subtle overflow-hidden border-b border-hairline">
      <img
        src={member.image}
        alt={member.name}
        loading="lazy"
        className="w-full h-full object-cover object-top portrait-grayscale group-hover:scale-105 transition-transform duration-500"
      />
      {member.campus && (
        <span
          title={member.campus === 'GG' ? 'Gnanagangothri Campus' : 'Ramaiah Technology Campus'}
          className={`absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-white/90 dark:bg-[#0B1A4A]/90 backdrop-blur-sm border font-mono-code text-[10px] font-semibold tracking-wide ${
            member.campus === 'GG'
              ? 'text-saffron-700 dark:text-saffron-400 border-saffron-200 dark:border-saffron-400/35'
              : 'text-indiaGreen-700 dark:text-emerald-400 border-indiaGreen-200 dark:border-emerald-400/35'
          }`}
        >
          {member.campus}
        </span>
      )}
      {member.linkedin && (
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${member.name} on LinkedIn`}
          className="btn-tactile absolute top-2.5 right-2.5 w-8 h-8 rounded-lg bg-white/90 dark:bg-[#0B1A4A]/90 backdrop-blur-sm border border-hairline flex items-center justify-center text-ink hover:bg-saffron-600 hover:text-white hover:border-saffron-600"
        >
          <Linkedin className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
    <div className={compact ? 'p-4' : 'p-5'}>
      <h4 className={`font-display font-bold text-ink leading-snug ${compact ? 'text-base' : 'text-lg'}`}>
        {member.name}
      </h4>
      <p className="font-mono-code text-[11px] text-saffron-600 dark:text-saffron-400 font-medium mt-1 leading-snug">
        {member.campus ? `${member.role} (${member.campus})` : member.role}
      </p>
      <p className="text-xs text-ink-muted mt-1 leading-snug">
        {member.designation}
      </p>
    </div>
  </div>
);

const Committees: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const revealInitial = prefersReducedMotion
    ? { opacity: 1 }
    : { opacity: 0.2, y: 40, scale: 0.98 };

  const committeesMap = COMMITTEES as unknown as Record<string, CommitteeMember[] | undefined>;

  const sections = [
    {
      id: 'centers-leadership',
      code: '01',
      title: 'Centre Leadership',
      subtitle: 'Institutional patronage, executive deanship, centre leadership, and faculty leads from RUAS.',
      members: committeesMap.executive ?? [],
      gridClass: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
      compact: false,
    },
    {
      id: 'alumni-student-council',
      code: '02',
      title: 'Alumni Student Council',
      subtitle: 'Alumni student executive leadership spearheading legacy summits, mentorship, PR, and operations.',
      members: committeesMap.alumni ?? committeesMap.core ?? [],
      gridClass: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
      compact: false,
    },
    {
      id: 'student-advisory-council',
      code: '03',
      title: 'Student Advisory Council',
      subtitle: 'Experienced student leaders providing strategic counsel, institutional continuity, and mentorship.',
      members: committeesMap.studentAdvisory ?? committeesMap.collaborativePartners ?? [],
      gridClass: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5',
      compact: false,
    },
    {
      id: 'core-committee',
      code: '04',
      title: 'Core Committee',
      subtitle: 'Operational student leadership managing ground logistics, digital media, design, PR, and finance.',
      members: committeesMap.coreCommittee ?? committeesMap.organizingMembers ?? [],
      gridClass: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
      compact: true,
    },
    {
      id: 'training-associates',
      code: '05',
      title: 'Training Associates',
      subtitle: 'Junior associate student trainees developing non-technical leadership and project execution capabilities.',
      members: committeesMap.trainingAssociates ?? [],
      gridClass: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
      compact: true,
    },
  ];

  return (
    <section id="committees" className="py-16 md:py-24 bg-canvas">
      <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-8 border-b border-hairline">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
              Summit Committees
            </h2>
            <p className="text-ink-secondary text-base mt-2 max-w-2xl">
              The faculty council, student advisory, core committee, trainee associates, and alumni directors orchestrating Bharat Lead Summit 2027.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-hairline text-xs font-medium text-ink-secondary hover:text-ink hover:border-ink"
              >
                <span className="font-mono-code text-saffron-600 dark:text-saffron-400">{sec.code}</span>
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
              initial={revealInitial}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, ease: MOTION_EASE }}
              className="scroll-mt-24"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-code text-sm font-semibold text-saffron-600 dark:text-saffron-400">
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
