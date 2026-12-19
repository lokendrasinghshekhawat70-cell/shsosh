import React from 'react';
import PageWrapper from '../components/common/PageWrapper';
import PortfolioSection from '../components/sections/PortfolioSection';

export default function PortfolioPage() {
  return (
    <PageWrapper>
      <div className="pt-28">
        <PortfolioSection />
      </div>
    </PageWrapper>
  );
}
