import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  AtSign,
  MessageSquare,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ContactForm from '../components/ContactForm';
import FAQ from '../components/FAQ';
import { SOCIAL_LINKS, CONTACT_EMAIL, WHATSAPP_NUMBER, SUMMIT_META } from '../constants';

const ContactPage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const socialChannels = [
    { Icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
    { Icon: Instagram, href: SOCIAL_LINKS.instagram_bls, label: 'Summit Instagram' },
    { Icon: Instagram, href: SOCIAL_LINKS.instagram_leads, label: 'LEADS Centre Instagram' },
    { Icon: Facebook, href: SOCIAL_LINKS.facebook, label: 'Facebook' },
    { Icon: Youtube, href: SOCIAL_LINKS.youtube, label: 'YouTube' },
    { Icon: AtSign, href: SOCIAL_LINKS.threads, label: 'Threads' },
  ];

  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello BLS 2027 Team, I have an inquiry regarding the Entrepreneurship Summit.'
  )}`;

  return (
    <>
      <PageHeader
        title="Get in"
        highlight="Touch"
        subtitle="Connect with the Bharat Lead Summit 2027 organizing desk for delegate support, startup showcases, and partnerships."
      />

      <div className="bg-canvas relative py-16 border-t border-hairline overflow-hidden">
        <div className="absolute inset-0 bg-grid-architectural opacity-50 pointer-events-none" />

        <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left Column: Direct Channels & Venue */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0.2, y: 40, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              {/* Phone Desk */}
              <div className="summit-card summit-card-shimmer summit-card-accent p-6 group">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-saffron-50 border border-saffron-200 dark:bg-saffron-400/15 dark:border-saffron-400/30 text-saffron-600 dark:text-saffron-400 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <Phone size={20} />
                  </div>
                  <div className="flex-grow">
                    <span className="font-mono-code text-[11px] uppercase tracking-wider text-ink-muted">
                      Organizing Desk
                    </span>
                    <h4 className="font-display font-bold text-lg text-ink mt-0.5">Call Us</h4>
                    <div className="mt-2 space-y-1 font-mono-code text-sm text-ink-secondary">
                      <a
                        href="tel:+919110673919"
                        className="block hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors"
                      >
                        +91 91106 73919
                      </a>
                      <a
                        href="tel:+918018375553"
                        className="block hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors"
                      >
                        +91 80183 75553
                      </a>
                      <a
                        href="tel:+917899293097"
                        className="block hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors"
                      >
                        +91 78992 93097
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp Direct */}
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="summit-card summit-card-shimmer summit-card-green p-6 flex items-start gap-4 group block"
              >
                <div className="w-11 h-11 rounded-lg bg-indiaGreen-50 border border-indiaGreen-200 dark:bg-emerald-400/15 dark:border-emerald-400/30 text-indiaGreen-600 dark:text-emerald-400 group-hover:bg-indiaGreen-600 dark:group-hover:bg-emerald-600 group-hover:text-white group-hover:border-indiaGreen-600 dark:group-hover:border-emerald-500 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <MessageSquare size={20} />
                </div>
                <div className="flex-grow">
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-ink-muted">
                    Instant Desk
                  </span>
                  <h4 className="font-display font-bold text-lg text-ink mt-0.5">
                    WhatsApp Concierge
                  </h4>
                  <p className="text-sm text-ink-secondary mt-1">
                    Chat directly with our summit coordinators.
                  </p>
                </div>
                <ExternalLink
                  size={15}
                  className="text-ink-muted group-hover:text-indiaGreen-600 dark:group-hover:text-emerald-400 shrink-0 mt-1 transition-colors"
                />
              </a>

              {/* Email */}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="summit-card summit-card-shimmer summit-card-accent p-6 flex items-start gap-4 group block"
              >
                <div className="w-11 h-11 rounded-lg bg-subtle border border-hairline text-ink group-hover:bg-saffron-600 group-hover:text-white group-hover:border-saffron-600 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <Mail size={20} />
                </div>
                <div className="flex-grow min-w-0">
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-ink-muted">
                    Official Email
                  </span>
                  <h4 className="font-display font-bold text-lg text-ink mt-0.5">Email Us</h4>
                  <p className="text-sm text-ink-secondary mt-1 truncate group-hover:text-ink transition-colors">
                    {CONTACT_EMAIL}
                  </p>
                </div>
                <ExternalLink
                  size={15}
                  className="text-ink-muted group-hover:text-saffron-600 dark:group-hover:text-saffron-400 shrink-0 mt-1 transition-colors"
                />
              </a>

              {/* Venue Location */}
              <div id="location" className="summit-card summit-card-shimmer p-6 scroll-mt-24 group">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-subtle border border-hairline text-ink flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="font-mono-code text-[11px] uppercase tracking-wider text-ink-muted">
                      Summit Venue
                    </span>
                    <h4 className="font-display font-bold text-lg text-ink mt-0.5">Visit Us</h4>
                    <p className="text-sm font-semibold text-ink mt-1.5">{SUMMIT_META.venue}</p>
                    <p className="text-sm text-ink-secondary mt-1 leading-relaxed">
                      {SUMMIT_META.city}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="rounded-xl bg-navy-deep dark:bg-[#0D1F5C] text-white overflow-hidden border border-navy-deep dark:border-[#243E8F]">
                <div className="tricolor-bar h-1 w-full" />
                <div className="p-7">
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-saffron-400">
                    Community Channels
                  </span>
                  <h4 className="font-display font-bold text-xl mt-1 mb-2">Follow BLS 2027</h4>
                  <p className="text-sm text-white/80 mb-5">
                    Real-time updates on founder keynotes, pitch slots, and speaker announcements.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {socialChannels.map(({ Icon, href, label }, idx) => (
                      <a
                        key={idx}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={label}
                        aria-label={label}
                        className="btn-tactile w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-saffron-600 text-white border border-white/10 transition-colors"
                      >
                        <Icon size={18} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>

      <FAQ />
    </>
  );
};

export default ContactPage;
