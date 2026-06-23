import React from 'react';
import { SolutionsHeader } from '@/components/sections/SolutionsPage/SolutionsHeader';
import { SolutionBlock } from '@/components/sections/SolutionsPage/SolutionBlock';
import { UpcomingSolutions } from '@/components/sections/SolutionsPage/UpcomingSolutions';
import { SolutionsScrollSpyMobile } from '@/components/sections/SolutionsPage/SolutionsScrollSpyMobile';
import { SolutionsCta } from '@/components/sections/SolutionsPage/SolutionsCta';

export default function SolutionsPage() {
  const solutionsData = [
    {
      number: "01",
      systemLabel: "MOST POPULAR",
      title: "MARKETPLACE\nEXPANSION",
      description: "Amazon, Flipkart, Meesho, Myntra & more.\n\nFull catalog setup, ad management, order management - completely done for you.",
      listTitle: "Marketplace Services",
      listItems: [
        "Product listing & optimization",
        "Ad campaign setup & management",
        "Order & review management",
        "Multi-platform sync & reporting",
        "Inventory & warehouse sync",
        "Brand registry & protection"
      ],
      isReversed: false
    },
    {
      number: "02",
      title: "BRAND &\nCOMMERCE\nINFRASTRUCTURE",
      description: "Your 24/7 digital sales system\n\nHigh-converting websites and e-commerce built for speed, SEO and conversions.",
      listTitle: "Infrastructure Ecosystem",
      listItems: [
        "Custom UI/UX design",
        "SEO & performance optimization",
        "Payment gateway integration",
        "Mobile-first responsive build",
        "Custom CMS architecture",
        "API & third-party middleware"
      ],
      isReversed: true
    },
    {
      number: "03",
      title: "GROWTH &\nPROMOTION\nSYSTEMS",
      description: "Visibility that drives revenue\n\nWe improve digital reach, brand awareness, audience acquisition and your overall digital positioning across all channels.",
      listTitle: "Growth Architecture",
      listItems: [
        "Social media strategy",
        "Search & display advertising",
        "Content & brand positioning",
        "Multi-channel growth campaigns",
        "Retargeting & LTV optimization",
        "Influencer program management"
      ],
      isReversed: false
    },
    {
      number: "04",
      title: "OPTIMIZATION &\nAUTOMATION",
      description: "Systems that work while you sleep\n\nWorkflow automation, digital integrations and performance improvements that compound your results over time.",
      listTitle: "Automation Logic",
      listItems: [
        "Business workflow automation",
        "Digital system integrations",
        "Performance improvements",
        "Scalable operations design",
        "CRM & ERP implementation",
        "AI-driven task processing"
      ],
      isReversed: true
    },
    {
      number: "05",
      title: "STRATEGIC\nCONSULTATION",
      description: "Clarity before commitment\n\nWe map digital opportunities, identify expansion paths and build modernization strategies - so every decision is informed.",
      listTitle: "Strategic Deliverables",
      listItems: [
        "Digital opportunity audit",
        "Expansion strategy roadmap",
        "Platform recommendation",
        "Modernization blueprint",
        "Tech stack audit & migration",
        "Investment & ROI forecasting"
      ],
      isReversed: false
    }
  ];

  return (
    <div className="pt-16 lg:pt-20 bg-brand-black min-h-[100dvh] flex flex-col">
      <SolutionsHeader />
      
      {/* Mobile ScrollSpy UI */}
      <div className="block lg:hidden w-full">
        <SolutionsScrollSpyMobile data={solutionsData} />
      </div>

      {/* Desktop Blocks UI */}
      <div className="hidden lg:flex flex-col w-full">
        {solutionsData.map((data, index) => (
          <SolutionBlock 
            key={index}
            {...data}
          />
        ))}
      </div>
      
      <UpcomingSolutions />
      <SolutionsCta />
    </div>
  );
}
