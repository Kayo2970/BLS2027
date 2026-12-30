import React from 'react';
import PageHeader from '../components/PageHeader';
import RegisterContent from '../components/RegisterContent';
import FAQ from '../components/FAQ';

const Register: React.FC = () => {
  return (
    <>
      <PageHeader
        eyebrow="Registration Opening Soon"
        title="Delegate"
        highlight="Registration"
        subtitle="Registration is not open yet. Delegate passes and prices are coming soon for Bharat Lead Summit 2027 at Ramaiah University, Bengaluru."
      />
      <RegisterContent />
      <FAQ />
    </>
  );
};

export default Register;
