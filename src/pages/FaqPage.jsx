import React from 'react';
import PageWrapper from '../components/common/PageWrapper';
import FaqSection from '../components/sections/FaqSection';

export default function FaqPage() {
  return (
    <PageWrapper>
      <div className="pt-28">
        <FaqSection />
      </div>
    </PageWrapper>
  );
}
