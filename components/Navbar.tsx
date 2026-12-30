import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Monitor, Moon, Sun, type LucideIcon } from 'lucide-react';
import CardNav, { CardNavItem } from './CardNav';
import { ThemeMode, useTheme } from './ThemeContext';
import { BROCHURE_URL, LOGO_URL } from '../constants';

interface RouterLinkAdapterProps {
  href?: string;
  className?: string;
  children?: React.ReactNode;
  [key: string]: unknown;
}

const RouterLinkAdapter: React.FC<RouterLinkAdapterProps> = ({
  href = '/',
  className,
  children,
  ...rest
}) => {
  const isExternal = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');
  if (isExternal) {
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className={className}
        {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className} {...(rest as Record<string, unknown>)}>
      {children}
    </Link>
  );
};

const THEME_OPTIONS: Array<{
  value: ThemeMode;
  label: string;
  Icon: LucideIcon;
}> = [
  { value: 'auto', label: 'Auto', Icon: Monitor },
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
];

const getNavCards = (isDark: boolean): CardNavItem[] => [
  {
    label: 'About & Governance',
    description: 'Vision, leadership messages, and the organizing councils.',
    bgColor: isDark
      ? 'linear-gradient(180deg, #9A3412 0%, #5C1D08 100%)'
      : 'linear-gradient(180deg, #FFF7ED 0%, #FFEDD5 100%)',
    textColor: isDark ? '#FFF7ED' : '#0B1F5C',
    links: [
      { label: 'Vision & Mission', href: '/about#about' },
      { label: 'Leadership', href: '/about#leadership' },
      { label: 'Committees', href: '/about#committees' },
    ],
  },
  {
    label: 'The Summit 2027',
    description: 'Engagement activities, keynotes, speaker lineup, and past legacy.',
    bgColor: isDark
      ? 'linear-gradient(180deg, #112563 0%, #091540 100%)'
      : 'linear-gradient(180deg, #0B1F5C 0%, #091540 100%)',
    textColor: '#F1F5FF',
    links: [
      { label: 'Summit Agenda', href: '/summit#agenda' },
      { label: 'Speakers', href: '/summit#speakers' },
      { label: 'Gallery', href: '/summit#gallery' },
      { label: 'Past Initiatives', href: '/past-initiatives' },
    ],
  },
  {
    label: 'Partner & Connect',
    description: 'Sponsorship tiers, campus venue, and summit brochure.',
    bgColor: isDark
      ? 'linear-gradient(180deg, #0E6B05 0%, #0A5204 100%)'
      : 'linear-gradient(180deg, #138808 0%, #0E6B05 100%)',
    textColor: '#FFFFFF',
    links: [
      { label: 'Sponsorship', href: '/sponsorship' },
      { label: 'Contact & Venue', href: '/contact' },
      { label: 'Summit Brochure', href: BROCHURE_URL },
    ],
  },
];

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { mode, resolvedTheme, setMode, cycleMode } = useTheme();
  const isDark = resolvedTheme === 'dark';

  const navCards = useMemo(() => getNavCards(isDark), [isDark]);

  const currentOption = THEME_OPTIONS.find((opt) => opt.value === mode) ?? THEME_OPTIONS[0];
  const nextOption =
    THEME_OPTIONS[(THEME_OPTIONS.findIndex((opt) => opt.value === mode) + 1) % THEME_OPTIONS.length];
  const CurrentIcon = currentOption.Icon;

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  const themeCycleButton = (
    <button
      type="button"
      onClick={(e) => cycleMode(e)}
      aria-label={`Color theme: ${currentOption.label} (${resolvedTheme}). Switch to ${nextOption.label}`}
      title={`Theme: ${currentOption.label} — Click for ${nextOption.label}`}
      className="inline-flex h-[calc(var(--cn-bar)_-_var(--cn-inset)*2)] items-center gap-1.5 rounded-[calc(var(--cn-radius)_-_var(--cn-inset))] border border-[var(--cn-edge)] px-2.5 sm:px-3 text-xs font-mono-code font-semibold tracking-wide text-[var(--cn-text)] [background:none] hover:[background:var(--cn-hover)] transition-colors duration-200 cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cn-ring)] shrink-0"
    >
      <CurrentIcon
        className={`w-3.5 h-3.5 shrink-0 ${
          isDark ? 'text-saffron-400' : 'text-saffron-600'
        }`}
        aria-hidden={true}
      />
      <span>{currentOption.label}</span>
    </button>
  );

  const mobileThemeSegmented = (
    <div
      role="group"
      aria-label="Color theme mode"
      className="grid grid-cols-3 gap-1 p-1 rounded-[calc(var(--cn-radius)_-_var(--cn-inset))] border border-[var(--cn-edge)] bg-[var(--cn-hover)]"
    >
      {THEME_OPTIONS.map(({ value, label, Icon }) => {
        const active = mode === value;
        return (
          <button
            key={value}
            type="button"
            onClick={(e) => setMode(value, e)}
            aria-pressed={active}
            tabIndex={open ? undefined : -1}
            className={`inline-flex items-center justify-center gap-1.5 h-9 rounded-[calc(var(--cn-radius)_-_var(--cn-inset)_-_3px)] text-xs font-mono-code font-semibold transition-all duration-150 cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--cn-ring)] ${
              active
                ? isDark
                  ? 'bg-[#173282] text-white shadow-sm ring-1 ring-blue-400/40'
                  : 'bg-white text-navy shadow-sm ring-1 ring-navy/10'
                : 'text-[var(--cn-muted)] hover:text-[var(--cn-text)]'
            }`}
          >
            <Icon
              className={`w-3.5 h-3.5 shrink-0 ${
                active ? (isDark ? 'text-saffron-400' : 'text-saffron-600') : ''
              }`}
              aria-hidden={true}
            />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      <div className="tricolor-bar pointer-events-auto" aria-hidden="true" />
      <div className="px-3 sm:px-6 pt-3 pointer-events-auto">
        <CardNav
          items={navCards}
          logo={
            <span className="inline-flex h-7 items-center gap-2.5">
              <img
                src={LOGO_URL}
                alt="BLS 2027"
                style={{ height: '28px', width: '28px' }}
                className="h-7 w-7 object-contain shrink-0 dark:bg-white/95 dark:rounded-md dark:p-0.5 transition-colors"
              />
              <span className="hidden sm:inline-flex flex-col leading-none text-left">
                <span className="font-display font-bold text-xs tracking-wider uppercase text-navy dark:text-ink-deep">
                  Bharat Lead Summit
                </span>
                <span className="font-mono-code text-[10px] tracking-widest text-saffron-600 dark:text-saffron-400 font-semibold">
                  EDITION 2027
                </span>
              </span>
            </span>
          }
          logoAlt="Bharat Lead Summit 2027 Home"
          logoHref="/"
          cta={{ label: 'Registration Opening Soon', href: '/register' }}
          headerRight={themeCycleButton}
          drawerFooter={mobileThemeSegmented}
          theme={resolvedTheme}
          surface="glass"
          openOn="click"
          cardEffect="rise"
          maxWidth={960}
          linkComponent={RouterLinkAdapter}
          open={open}
          onOpenChange={setOpen}
          ariaLabel="Main navigation"
        />
      </div>
    </header>
  );
};

export default Navbar;
