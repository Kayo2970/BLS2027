import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Layers, Compass, Clock, MapPin } from 'lucide-react';
import { SUMMIT_SCHEDULE, AGENDA_TOPICS, VENTURE_TRACKS } from '../constants';

const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type TrackGroup = 'L' | 'E' | 'A' | 'D';

const TRACK_STYLES: Record<
  TrackGroup,
  { badge: string; dot: string; label: string; range: string }
> = {
  L: {
    badge:
      'bg-[#EEF2FF] text-[#0B1F5C] border-[#C7D2FE] dark:bg-blue-400/15 dark:text-blue-200 dark:border-blue-400/30',
    dot: 'bg-[#0B1F5C] dark:bg-blue-300',
    label: 'Leadership & Policy',
    range: 'L1–L4',
  },
  E: {
    badge:
      'bg-emerald-50 text-emerald-900 border-emerald-200 dark:bg-emerald-400/15 dark:text-emerald-200 dark:border-emerald-400/30',
    dot: 'bg-emerald-700 dark:bg-emerald-300',
    label: 'Emerging Technologies',
    range: 'E1–E3',
  },
  A: {
    badge:
      'bg-orange-50 text-orange-900 border-orange-200 dark:bg-orange-400/15 dark:text-orange-200 dark:border-orange-400/30',
    dot: 'bg-orange-700 dark:bg-orange-300',
    label: 'Accelerator Masterclasses',
    range: 'A1–A3',
  },
  D: {
    badge:
      'bg-purple-50 text-purple-900 border-purple-200 dark:bg-purple-400/15 dark:text-purple-200 dark:border-purple-400/30',
    dot: 'bg-purple-800 dark:bg-purple-300',
    label: 'Dealroom & Discovery',
    range: 'D1–D4',
  },
};

interface ScheduleSpeaker {
  name: string;
  role: string;
  company: string;
  image: string;
  confirmed: boolean;
}

interface ScheduleItem {
  time: string;
  event: string;
  subtitle?: string;
  format?: string;
  hall?: string;
  parallelNote?: string;
  trackCode?: string;
  trackGroup?: TrackGroup;
  icon: React.ComponentType<{ className?: string }>;
  moderator?: ScheduleSpeaker;
  speakers?: ScheduleSpeaker[];
}

const SpeakerBadge: React.FC<{ person: ScheduleSpeaker; isModerator?: boolean }> = ({
  person,
  isModerator = false,
}) => (
  <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-canvas border border-hairline">
    {person.image ? (
      <img
        src={person.image}
        alt={person.name}
        loading="lazy"
        className="w-7 h-7 rounded-full object-cover object-top border border-hairline"
      />
    ) : (
      <div className="w-7 h-7 rounded-full bg-subtle border border-hairline flex items-center justify-center font-mono-code text-[10px] font-semibold text-ink-muted">
        {person.confirmed ? person.name.slice(0, 2).toUpperCase() : 'TBA'}
      </div>
    )}
    <div className="text-left">
      <div className="flex items-center gap-1.5">
        <span className="text-xs font-semibold text-ink leading-none">
          {person.name}
        </span>
        {isModerator && (
          <span className="font-mono-code text-[10px] uppercase px-1.5 py-0.5 rounded bg-indiaGreen-50 text-indiaGreen-700 border border-transparent dark:bg-emerald-400/15 dark:border-emerald-400/30 dark:text-emerald-300 font-semibold">
            Mod
          </span>
        )}
      </div>
      {(person.role || person.company) && (
        <p className="text-[11px] text-ink-muted leading-tight mt-0.5">
          {[person.role, person.company].filter(Boolean).join(', ')}
        </p>
      )}
    </div>
  </div>
);

const Agenda: React.FC = () => {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const [activeDay, setActiveDay] = useState<'day1' | 'day2'>('day1');
  const [activeTrack, setActiveTrack] = useState<string>(VENTURE_TRACKS[0].code);

  useEffect(() => {
    if (location.hash === '#agenda-day2') {
      setActiveDay('day2');
    } else if (location.hash === '#agenda-day1') {
      setActiveDay('day1');
    }
  }, [location.hash]);

  const scheduleItems: ScheduleItem[] =
    activeDay === 'day1' ? SUMMIT_SCHEDULE.day1 : SUMMIT_SCHEDULE.day2;
  const selectedTrack =
    VENTURE_TRACKS.find((t) => t.code === activeTrack) || VENTURE_TRACKS[0];

  const revealInitial = prefersReducedMotion
    ? { opacity: 1 }
    : { opacity: 0.2, y: 40, scale: 0.98 };

  return (
    <section id="agenda" className="py-16 md:py-24 bg-canvas border-b border-hairline">
      <span id="agenda-day1" className="sr-only" />
      <span id="agenda-day2" className="sr-only" />

      <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Venture Tracks Interactive Selector */}
        <motion.div
          initial={revealInitial}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: MOTION_EASE }}
          className="mb-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-widest text-saffron-600 dark:text-saffron-400 mb-2">
                <Layers className="w-3.5 h-3.5" />
                Tracks &amp; Sessions
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
                Four Core Summit Tracks
              </h2>
            </div>
            <p className="text-sm text-ink-secondary max-w-md">
              Four colour-coded programme tracks uniting policymakers, DeepTech and AI builders, investors, and student founders.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {VENTURE_TRACKS.map((track) => {
              const isSelected = track.code === activeTrack;
              return (
                <button
                  key={track.code}
                  type="button"
                  onClick={() => setActiveTrack(track.code)}
                  className={`group btn-tactile text-left p-5 rounded-xl border transition-all ${
                    isSelected
                      ? 'bg-navy text-white border-navy shadow-ink-md dark:bg-[#16307D] dark:border-blue-400/50'
                      : 'bg-surface text-ink border-hairline hover:border-saffron-400 dark:hover:border-saffron-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`font-mono-code text-xs font-semibold px-2 py-0.5 rounded ${
                        isSelected
                          ? 'bg-saffron-600 text-white'
                          : 'bg-saffron-50 text-saffron-700 dark:bg-saffron-400/15 dark:text-saffron-200 dark:border dark:border-saffron-400/30'
                      }`}
                    >
                      {track.code}
                    </span>
                    <Compass
                      className={`w-4 h-4 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300 ${
                        isSelected ? 'text-saffron-400' : 'text-ink-muted'
                      }`}
                    />
                  </div>
                  <h3 className="font-display text-lg font-bold leading-snug mb-1.5">
                    {track.name}
                  </h3>
                  <p
                    className={`text-xs ${
                      isSelected ? 'text-white/75' : 'text-ink-muted'
                    }`}
                  >
                    {track.audience}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="summit-card overflow-hidden bg-surface">
            <div className="tricolor-bar" />
            <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <span className="font-mono-code text-xs font-semibold px-2.5 py-1 rounded-lg bg-saffron-50 text-saffron-700 border border-saffron-100 dark:bg-saffron-400/15 dark:border-saffron-400/30 dark:text-saffron-200 shrink-0 mt-0.5">
                  {selectedTrack.code}
                </span>
                <div>
                  <h4 className="font-display text-lg font-bold text-ink">
                    {selectedTrack.name}
                  </h4>
                  <p className="text-sm text-ink-secondary mt-0.5">
                    {selectedTrack.focus}
                  </p>
                </div>
              </div>
              <span className="font-mono-code text-xs text-indiaGreen-600 dark:text-emerald-400 font-semibold shrink-0">
                Audience: {selectedTrack.audience}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Schedule + Agenda Topics Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Main Schedule Column */}
          <div className="lg:col-span-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-ink">
                  Summit Schedule
                </h2>
                <p className="text-sm text-ink-secondary mt-1">
                  {activeDay === 'day1'
                    ? 'Day One — Thursday, 25 February 2027'
                    : 'Day Two — Friday, 26 February 2027'}
                </p>
                <p className="text-xs text-ink-muted mt-0.5">
                  Sessions are in the Main Auditorium unless another hall is shown under the time.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Summit schedule days"
                className="inline-flex p-1 rounded-lg bg-subtle border border-hairline self-start"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDay === 'day1'}
                  onClick={() => setActiveDay('day1')}
                  className={`px-4 py-2 rounded-lg text-xs font-mono-code font-semibold transition-colors ${
                    activeDay === 'day1'
                      ? 'bg-saffron-600 text-white'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  DAY 01 · 25 FEB
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDay === 'day2'}
                  onClick={() => setActiveDay('day2')}
                  className={`px-4 py-2 rounded-lg text-xs font-mono-code font-semibold transition-colors ${
                    activeDay === 'day2'
                      ? 'bg-indiaGreen-600 text-white dark:bg-emerald-400 dark:text-[#060E2B]'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  DAY 02 · 26 FEB
                </button>
              </div>
            </div>

            {/* Track Colour Legend */}
            <div className="flex flex-wrap items-center gap-2 mb-6 p-3 rounded-xl bg-surface border border-hairline">
              <span className="font-mono-code text-[11px] uppercase tracking-wider text-ink-muted mr-1">
                Tracks:
              </span>
              {(['L', 'E', 'A', 'D'] as TrackGroup[]).map((group) => {
                const style = TRACK_STYLES[group];
                return (
                  <span
                    key={group}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium ${style.badge}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                    <span className="font-mono-code font-semibold">{style.range}</span>
                    <span>{style.label}</span>
                  </span>
                );
              })}
            </div>

            <div className="space-y-3">
              {scheduleItems.map((item, idx) => {
                const Icon = item.icon;
                const trackStyle = item.trackGroup ? TRACK_STYLES[item.trackGroup] : null;
                return (
                  <motion.div
                    key={`${activeDay}-${idx}-${item.time}`}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.02, 0.2), ease: MOTION_EASE }}
                    className={`group summit-card summit-card-shimmer p-5 flex flex-col sm:flex-row sm:items-start gap-4 ${
                      item.parallelNote
                        ? 'border-l-4 border-l-purple-600 dark:border-l-purple-400'
                        : ''
                    }`}
                  >
                    <div className="flex sm:flex-col items-start gap-2.5 sm:w-44 shrink-0">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-saffron-50 border border-saffron-100 dark:bg-saffron-400/15 dark:border-saffron-400/30 flex items-center justify-center text-saffron-600 dark:text-saffron-400 shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="font-mono-code text-xs font-semibold text-ink whitespace-nowrap">
                          {item.time}
                        </span>
                      </div>

                      {item.hall && (
                        <div className="sm:pl-10 flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-subtle border border-hairline font-mono-code text-[11px] font-semibold text-ink-secondary">
                            <MapPin className="w-3 h-3 text-saffron-600 dark:text-saffron-400" />
                            {item.hall}
                          </span>
                          {item.parallelNote && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded bg-purple-50 text-purple-900 border border-purple-200 dark:bg-purple-400/15 dark:text-purple-200 dark:border-purple-400/30 font-mono-code text-[10px] font-semibold uppercase tracking-wide">
                              {item.parallelNote}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        {item.trackCode && trackStyle && (
                          <span
                            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border font-mono-code text-[11px] font-bold ${trackStyle.badge}`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${trackStyle.dot}`} />
                            {item.trackCode}
                          </span>
                        )}
                        <h3 className="font-display text-base md:text-lg font-bold text-ink leading-snug">
                          {item.event}
                        </h3>
                      </div>

                      {item.subtitle && (
                        <p className="text-sm italic text-ink-secondary mt-1">
                          {item.subtitle}
                        </p>
                      )}

                      {item.format && (
                        <p className="text-xs text-ink-muted mt-1.5 font-mono-code">
                          Format: {item.format}
                        </p>
                      )}

                      {(item.moderator || (item.speakers && item.speakers.length > 0)) && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {item.moderator && (
                            <SpeakerBadge person={item.moderator} isModerator />
                          )}
                          {item.speakers?.map((sp, sIdx) => (
                            <SpeakerBadge key={`${sp.name}-${sIdx}`} person={sp} />
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Core Agenda Topics Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="summit-card overflow-hidden">
              <div className="tricolor-bar" />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-hairline">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-saffron-600 dark:text-saffron-400" />
                    <h3 className="font-display text-lg font-bold text-ink">
                      Expected Outcomes
                    </h3>
                  </div>
                  <span className="font-mono-code text-xs text-indiaGreen-600 dark:text-emerald-400 font-semibold">
                    0{AGENDA_TOPICS.length}
                  </span>
                </div>

                <ol className="space-y-3.5">
                  {AGENDA_TOPICS.map((topic, index) => (
                    <li key={topic} className="flex items-start gap-3">
                      <span className="font-mono-code text-xs font-semibold text-saffron-600 dark:text-saffron-400 mt-0.5 shrink-0">
                        0{index + 1}
                      </span>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {topic}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="mt-6 pt-4 border-t border-hairline flex items-center gap-2 text-xs text-ink-muted font-mono-code">
                  <Clock className="w-3.5 h-3.5 text-indiaGreen-600 dark:text-emerald-400" />
                  <span>Registration opens 09:00 AM IST both days</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Agenda;
