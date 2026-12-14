import React, { ReactNode } from 'react';
import AnimatedContent from './AnimatedContent';

interface SectionWrapperProps {
  children: ReactNode;
  id?: string;
  className?: string;
  delay?: number;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({
  children,
  id,
  className = '',
  delay = 0,
}) => {
  return (
    <section
      id={id}
      className={`relative py-16 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto scroll-mt-28 ${className}`}
    >
      <AnimatedContent
        distance={50}
        direction="vertical"
        duration={0.75}
        ease="power3.out"
        initialOpacity={0.15}
        scale={0.98}
        delay={delay}
        threshold={0.1}
      >
        {children}
      </AnimatedContent>
    </section>
  );
};

export default SectionWrapper;
