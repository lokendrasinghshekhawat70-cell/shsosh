import React from 'react';
import PageWrapper from '../components/common/PageWrapper';
import ContactSection from '../components/sections/ContactSection';

export default function ContactPage() {
  return (
    <PageWrapper>
      <div className="pt-20">
        <ContactSection />
      </div>
    </PageWrapper>
  );
}
