import React from 'react';
import PageHeader from '../components/PageHeader';
import SponsorshipContent from '../components/Sponsorship';
import Partners from '../components/Partners';

const Sponsorship: React.FC = () => {
  return (
    <>
      <PageHeader
        title="Partner With"
        highlight="BLS 2027"
        subtitle="Align your brand with India's emerging founders, deep-tech builders, and venture capital leaders."
      />
      <Partners id="partners" showCollaborators={true} />
      <SponsorshipContent />
    </>
  );
};

export default Sponsorship;
