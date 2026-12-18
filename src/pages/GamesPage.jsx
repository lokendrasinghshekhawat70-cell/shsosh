import React from 'react';
import PageWrapper from '../components/common/PageWrapper';
import GameShowcaseSection from '../components/sections/GameShowcaseSection';
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection';
import ContactSection from '../components/sections/ContactSection';

export default function GamesPage() {
  return (
    <PageWrapper>
      <div className="pt-20">
        <GameShowcaseSection />
        <WhyChooseUsSection />
        <ContactSection />
      </div>
    </PageWrapper>
  );
}
