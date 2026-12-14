import React from 'react';
import PageHeader from '../components/PageHeader';
import RegisterContent from '../components/RegisterContent';
import FAQ from '../components/FAQ';

const Register: React.FC = () => {
  return (
    <>
      <PageHeader
        title="Delegate"
        highlight="Registration"
        subtitle="Reserve your seat at Bharat Lead Summit 2027. Founders, investors, and campus builders converge at Ramaiah University, Bengaluru."
      />
      <RegisterContent />
      <FAQ />
    </>
  );
};

export default Register;
