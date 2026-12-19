import React from 'react';
import PageWrapper from '../components/common/PageWrapper';
import HeroSection from '../components/sections/HeroSection';
import {
  GameDreamsSection,
  DomainsSection,
  SupportCtaSection,
} from '../components/sections/HomeHighlightsSection';
import ServicesSection from '../components/sections/ServicesSection';
import GameShowcaseSection from '../components/sections/GameShowcaseSection';
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import FaqSection from '../components/sections/FaqSection';

export default function HomePage() {
  return (
    <PageWrapper>
      <HeroSection />
      <GameDreamsSection />
      <ServicesSection />
      <DomainsSection />
      <GameShowcaseSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <FaqSection />
      <SupportCtaSection />
    </PageWrapper>
  );
}
