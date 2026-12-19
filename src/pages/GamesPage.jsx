import React from 'react';
import PageWrapper from '../components/common/PageWrapper';
import GameShowcaseSection from '../components/sections/GameShowcaseSection';

export default function GamesPage() {
  return (
    <PageWrapper>
      <div className="pt-28">
        <GameShowcaseSection />
      </div>
    </PageWrapper>
  );
}
