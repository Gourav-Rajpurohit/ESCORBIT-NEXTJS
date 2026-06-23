"use client";
import { useState, useRef } from 'react';
import Link from 'next/link';
import { 
  Globe, 
  Layout, 
  Palette, 
  Search, 
  Share2, 
  TrendingUp, 
  BarChart2, 
  Users,
  Settings,
  Cpu,
  ShoppingCart,
  Briefcase,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { SectionLabel } from '../../common';

const servicesData = [
  {
    id: 'website-presence',
    title: 'Website & Digital Presence',
    icon: Globe,
    shortDesc: 'Build a powerful, high-performance digital foundation.',
    description: 'We develop, modernize, and maintain high-performing websites and digital assets—from corporate sites to highly optimized landing pages.',
    features: [
      'Website Development (Corporate, Portfolio, Landing Pages)',
      'Website Enhancement & Modernization',
      'Ongoing Website Maintenance & Support',
      'Performance & Mobile Optimization',
      'Technical Support & Monitoring'
    ],
    stats: [
      { label: 'Sites Launched', value: '300+' },
      { label: 'Uptime', value: '99.9%' },
      { label: 'Speed Score', value: '95+' },
    ]
  },
  {
    id: 'ui-ux',
    title: 'UI/UX & Customer Experience',
    icon: Layout,
    shortDesc: 'Design intuitive experiences that users love.',
    description: 'We map customer journeys and design stunning, conversion-oriented interfaces that guide your users perfectly through their lifecycle.',
    features: [
      'UX Design & Customer Journey Mapping',
      'UI Design for Web & Mobile Apps',
      'UX/UI Audits & Usability Testing',
      'Conversion-Oriented Interface Design',
      'Service Experience Optimization'
    ],
    stats: [
      { label: 'Screens Designed', value: '10k+' },
      { label: 'Usability Lift', value: '45%' },
      { label: 'Retention Increase', value: '25%' },
    ]
  },
  {
    id: 'branding',
    title: 'Branding & Creative Services',
    icon: Palette,
    shortDesc: 'Stand out with a cohesive, memorable identity.',
    description: 'We build strong brand identities and design professional business assets, ensuring consistency across all your marketing channels.',
    features: [
      'Brand Identity & Positioning Support',
      'Graphic Design & Marketing Creatives',
      'Social Media & Digital Brand Assets',
      'Pitch Decks & Corporate Presentations',
      'Company Profiles & Brochures'
    ],
    stats: [
      { label: 'Brands Launched', value: '150+' },
      { label: 'Design Assets', value: '5k+' },
      { label: 'Brand Equity', value: '+80%' },
    ]
  },
  {
    id: 'search-visibility',
    title: 'Search Visibility Services',
    icon: Search,
    shortDesc: 'Rank higher and dominate search results.',
    description: 'Data-driven SEO strategies, local search optimization, and reputation management to ensure your business gets discovered by high-intent traffic.',
    features: [
      'Technical, On-Page & Local SEO',
      'Google Business Profile Optimization',
      'Business Directory Management',
      'Online Reputation & Review Management',
      'Digital Visibility Audits & Reporting'
    ],
    stats: [
      { label: 'Traffic Increase', value: '200%' },
      { label: 'Page 1 Rankings', value: '800+' },
      { label: 'Review Score Avg', value: '4.8' },
    ]
  },
  {
    id: 'social-media',
    title: 'Social Media Services',
    icon: Share2,
    shortDesc: 'Engage, connect, and grow your audience.',
    description: 'Strategic content planning and social media management to build communities, engage followers, and amplify your brand presence.',
    features: [
      'Social Media Account Management',
      'Content Planning & Community Engagement',
      'Social Media Creatives & Design',
      'Profile Optimization & Branding',
      'Audience Growth Strategies'
    ],
    stats: [
      { label: 'Followers Gained', value: '2M+' },
      { label: 'Engagement Rate', value: '14%' },
      { label: 'Posts Published', value: '10k+' },
    ]
  },
  {
    id: 'conversion-opt',
    title: 'Conversion Optimization',
    icon: TrendingUp,
    shortDesc: 'Convert traffic into leads and revenue.',
    description: 'We analyze user behavior and optimize funnels, landing pages, and lead capture systems to maximize your conversion rates.',
    features: [
      'Funnel Analysis & Optimization (CRO)',
      'Lead Capture & Form Optimization',
      'Landing Page & CTA Optimization',
      'Visitor Behavior & Customer Flow Analysis',
      'Conversion Tracking & Opportunity ID'
    ],
    stats: [
      { label: 'Avg Conversion', value: '24%' },
      { label: 'Leads Generated', value: '100k+' },
      { label: 'CPA Reduction', value: '35%' },
    ]
  },
  {
    id: 'analytics',
    title: 'Analytics & Reporting',
    icon: BarChart2,
    shortDesc: 'Data-driven insights for smarter decisions.',
    description: 'We set up precise tracking and build custom dashboards to give you real-time visibility into your business performance and growth.',
    features: [
      'Google Analytics & Tracking Configuration',
      'Event & Conversion Tracking Setup',
      'Business & Marketing Performance Reporting',
      'KPI & Executive Dashboards',
      'Growth Reports & Insights'
    ],
    stats: [
      { label: 'Events Tracked', value: '10M+' },
      { label: 'Dashboards Built', value: '200+' },
      { label: 'Data Accuracy', value: '99.9%' },
    ]
  },
  {
    id: 'crm',
    title: 'CRM & Customer Management',
    icon: Users,
    shortDesc: 'Organize leads and nurture relationships.',
    description: 'Custom CRM configurations and automated follow-up systems designed to streamline your sales pipeline and manage customer databases efficiently.',
    features: [
      'CRM Setup, Configuration & Customization',
      'Customer Database & Lead Management Systems',
      'Sales Pipeline Setup',
      'Lead Nurturing & Follow-Up Automation',
      'Customer Communication Systems'
    ],
    stats: [
      { label: 'Pipelines Built', value: '100+' },
      { label: 'Leads Managed', value: '500k+' },
      { label: 'Close Rate Lift', value: '20%' },
    ]
  },
  {
    id: 'automation',
    title: 'Automation Support',
    icon: Settings,
    shortDesc: 'Automate tasks and scale operations.',
    description: 'We build custom workflows and integrations that eliminate manual tasks, automate communications, and boost your team\'s productivity.',
    features: [
      'Business Workflow & Process Automation',
      'Email & WhatsApp Automation',
      'Customer Notification & Follow-Up Systems',
      'Appointment Booking Automation',
      'Internal Team Productivity Systems'
    ],
    stats: [
      { label: 'Hours Saved', value: '20k+' },
      { label: 'Errors Reduced', value: '99%' },
      { label: 'Workflows Active', value: '500+' },
    ]
  },
  {
    id: 'ai-services',
    title: 'AI-Powered Services',
    icon: Cpu,
    shortDesc: 'Leverage AI for efficiency and support.',
    description: 'Integrate intelligent automation into your business with AI chatbots, knowledge bases, and smart operational assistants.',
    features: [
      'AI Chatbot & Customer Support Integration',
      'AI Knowledge Bases & FAQ Systems',
      'AI Lead Qualification & Workflow Automation',
      'AI Business Assistants & Content Tools',
      'AI-Based Customer Engagement'
    ],
    stats: [
      { label: 'Queries Handled', value: '5M+' },
      { label: 'Response Time', value: '< 1s' },
      { label: 'Support Deflection', value: '60%' },
    ]
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Support',
    icon: ShoppingCart,
    shortDesc: 'Optimize your digital storefront and marketplaces.',
    description: 'Comprehensive support for your online store—from catalog management to checkout optimization and multi-channel marketplace strategies.',
    features: [
      'Store Operations & Catalog Management',
      'Storefront & Checkout Optimization',
      'Marketplace Listing Management (Amazon, etc.)',
      'Multi-Channel Store Management',
      'Product Discovery & Purchase Journey Opt.'
    ],
    stats: [
      { label: 'Revenue Lift', value: '30%' },
      { label: 'Cart Abandonment', value: '-15%' },
      { label: 'SKUs Managed', value: '50k+' },
    ]
  },
  {
    id: 'operations',
    title: 'Operations & Modernization',
    icon: Briefcase,
    shortDesc: 'Streamline processes and modernize legacy tech.',
    description: 'We document standard operating procedures and guide digital transformation to modernize your infrastructure and team workflows.',
    features: [
      'Process Documentation & SOP Development',
      'Workflow Mapping & Operational Assessments',
      'Digital Maturity & Transformation Planning',
      'Legacy System Modernization',
      'Digital Workspace & Tool Implementation'
    ],
    stats: [
      { label: 'Processes Mapped', value: '1k+' },
      { label: 'Efficiency Gain', value: '40%' },
      { label: 'Systems Migrated', value: '100+' },
    ]
  }
];

export { servicesData };

export const ServicesInteractive = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef(null);
  const sectionRef = useRef(null);
  const activeService = servicesData[activeIndex];

  const handleScroll = () => {
    const section = sectionRef.current;
    if (section && section.clientWidth >= 768) return; // Only apply scroll selection on mobile layout
    
    const container = scrollContainerRef.current;
    if (!container) return;

    // Center of the viewport relative to the container's scroll width
    const containerCenter = container.scrollLeft + container.clientWidth / 2;

    let closestIndex = 0;
    let minDistance = Infinity;

    // Find the button closest to the center
    const buttons = Array.from(container.children).filter(child => child.tagName === 'BUTTON');
    buttons.forEach((child, index) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const distance = Math.abs(containerCenter - childCenter);
      
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    if (closestIndex !== activeIndex) {
      setActiveIndex(closestIndex);
    }
  };

  return (
    <section ref={sectionRef} className="bg-brand-white text-brand-black pt-24 pb-20 border-b border-gray-300 overflow-hidden relative">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
        

        {/* Mobile Tag / Context Label */}
        <div className="flex items-center justify-between mb-6 w-full relative z-10 md:hidden pr-2">
          <span className="text-xs text-brand-white uppercase tracking-widest font-black border border-brand-black px-4 py-2 bg-brand-black">
            SERVICES OFFERED
          </span>
          <ArrowRight className="w-5 h-5 text-brand-black animate-pulse" />
        </div>

        {/* TABS (Interactive Command Center selector) */}
        <div className="relative mb-12">
          {/* Subtle fade edges to hint at scrollable content */}
          <div className="absolute top-0 left-0 bottom-0 w-12 bg-gradient-to-r from-brand-white to-transparent pointer-events-none z-20 md:hidden"></div>
          <div className="absolute top-0 right-0 bottom-0 w-12 bg-gradient-to-l from-brand-white to-transparent pointer-events-none z-20 md:hidden"></div>

          {/* Fixed Selection Cube (Mobile Only) */}
          <div className="absolute top-0 bottom-4 left-1/2 -translate-x-1/2 w-[140px] sm:w-[160px] bg-brand-black pointer-events-none z-0 md:hidden"></div>

          <div 
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto hide-scrollbar snap-x snap-mandatory px-1/2vw pb-4 sm:pb-0 sm:px-0 sm:border-b sm:border-gray-300 relative z-10"
          >
            {/* Start spacer for centering on mobile */}
            <div className="w-[30vw] sm:hidden flex-shrink-0"></div>

            {servicesData.map((service, idx) => {
              const isActive = activeIndex === idx;
              const Icon = service.icon;
              return (
                <button
                  key={service.id}
                  onClick={() => {
                    setActiveIndex(idx);
                    // On desktop, click still works. On mobile, we might want to smooth scroll to it
                    const section = sectionRef.current;
                    if (section && section.clientWidth < 768 && scrollContainerRef.current) {
                      const container = scrollContainerRef.current;
                      const buttons = Array.from(container.children).filter(c => c.tagName === 'BUTTON');
                      const targetButton = buttons[idx];
                      if (targetButton) {
                        const targetScroll = targetButton.offsetLeft - (container.clientWidth / 2) + (targetButton.offsetWidth / 2);
                        container.scrollTo({ left: targetScroll, behavior: 'smooth' });
                      }
                    }
                  }}
                  className={`snap-center min-w-[140px] sm:min-w-[160px] flex-shrink-0 flex flex-col items-center justify-center p-6 sm:border-b-2 transition-colors duration-200 z-10 ${
                    isActive 
                      ? 'text-brand-white sm:bg-brand-black sm:border-brand-black' 
                      : 'bg-transparent border-transparent text-gray-700 hover:text-brand-black opacity-80 hover:opacity-100'
                  }`}
                >
                  <Icon className="w-6 h-6 mb-3" strokeWidth={isActive ? 2 : 1.5} />
                  <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-center leading-tight">
                    {service.title.split(' ').map((word, i) => (
                      <span key={i} className="block">{word}</span>
                    ))}
                  </span>
                </button>
              );
            })}

            {/* End spacer for centering on mobile */}
            <div className="w-[30vw] sm:hidden flex-shrink-0"></div>
          </div>
          {/* Mobile bottom track line */}
          <div className="absolute bottom-4 left-0 right-0 h-[1px] bg-gray-300 sm:hidden"></div>
        </div>

        {/* INTERACTIVE CONTENT DISPLAY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-stretch border border-gray-300 bg-white relative overflow-hidden group/container">
          
          {/* Left Side: Details */}
          <div className="lg:col-span-5 flex flex-col relative z-10 p-8 sm:p-12 lg:p-16 lg:border-r border-gray-300 bg-[#F6F6F6]">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tighter mb-6 text-brand-black">
              {activeService.title}
            </h2>
            <p className="text-fluid-body text-gray-600 leading-relaxed mb-10">
              {activeService.description}
            </p>

            <ul className="space-y-5 mb-12 flex-grow">
              {activeService.features.map((feature, idx) => (
                <li key={idx} className="flex items-start text-sm sm:text-base text-gray-600">
                  <div className="mt-1 w-2 h-2 rounded-full bg-brand-black mr-4 flex-shrink-0"></div>
                  <span className="leading-tight">{feature}</span>
                </li>
              ))}
            </ul>

            <Link href="/solutions" className="self-start px-8 py-5 bg-brand-black text-brand-white text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors duration-300 flex items-center gap-4 group/btn inline-flex">
              VIEW PROCESS
              <span className="transform translate-x-0 group-hover/btn:translate-x-1 transition-transform duration-300">↗</span>
            </Link>
          </div>

          {/* Right Side: Mock UI Display */}
          <div className="lg:col-span-7 relative z-10 flex flex-col bg-white p-8 sm:p-12 lg:p-16 justify-between overflow-hidden">
            
            {/* Abstract Background Element for the Mock UI */}
            <div className="absolute inset-0 opacity-[0.2]" style={{ backgroundImage: 'linear-gradient(#E5E5E5 1px, transparent 1px), linear-gradient(90deg, #E5E5E5 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
            
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/3 w-[600px] h-[600px] pointer-events-none opacity-20">
              <div className="absolute inset-0 border border-gray-300 rounded-full animate-[spin_30s_linear_infinite]"></div>
              <div className="absolute inset-12 border border-gray-300 rounded-full animate-[spin_20s_linear_infinite_reverse]"></div>
              <div className="absolute inset-24 border border-brand-black rounded-full"></div>
            </div>

            <div className="relative z-10 max-w-lg mb-12">
              <div className="text-[10px] text-brand-white uppercase tracking-widest font-mono font-bold mb-6 border border-brand-black inline-block px-3 py-1 bg-brand-black">
                {activeService.id}_SYS.EXE
              </div>
              <h3 className="text-4xl sm:text-5xl font-black uppercase tracking-tighter leading-none mb-6">
                GROWING BUSINESSES THROUGH DIGITAL EXCELLENCE.
              </h3>
              <div className="w-16 h-1 bg-brand-black"></div>
            </div>

            {/* Stats Grid inside the mock UI */}
            <div className="relative z-10 grid grid-cols-3 gap-4 lg:gap-8 mt-auto">
              {activeService.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col border-t border-gray-300 pt-4">
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-black tracking-tighter mb-1">{stat.value}</span>
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
