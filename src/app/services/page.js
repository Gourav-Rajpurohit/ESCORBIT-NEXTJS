import React from 'react';
import { ServicesHero } from '@/components/sections/ServicesPage/ServicesHero';
import { UpcomingServices } from '@/components/sections/ServicesPage/UpcomingServices';
import { ServicesInteractive } from '@/components/sections/ServicesPage/ServicesInteractive';
import { ServicesGrid } from '@/components/sections/ServicesPage/ServicesGrid';
import { ServicesCta } from '@/components/sections/ServicesPage/ServicesCta';

export default function ServicesPage() {
  return (
    <div className="pt-16 lg:pt-20 bg-brand-black min-h-screen">
      <ServicesHero />
      <UpcomingServices />
      <ServicesInteractive />
      <ServicesGrid />
      <ServicesCta />
    </div>
  );
}
