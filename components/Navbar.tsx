import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import CardNav, { CardNavItem } from './CardNav';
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

const NAV_CARDS: CardNavItem[] = [
  {
    label: 'About & Governance',
    description: 'Vision, leadership messages, and the organizing councils.',
    bgColor: 'linear-gradient(180deg, #FFF7ED 0%, #FFEDD5 100%)',
    textColor: '#0B1F5C',
    links: [
      { label: 'Vision & Mission', href: '/about#about' },
      { label: 'Leadership', href: '/about#leadership' },
      { label: 'Committees', href: '/about#committees' },
    ],
  },
  {
    label: 'The Summit 2027',
    description: 'Venture tracks, keynotes, speaker lineup, and past legacy.',
    bgColor: 'linear-gradient(180deg, #0B1F5C 0%, #091540 100%)',
    textColor: '#FFFFFF',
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
    bgColor: 'linear-gradient(180deg, #138808 0%, #0E6B05 100%)',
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

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      <div className="tricolor-bar pointer-events-auto" aria-hidden="true" />
      <div className="px-3 sm:px-6 pt-3 pointer-events-auto">
        <CardNav
          items={NAV_CARDS}
          logo={
            <span className="inline-flex h-7 items-center gap-2.5">
              <img
                src={LOGO_URL}
                alt="BLS 2027"
                style={{ height: '28px', width: '28px' }}
                className="h-7 w-7 object-contain shrink-0"
              />
              <span className="hidden sm:inline-flex flex-col leading-none text-left">
                <span className="font-display font-bold text-xs tracking-wider uppercase text-navy">
                  Bharat Lead Summit
                </span>
                <span className="font-mono-code text-[10px] tracking-widest text-saffron-600 font-semibold">
                  EDITION 2027
                </span>
              </span>
            </span>
          }
          logoAlt="Bharat Lead Summit 2027 Home"
          logoHref="/"
          cta={{ label: 'Register Now', href: '/register' }}
          theme="light"
          surface="glass"
          openOn="click"
          cardEffect="rise"
          maxWidth={960}
          accentColor="#C84B00"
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
