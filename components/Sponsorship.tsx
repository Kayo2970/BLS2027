import React from 'react';
import {
  Check,
  ShieldCheck,
  Star,
  FileDown,
  MessageSquare,
  ArrowUpRight,
  Globe,
  MapPin,
  Layers,
  Mic,
  Building2,
  GraduationCap,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SectionWrapper from './SectionWrapper';
import {
  SPONSORSHIP_MATRIX,
  BRAND_AMPLIFICATION,
  BROCHURE_URL,
  WHATSAPP_NUMBER,
} from '../constants';

interface SponsorshipCardProps {
  name: string;
  price: string;
  features: string[];
  isHighlighted?: boolean;
  badgeText?: string;
  description: string;
  onSelect: () => void;
}

const SponsorshipCard: React.FC<SponsorshipCardProps> = ({
  name,
  price,
  features,
  isHighlighted = false,
  badgeText,
  description,
  onSelect,
}) => {
  return (
    <div
      className={`summit-card p-7 flex flex-col justify-between relative h-full ${
        isHighlighted ? 'border-ember-600 ring-1 ring-ember-600/20' : 'summit-card-accent'
      }`}
    >
      {badgeText && (
        <div className="absolute -top-3 right-6 bg-ember-600 text-white px-3 py-1 rounded-full text-[11px] font-mono-code font-semibold uppercase tracking-wider flex items-center gap-1 shadow-sm">
          <Star size={11} fill="currentColor" />
          {badgeText}
        </div>
      )}

      <div>
        <div className="pb-6 mb-6 border-b border-hairline">
          <span
            className={`inline-block px-3 py-1 rounded-lg text-xs font-mono-code font-semibold uppercase tracking-wider mb-3 ${
              isHighlighted
                ? 'bg-ember-50 text-ember-700 border border-ember-200'
                : 'bg-subtle text-ink-secondary border border-hairline'
            }`}
          >
            {name}
          </span>
          <div className="font-mono-code text-3xl md:text-4xl font-bold text-ink tracking-tight">
            {price}
          </div>
          <p className="text-sm text-ink-secondary mt-2.5 leading-relaxed">{description}</p>
        </div>

        <ul className="space-y-3 mb-8">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-secondary">
              <Check size={15} className="text-ember-600 shrink-0 mt-0.5" />
              <span className="leading-snug">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={onSelect}
        className={`btn-tactile w-full py-3.5 px-4 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
          isHighlighted
            ? 'bg-ember-600 hover:bg-ember-700 text-white'
            : 'bg-ink hover:bg-ember-600 text-white'
        }`}
      >
        <span>Inquire for {name}</span>
        <ArrowUpRight size={16} />
      </button>
    </div>
  );
};

const Sponsorship: React.FC = () => {
  const navigate = useNavigate();

  const handleSelectPlan = (planName: string) => {
    navigate('/contact', { state: { plan: planName } });
  };

  const whatsappSponsorUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello BLS 2027 Team, we are interested in exploring Sponsorship & Partnership opportunities for the 2027 Entrepreneurship Summit.'
  )}`;

  const corporateDescriptions: Record<string, string> = {
    'Event Sponsor': 'High-visibility venue branding, exhibition stall, and delegate kit presence.',
    'Co-Sponsor': 'Main-stage screen recognition, inauguration video feature, and expo booth.',
    'Title Sponsor': 'Premier title association across all summit platforms and podium presence.',
    'Gold Sponsor': 'Panel speaker slot, Gala Dinner visibility, and full networking arena access.',
    'Platinum Sponsor':
      'Flagship Bharat Lead Award recognition, product launch slot, and exclusive Gala Dinner branding.',
  };

  const educationalDescriptions: Record<string, string> = {
    'Co-Host': 'Institutional co-host branding, panel speaking slot, and 20 delegate passes.',
    'Academic Sponsor':
      'Full academic partner recognition, conclave podium presence, and 30 delegate passes.',
  };

  const amplificationPillars = [
    {
      title: 'Digital Reach',
      code: 'AMP-01',
      icon: Globe,
      items: BRAND_AMPLIFICATION.digital,
    },
    {
      title: 'On-Ground Presence',
      code: 'AMP-02',
      icon: MapPin,
      items: BRAND_AMPLIFICATION.onGround,
    },
    {
      title: 'Legacy & Print',
      code: 'AMP-03',
      icon: Layers,
      items: BRAND_AMPLIFICATION.legacy,
    },
    {
      title: 'Venture Engagement',
      code: 'AMP-04',
      icon: Mic,
      items: BRAND_AMPLIFICATION.engagement,
    },
  ];

  return (
    <div className="bg-canvas relative border-t border-hairline overflow-hidden">
      <div className="absolute inset-0 bg-grid-architectural opacity-50 pointer-events-none" />

      <SectionWrapper id="sponsorship" className="scroll-mt-24 relative z-10">
        {/* Header + Action Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-14 border-b border-hairline">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface border border-hairline rounded-full text-xs font-mono-code font-medium text-ink-secondary uppercase tracking-wider mb-4">
              <ShieldCheck size={14} className="text-ember-600" />
              Partnership Matrix 2027
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-ink tracking-tight">
              Invest in India&apos;s Next{' '}
              <span className="text-ember-600">Venture Builders</span>
            </h2>
            <p className="text-ink-secondary text-base md:text-lg mt-4 leading-relaxed">
              Position your organization in front of startup founders, deep-tech researchers, institutional investors, and 1,500+ emerging leaders in Bengaluru.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={BROCHURE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-surface border border-hairline-strong hover:border-ink text-ink font-semibold text-sm"
            >
              <FileDown size={17} className="text-ember-600" />
              <span>Download Brochure</span>
            </a>
            <a
              href={whatsappSponsorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-ember-600 hover:bg-ember-700 text-white font-semibold text-sm"
            >
              <MessageSquare size={17} />
              <span>WhatsApp Partner Desk</span>
            </a>
          </div>
        </div>

        {/* Corporate & Startup Sponsorships */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-subtle border border-hairline flex items-center justify-center text-ember-600">
              <Building2 size={20} />
            </div>
            <div>
              <span className="font-mono-code text-xs uppercase tracking-wider text-ink-muted">
                Track 01
              </span>
              <h3 className="font-display text-2xl font-bold text-ink">
                {SPONSORSHIP_MATRIX.corporate.title}
              </h3>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPONSORSHIP_MATRIX.corporate.tiers.map((tier) => {
              const isPlatinum = tier.name.includes('Platinum');
              const isTitle = tier.name.includes('Title');
              const isGold = tier.name.includes('Gold');
              let badgeText: string | undefined;
              if (isPlatinum) badgeText = 'Flagship Tier';
              else if (isGold) badgeText = 'High Impact';
              else if (isTitle) badgeText = 'Exclusive';

              return (
                <SponsorshipCard
                  key={tier.name}
                  name={tier.name}
                  price={tier.price}
                  features={tier.benefits}
                  isHighlighted={isPlatinum || isGold}
                  badgeText={badgeText}
                  description={
                    corporateDescriptions[tier.name] ||
                    'Strategic brand visibility and founder-stage engagement.'
                  }
                  onSelect={() => handleSelectPlan(tier.name)}
                />
              );
            })}
          </div>
        </div>

        {/* Educational Institution Sponsorships */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-subtle border border-hairline flex items-center justify-center text-ember-600">
              <GraduationCap size={20} />
            </div>
            <div>
              <span className="font-mono-code text-xs uppercase tracking-wider text-ink-muted">
                Track 02
              </span>
              <h3 className="font-display text-2xl font-bold text-ink">
                {SPONSORSHIP_MATRIX.educational.title}
              </h3>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
            {SPONSORSHIP_MATRIX.educational.tiers.map((tier) => {
              const isAcademic = tier.name.includes('Academic');
              return (
                <SponsorshipCard
                  key={tier.name}
                  name={tier.name}
                  price={tier.price}
                  features={tier.benefits}
                  isHighlighted={isAcademic}
                  badgeText={isAcademic ? 'Recommended' : undefined}
                  description={
                    educationalDescriptions[tier.name] ||
                    'Academic consortium partnership and delegate access.'
                  }
                  onSelect={() => handleSelectPlan(tier.name)}
                />
              );
            })}
          </div>
        </div>

        {/* Brand Amplification Matrix */}
        <div className="mb-16 pt-12 border-t border-hairline">
          <div className="mb-10 max-w-2xl">
            <span className="font-mono-code text-xs uppercase tracking-wider text-ember-600 font-semibold">
              Brand Amplification
            </span>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-ink mt-1">
              Multi-Channel Partner Visibility
            </h3>
            <p className="text-ink-secondary text-sm md:text-base mt-2">
              Every partnership tier unlocks structured digital, on-ground, and venture-stage touchpoints across the two-day summit.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {amplificationPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.code} className="summit-card p-6 flex flex-col">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-lg bg-ember-50 border border-ember-200 text-ember-600 flex items-center justify-center">
                      <Icon size={18} />
                    </div>
                    <span className="font-mono-code text-xs text-ink-muted">{pillar.code}</span>
                  </div>
                  <h4 className="font-display text-lg font-bold text-ink mb-4">{pillar.title}</h4>
                  <ul className="space-y-2.5 text-sm text-ink-secondary">
                    {pillar.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check size={14} className="text-ember-600 shrink-0 mt-1" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Custom Partnership CTA Banner */}
        <div className="rounded-xl bg-ink text-white p-8 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-ink">
          <div className="max-w-2xl">
            <span className="font-mono-code text-xs uppercase tracking-wider text-ember-500">
              Custom Mandates
            </span>
            <h3 className="font-display text-2xl md:text-3xl font-bold mt-1">
              Looking for a Custom Startup Pitch or Track Sponsorship?
            </h3>
            <p className="text-white/75 text-sm md:text-base mt-2">
              Sponsor a dedicated Venture Pitch Room, Deep-Tech Masterclass, or Campus-to-Company Showcase tailored to your ecosystem goals.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectPlan('Custom Partnership Mandate')}
              className="btn-tactile px-5 py-3 rounded-lg bg-ember-600 hover:bg-ember-700 text-white font-semibold text-sm inline-flex items-center gap-2"
            >
              <span>Request Custom Proposal</span>
              <ArrowUpRight size={16} />
            </button>
            <a
              href={whatsappSponsorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/15 inline-flex items-center gap-2"
            >
              <MessageSquare size={16} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Sponsorship;
