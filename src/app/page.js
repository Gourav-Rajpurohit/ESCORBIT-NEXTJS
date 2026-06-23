import React from 'react';
import { HeroSection } from '@/components/sections/HomePage/HeroSection';
import { ChallengeSection } from '@/components/sections/HomePage/ChallengeSection';
import { SystemsSection } from '@/components/sections/HomePage/SystemsSection';
import { ApproachSection } from '@/components/sections/HomePage/ApproachSection';
import { ResultsSection } from '@/components/sections/HomePage/ResultsSection';
import { CtaFaqSection } from '@/components/sections/HomePage/CtaFaqSection';

export default function HomePage() {
  return (
    <div className="pt-16 lg:pt-20">
      <HeroSection />
      <ChallengeSection />
      <SystemsSection />
      <ApproachSection />
      <ResultsSection />
      <CtaFaqSection />
    </div>
  );
}
