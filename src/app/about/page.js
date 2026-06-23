import React from 'react';
import { AboutHero } from '@/components/sections/AboutPage/AboutHero';
import { AboutMissionVision } from '@/components/sections/AboutPage/AboutMissionVision';
import { AboutValues } from '@/components/sections/AboutPage/AboutValues';
import { AboutTeam } from '@/components/sections/AboutPage/AboutTeam';
import { AboutCta } from '@/components/sections/AboutPage/AboutCta';

export default function AboutPage() {
  return (
    <div className="pt-16 lg:pt-20">
      <AboutHero />
      <AboutMissionVision />
      <AboutValues />
      <AboutTeam />
      <AboutCta />
    </div>
  );
}
