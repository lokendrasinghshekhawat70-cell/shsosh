import React from 'react';
import PageWrapper from '../components/common/PageWrapper';
import TechnologiesSection from '../components/sections/TechnologiesSection';
import WorkProcessSection from '../components/sections/WorkProcessSection';
import ContactSection from '../components/sections/ContactSection';

export default function TechnologiesPage() {
  return (
    <PageWrapper>
      <div className="pt-20">
        <TechnologiesSection />
        <WorkProcessSection />
        <ContactSection />
      </div>
    </PageWrapper>
  );
}
