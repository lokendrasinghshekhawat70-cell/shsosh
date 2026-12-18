import React from 'react';
import PageWrapper from '../components/common/PageWrapper';
import AboutSection from '../components/sections/AboutSection';
import WorkProcessSection from '../components/sections/WorkProcessSection';
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection';

export default function AboutPage() {
  return (
    <PageWrapper>
      <div className="pt-20">
        <AboutSection />
        <WhyChooseUsSection />
        <WorkProcessSection />
      </div>
    </PageWrapper>
  );
}
