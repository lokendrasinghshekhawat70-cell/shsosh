import React from 'react';
import PageWrapper from '../components/common/PageWrapper';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import ServicesSection from '../components/sections/ServicesSection';
import PortfolioSection from '../components/sections/PortfolioSection';
import GameShowcaseSection from '../components/sections/GameShowcaseSection';
import WorkProcessSection from '../components/sections/WorkProcessSection';
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import ContactSection from '../components/sections/ContactSection';

export default function HomePage() {
  return (
    <PageWrapper>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <GameShowcaseSection />
      <WorkProcessSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <ContactSection />
    </PageWrapper>
  );
}
