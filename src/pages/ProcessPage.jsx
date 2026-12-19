import React from 'react';
import PageWrapper from '../components/common/PageWrapper';
import WorkProcessSection from '../components/sections/WorkProcessSection';

export default function ProcessPage() {
  return (
    <PageWrapper>
      <div className="pt-28">
        <WorkProcessSection />
      </div>
    </PageWrapper>
  );
}
