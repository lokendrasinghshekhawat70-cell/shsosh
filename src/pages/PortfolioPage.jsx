import React from 'react';
import PageWrapper from '../components/common/PageWrapper';
import PortfolioSection from '../components/sections/PortfolioSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';

export default function PortfolioPage() {
  return (
    <PageWrapper>
      <div className="pt-20">
        <PortfolioSection />
        <TestimonialsSection />
      </div>
    </PageWrapper>
  );
}
