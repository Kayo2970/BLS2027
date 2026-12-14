import React from 'react';
import PageHeader from '../components/PageHeader';
import PastInitiativesContent from '../components/PastInitiativesContent';

const PastInitiatives: React.FC = () => {
  return (
    <div className="bg-canvas text-ink">
      <PageHeader
        title="Our Past"
        highlight="Initiatives"
        subtitle="A proven track record of national conclaves, regional startup meets, and founder dialogues hosted by the LEADS Next Gen Centre."
      />
      <PastInitiativesContent />
    </div>
  );
};

export default PastInitiatives;
