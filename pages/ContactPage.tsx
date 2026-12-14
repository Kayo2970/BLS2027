import React from 'react';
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Left Column: Direct Channels & Venue */}
            <div className="space-y-5">
              {/* Phone Desk */}
              <div className="summit-card p-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-ember-50 border border-ember-200 text-ember-600 flex items-center justify-center shrink-0">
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
                        className="block hover:text-ember-600 transition-colors"
                      >
                        +91 91106 73919
                      </a>
                      <a
                        href="tel:+918018375553"
                        className="block hover:text-ember-600 transition-colors"
                      >
                        +91 80183 75553
                      </a>
                      <a
                        href="tel:+917899293097"
                        className="block hover:text-ember-600 transition-colors"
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
                className="summit-card summit-card-accent p-6 flex items-start gap-4 group block"
              >
                <div className="w-11 h-11 rounded-lg bg-subtle border border-hairline text-ink group-hover:bg-ember-600 group-hover:text-white group-hover:border-ember-600 flex items-center justify-center shrink-0 transition-colors">
                  <MessageSquare size={20} />
                </div>
                <div className="flex-grow">
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-ink-muted">
                    Instant Desk
                  </span>
                  <h4 className="font-display font-bold text-lg text-ink mt-0.5">WhatsApp Concierge</h4>
                  <p className="text-sm text-ink-secondary mt-1">
                    Chat directly with our summit coordinators.
                  </p>
                </div>
                <ExternalLink
                  size={15}
                  className="text-ink-muted group-hover:text-ember-600 shrink-0 mt-1 transition-colors"
                />
              </a>

              {/* Email */}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="summit-card summit-card-accent p-6 flex items-start gap-4 group block"
              >
                <div className="w-11 h-11 rounded-lg bg-subtle border border-hairline text-ink group-hover:bg-ember-600 group-hover:text-white group-hover:border-ember-600 flex items-center justify-center shrink-0 transition-colors">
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
                  className="text-ink-muted group-hover:text-ember-600 shrink-0 mt-1 transition-colors"
                />
              </a>

              {/* Venue Location */}
              <div id="location" className="summit-card p-6 scroll-mt-24">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-subtle border border-hairline text-ink flex items-center justify-center shrink-0">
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
              <div className="rounded-xl bg-ink text-white p-7 border border-ink">
                <span className="font-mono-code text-[11px] uppercase tracking-wider text-ember-500">
                  Community Channels
                </span>
                <h4 className="font-display font-bold text-xl mt-1 mb-2">Follow BLS 2027</h4>
                <p className="text-sm text-white/70 mb-5">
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
                      className="btn-tactile w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-ember-600 text-white border border-white/10 transition-colors"
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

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
