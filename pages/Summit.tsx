import React from 'react';
import PageHeader from '../components/PageHeader';
import Agenda from '../components/Agenda';
import Highlights from '../components/Highlights';
import Speakers from '../components/Speakers';
import Gallery from '../components/Gallery';
import FAQ from '../components/FAQ';

const Summit: React.FC = () => {
  return (
    <div className="bg-canvas text-ink">
      <PageHeader
        title="The"
        highlight="Summit"
        subtitle="Two days of policy dialogues, DeepTech & AI panels, founder playbooks, investor dealrooms, and student venture showcases at Ramaiah University."
      />
      <Agenda />
      <Highlights showTitle={false} />
      <Speakers />
      <Gallery />
      <FAQ />
    </div>
  );
};

export default Summit;
