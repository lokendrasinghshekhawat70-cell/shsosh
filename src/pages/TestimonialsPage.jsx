import React from 'react';
import PageWrapper from '../components/common/PageWrapper';
import TestimonialsSection from '../components/sections/TestimonialsSection';

export default function TestimonialsPage() {
  return (
    <PageWrapper>
      <div className="pt-28">
        <TestimonialsSection />
      </div>
    </PageWrapper>
  );
}
