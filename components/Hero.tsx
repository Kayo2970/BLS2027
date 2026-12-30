import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, FileText, MapPin, Building2 } from 'lucide-react';
import ParticleRays from './ParticleRays';
import TechText from './TechText';
import Counter from './Counter';
import { useTheme } from './ThemeContext';
import {
  SUMMIT_META,
  VENTURE_TRACKS,
  EVENT_TICKER_ITEMS,
  BROCHURE_URL,
} from '../constants';

const POWER3_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const TARGET_DATE_MS = new Date('2027-02-25T09:00:00+05:30').getTime();

const getTimeLeft = () => {
  const diff = Math.max(0, TARGET_DATE_MS - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const Hero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [countdown, setCountdown] = useState(getTimeLeft);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(max-width: 640px)').matches
      : false
  );
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const tickerLoop = [...EVENT_TICKER_ITEMS, ...EVENT_TICKER_ITEMS];

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
    const mq = window.matchMedia('(max-width: 640px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobileViewport(e.matches);
    setIsMobileViewport(mq.matches);
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  return (
    <section className="min-h-[100dvh] flex flex-col justify-between bg-surface dark:bg-canvas bg-grid-architectural pt-20 md:pt-24 relative overflow-hidden">
      {/* WebGL2 ParticleRays Hero Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <ParticleRays
          color="#f97316"
          particleColor="#10b981"
          angle={0}
          spread={2.1}
          particleCount={isMobileViewport ? 7500 : 16500}
          sparkle={1}
          rippleStrength={1}
          intro={true}
          length={0.6}
          originX={0.55}
          particleSize={1.4}
          lightMode={resolvedTheme === 'light'}
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-white/55 to-white/85 md:from-transparent md:via-white/20 md:to-white/45 dark:from-[#060E2B]/35 dark:via-[#060E2B]/60 dark:to-[#060E2B]/90 md:dark:from-[#060E2B]/15 md:dark:via-[#060E2B]/40 md:dark:to-[#060E2B]/75" />
      </div>

      <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex items-center py-10 md:py-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* Left Editorial Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.2, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: POWER3_OUT }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-saffron-50 border border-saffron-200 text-saffron-700 dark:bg-saffron-400/15 dark:border-saffron-400/30 dark:text-orange-300 font-mono-code text-xs uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-indiaGreen-500 dark:bg-emerald-400 animate-pulse" />
              <span>Theme 2027: {SUMMIT_META.theme}</span>
            </div>

            <div className="w-full h-24 sm:h-32 lg:h-36 mb-2">
              <TechText
                text="BUILD FOR BHARAT"
                fontFamily="'Bricolage Grotesque', sans-serif"
                fontWeight={800}
                fontSize={108}
                letterSpacing={-0.03}
                align="left"
                tricolor={true}
                accentColor={isDark ? '#FF9933' : '#C84B00'}
                reveal="letter"
                dashLength={4}
                dashGap={2}
                specks={12}
                intro="assemble"
                introDuration={3.2}
                speed={0.5}
                clickKick={true}
                guides={false}
              />
            </div>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-ink leading-tight tracking-tight mb-5">
              Scale for the World.
            </h1>

            <p className="text-lg sm:text-xl text-ink-secondary max-w-2xl leading-relaxed mb-6">
              {SUMMIT_META.subtitle}
            </p>

            {/* Live Countdown to Feb 25-26, 2027 */}
            <div className="mb-8 inline-flex flex-col gap-2.5 p-4 rounded-xl bg-surface/90 backdrop-blur-md border border-hairline shadow-ink-sm">
              <div className="flex items-center justify-between gap-4 font-mono-code text-[11px] uppercase tracking-wider text-ink-muted">
                <span>Countdown to Summit Launch</span>
                <span className="text-saffron-600 dark:text-saffron-400 font-semibold">Feb 25-26, 2027</span>
              </div>
              <div className="grid grid-cols-4 gap-3 sm:gap-4">
                {[
                  { label: 'Days', value: countdown.days, color: isDark ? '#FF9933' : '#C84B00' },
                  { label: 'Hours', value: countdown.hours, color: isDark ? '#F1F5FF' : '#0B1F5C' },
                  { label: 'Mins', value: countdown.minutes, color: isDark ? '#F1F5FF' : '#0B1F5C' },
                  { label: 'Secs', value: countdown.seconds, color: isDark ? '#34D399' : '#138808' },
                ].map(unit => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center px-2.5 sm:px-3.5 py-2 rounded-lg bg-canvas border border-hairline"
                  >
                    <Counter
                      value={unit.value}
                      minDigits={2}
                      fontSize={28}
                      fontWeight={700}
                      textColor={unit.color}
                      direction="down"
                      duration={0.55}
                      className="font-mono-code"
                    />
                    <span className="font-mono-code text-[10px] uppercase tracking-widest text-ink-muted mt-1">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link
                to="/register"
                className="btn-tactile inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-saffron-600 hover:bg-saffron-700 text-white font-semibold text-base shadow-ember-sm"
              >
                <span>Registration Opening Soon</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/summit"
                className="btn-tactile inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-surface border border-hairline-strong hover:border-navy dark:hover:border-saffron-400 text-ink font-semibold text-base shadow-ink-sm"
              >
                <span>Explore Summit Agenda</span>
              </Link>

              <a
                href={BROCHURE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold text-ink-secondary hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Summit Brochure</span>
              </a>
            </div>

            <div className="pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-ink-secondary">
              <div className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-saffron-600 dark:text-saffron-400 shrink-0 mt-0.5" />
                <span>{SUMMIT_META.dates}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-indiaGreen-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{SUMMIT_META.venue}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Building2 className="w-4 h-4 text-ink shrink-0 mt-0.5" />
                <span>{SUMMIT_META.organizer}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Architectural Data & Visual Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.2, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: POWER3_OUT }}
            className="lg:col-span-5"
          >
            <div className="summit-card summit-card-shimmer summit-card-accent bg-surface">
              <div className="tricolor-bar h-1 w-full" />
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-hairline pb-3.5 mb-4 font-mono-code text-xs text-ink-muted">
                  <span>BLS // 2027 VENTURE INDEX</span>
                  <span className="text-indiaGreen-600 dark:text-emerald-400 font-semibold">BENGALURU, IN</span>
                </div>

                <div className="relative rounded-xl overflow-hidden border border-hairline mb-5 aspect-[16/9] bg-subtle group">
                  <img
                    src="/images/core/og-banner.webp"
                    alt="Bharat Lead Summit 2027 Entrepreneurship Conclave"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-navy-deep/90 dark:bg-[#060E2B]/90 dark:border dark:border-blue-400/30 text-white font-mono-code text-[11px] tracking-wider uppercase">
                    RUAS Flagship Conclave
                  </div>
                </div>

                <div className="divide-y divide-hairline border border-hairline rounded-xl overflow-hidden">
                  {VENTURE_TRACKS.map((track, idx) => (
                    <div
                      key={track.code}
                      className="px-4 py-3 bg-surface hover:bg-canvas transition-colors flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`font-mono-code text-[11px] font-semibold ${
                              idx % 2 === 0
                                ? 'text-saffron-600 dark:text-saffron-400'
                                : 'text-indiaGreen-600 dark:text-emerald-400'
                            }`}
                          >
                            {track.code}
                          </span>
                          <span className="font-display font-bold text-sm text-ink truncate">
                            {track.name}
                          </span>
                        </div>
                        <p className="text-xs text-ink-muted truncate mt-0.5">{track.audience}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-3.5 border-t border-hairline flex items-center justify-between text-xs font-semibold">
                  <span className="text-ink-muted font-mono-code">4 DEDICATED TRACKS</span>
                  <Link
                    to="/summit#agenda"
                    className="inline-flex items-center gap-1.5 text-saffron-600 hover:text-saffron-700 dark:text-saffron-400 dark:hover:text-orange-300 transition-colors"
                  >
                    <span>View Full Schedule</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Live Architectural Ticker */}
      <div className="border-t border-hairline bg-surface/95 py-3.5 overflow-hidden relative z-10">
        <div className="flex w-max animate-marquee">
          {tickerLoop.map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-6 px-4 font-mono-code text-xs uppercase tracking-widest text-ink-secondary whitespace-nowrap"
            >
              <span>{item}</span>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  idx % 2 === 0 ? 'bg-saffron-400' : 'bg-indiaGreen-500 dark:bg-emerald-400'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
