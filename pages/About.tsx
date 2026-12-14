import React from 'react';
import PageHeader from '../components/PageHeader';
import AboutContent from '../components/About';
import Leadership from '../components/Leadership';
import Committees from '../components/Committees';
import SocialWall from '../components/SocialWall';

const About: React.FC = () => {
  return (
    <div className="bg-canvas text-ink">
      <PageHeader
        title="About"
        highlight="The Centre"
        subtitle="Uniting student founders, deep-tech researchers, and venture leaders at Ramaiah University to build resilient enterprises for Viksit Bharat 2047."
      />
      <AboutContent />
      <Leadership />
      <SocialWall />
      <Committees />
    </div>
  );
};

export default About;
