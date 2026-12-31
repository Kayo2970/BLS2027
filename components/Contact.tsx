import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  AtSign,
  Map as MapIcon,
  ArrowUpRight,
  Download,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  SOCIAL_LINKS,
  CONTACT_EMAIL,
  WHATSAPP_NUMBER,
  LOGO_URL,
  BROCHURE_URL,
  SUMMIT_META,
  NAV_LINKS,
  DEVELOPER_CREDIT,
} from '../constants';

interface ContactProps {
  compact?: boolean;
}

const Contact: React.FC<ContactProps> = ({ compact = false }) => {
  const [mapActive, setMapActive] = useState(false);

  const formattedWhatsapp = WHATSAPP_NUMBER.startsWith('91')
    ? `+91 ${WHATSAPP_NUMBER.slice(2, 7)} ${WHATSAPP_NUMBER.slice(7)}`
    : `+${WHATSAPP_NUMBER}`;

  const socialItems = [
    { Icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
    { Icon: Instagram, href: SOCIAL_LINKS.instagram_bls, label: 'Summit Instagram' },
    { Icon: Instagram, href: SOCIAL_LINKS.instagram_leads, label: 'LEADS Instagram' },
    { Icon: Facebook, href: SOCIAL_LINKS.facebook, label: 'Facebook' },
    { Icon: Youtube, href: SOCIAL_LINKS.youtube, label: 'YouTube' },
    { Icon: AtSign, href: SOCIAL_LINKS.threads, label: 'Threads' },
  ];

  return (
    <footer
      id="contact"
      className="bg-navy-deep dark:bg-[#040A20] text-white border-t border-white/10 dark:border-hairline relative overflow-hidden"
    >
      <div className="h-[3px] w-full tricolor-bar" aria-hidden="true" />

      <div
        className={`max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 ${
          compact ? 'py-8' : 'pt-16 pb-10'
        }`}
      >
        {!compact && (
          <>
            {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand & Organizer */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center p-1 overflow-hidden">
                <img
                  src={LOGO_URL}
                  alt={SUMMIT_META.title}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight leading-none text-white">
                  BHARAT <span className="text-saffron-400">LEAD</span>
                </h2>
                <span className="font-mono-code text-[10px] tracking-[0.2em] uppercase text-white/70 inline-flex items-center gap-1.5 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                  {SUMMIT_META.theme} | 2027
                </span>
              </div>
            </Link>

            <p className="text-sm text-white/75 max-w-md leading-relaxed">
              {SUMMIT_META.tagline} Organized by Centre for Leadership Empowering Attitude
              Development for Sustainability ({SUMMIT_META.organizer}).
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              {socialItems.map(({ Icon, href, label }, idx) => (
                <a
                  key={idx}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center text-white/75 hover:text-white hover:bg-saffron-600 hover:border-saffron-600 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono-code text-xs uppercase tracking-[0.16em] text-white/55">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-white/75 hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/register"
                  className="text-saffron-400 hover:text-white font-semibold transition-colors inline-flex items-center gap-1"
                >
                  <span>Registration Opening Soon</span>
                  <ArrowUpRight size={14} />
                </Link>
              </li>
              <li>
                <a
                  href={BROCHURE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/75 hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <Download size={14} className="text-emerald-400" />
                  <span>Summit Brochure</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Venue */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-mono-code text-xs uppercase tracking-[0.16em] text-white/55">
              Contact &amp; Venue
            </h3>
            <ul className="space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <span className="p-2 rounded-lg bg-white/5 border border-white/15 text-saffron-400 shrink-0">
                  <Phone size={15} />
                </span>
                <div className="font-mono-code text-xs leading-relaxed space-y-0.5 pt-0.5">
                  <div>{formattedWhatsapp} (WhatsApp Desk)</div>
                  <div>+91 91106 73919</div>
                  <div>+91 80183 75553</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-2 rounded-lg bg-white/5 border border-white/15 text-emerald-400 shrink-0">
                  <Mail size={15} />
                </span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="pt-1 hover:text-white transition-colors break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-2 rounded-lg bg-white/5 border border-white/15 text-saffron-400 shrink-0">
                  <MapPin size={15} />
                </span>
                <p className="text-xs leading-relaxed text-white/75 pt-0.5">
                  <span className="text-white font-semibold block">{SUMMIT_META.venue}</span>
                  {SUMMIT_META.city}
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Map Card with Scroll-Trap Guard */}
        <div className="my-10 rounded-xl border border-white/15 dark:border-hairline bg-white/5 overflow-hidden relative h-56">
          <iframe
            title="Ramaiah University of Applied Sciences Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.082729289279!2d77.56345637507746!3d13.02941398729119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae17d967b55555%3A0x76f576d756d1180!2sUniversity%20House!5e0!3m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, pointerEvents: mapActive ? 'auto' : 'none' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          {!mapActive && (
            <div
              onClick={() => setMapActive(true)}
              className="absolute inset-0 bg-navy-deep/55 dark:bg-[#040A20]/65 flex items-center justify-center cursor-pointer hover:bg-navy-deep/40 dark:hover:bg-[#040A20]/45 transition-colors"
            >
              <button
                type="button"
                className="bg-navy-deep dark:bg-[#112563] text-white border border-white/25 dark:border-blue-400/35 px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 btn-tactile"
              >
                <MapIcon size={15} className="text-saffron-400" />
                <span>Click to Interact with Map</span>
              </button>
            </div>
          )}
        </div>
          </>
        )}

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/60 text-center md:text-left">
          <p>© 2027 {SUMMIT_META.organizer}. All rights reserved.</p>
          <p>
            {DEVELOPER_CREDIT.label}{' '}
            <a
              href={DEVELOPER_CREDIT.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-saffron-400 hover:text-white font-semibold underline decoration-saffron-400/50 underline-offset-4 hover:decoration-white transition-colors"
            >
              {DEVELOPER_CREDIT.name}
            </a>
          </p>
          <p className="font-mono-code text-[11px] uppercase tracking-[0.14em]">
            {SUMMIT_META.dates}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
