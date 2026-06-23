"use client";
import { useRef, useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { SectionLabel } from '../../common';

const systems = [
  {
    num: '01',
    label: 'Marketplace Expansion',
    desc: 'Break into global platforms — Amazon, Flipkart, and beyond. We build and scale your marketplace presence from day one.',
    features: ['Platform Onboarding & Setup', 'Listing Optimization', 'Inventory Sync & Scaling'],
    tags: ['B2B & B2C', 'Global Reach', 'Channel Integration']
  },
  {
    num: '02',
    label: 'Brand & Commerce',
    desc: 'A storefront built to convert. High-performance e-commerce experiences designed around your customer journey and revenue.',
    features: ['High-Conversion UX/UI', 'Headless Commerce Architecture', 'Payment & Logistics Setup'],
    tags: ['Shopify Plus', 'Custom Stack', 'Conversion Optimized']
  },
  {
    num: '03',
    label: 'Growth & Promotion',
    highlight: true,
    desc: 'Paid ads, SEO, and organic systems that compound. We engineer growth channels that work around the clock.',
    features: ['Data-Driven Performance Marketing', 'Organic SEO & Content', 'Advanced Funnel Optimization'],
    tags: ['Paid Media', 'SEO/SEM', 'Growth Automation']
  },
  {
    num: '04',
    label: 'Optimization & Automation',
    desc: 'Eliminate friction and bottlenecks. We automate your operations so your team focuses on work that creates real value.',
    features: ['Workflow & Process Automation', 'Supply Chain Tech Integration', 'Custom Analytics Dashboards'],
    tags: ['ERP/CRM Sync', 'AI Workflows', 'Scale Ready']
  },
  {
    num: '05',
    label: 'Strategic Consult.',
    desc: 'Clarity before execution. We map your complete digital roadmap so every move is deliberate, measured, and scalable.',
    features: ['In-Depth Competitor Analysis', 'Tech Stack Selection', 'Comprehensive Growth Strategy'],
    tags: ['Roadmapping', 'Auditing', 'Market Entry']
  },
];

/* ─────────────────────────────────────────────────────────────────────────────
   Mobile Horizontal Swipe Grid
───────────────────────────────────────────────────────────────────────────── */
const MobileHorizontalGrid = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            setActiveIndex(index);
          }
        });
      },
      {
        root: container,
        threshold: 0.6,
      }
    );

    const children = container.querySelectorAll('.snap-center');
    children.forEach((child) => observer.observe(child));

    return () => observer.disconnect();
  }, []);

  const scrollTo = (index) => {
    const container = scrollRef.current;
    if (!container) return;
    const children = container.querySelectorAll('.snap-center');
    if (children[index]) {
      children[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  return (
    <div className="flex flex-col w-full pb-8">
      {/* Header */}
      <div className="header-block-sync w-full border-b border-gray-800 pb-12 pt-24 sm:pt-28">
        <SectionLabel text="What We Build" className="mb-6 sm:mb-8" />
        <h2 className="header-title-sync">
          <span className="block text-brand-white">FIVE SYSTEMS</span>
          <span className="block text-brand-white">FOR</span>
          <span className="block text-black" style={{ textShadow: '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6' }}>DIGITAL</span>
          <span className="block text-black" style={{ textShadow: '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6' }}>EXPANSION.</span>
        </h2>
      </div>

      {/* Horizontal Carousel */}
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar border-b border-gray-800"
      >
        {systems.map((item, idx) => {
          const isActive = activeIndex === idx;
          return (
            <div
              key={item.num}
              data-index={idx}
              className={`
                snap-center flex-shrink-0 w-[85vw] sm:w-[65vw]
                relative p-8 sm:p-10 flex flex-col
                min-h-[420px] sm:min-h-[460px]
                border-r border-gray-800 last:border-r-0
                transition-colors duration-500
                ${isActive ? 'bg-brand-white text-brand-black' : 'bg-transparent text-brand-white'}
              `}
            >
              {/* Top — number */}
              <span 
                className={`block text-[4rem] sm:text-[5rem] font-bold leading-none select-none mb-10 transition-all duration-500 ${isActive ? 'text-[#E6E6E6]' : 'text-[#282828]'}`}
                style={{
                  textShadow: isActive 
                    ? '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000'
                    : '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6'
                }}
              >
                {item.num}
              </span>

              {/* Bottom — bar + title + desc + arrow */}
              <div className="flex flex-col flex-grow mt-auto">
                {/* Decorative bar */}
                <div className={`w-6 h-[2px] mb-6 transition-colors duration-500 ${isActive ? 'bg-brand-black' : 'bg-brand-white'}`} />

                {/* Title */}
                <h3 className={`text-lg sm:text-xl font-bold uppercase tracking-widest leading-snug mb-4 transition-colors duration-500 ${isActive ? 'text-brand-black' : 'text-brand-white'}`}>
                  {item.label}
                </h3>

                {/* Description */}
                <p className={`text-sm sm:text-lg leading-relaxed mb-8 transition-colors duration-500 ${isActive ? 'text-gray-700' : 'text-gray-400'}`}>
                  {item.desc}
                </p>

                {/* Arrow */}
                <div className="mt-auto pt-4">
                  <div className={`w-10 h-10 border flex items-center justify-center rounded-sm transition-colors duration-500 ${isActive ? 'border-brand-black text-brand-black' : 'border-gray-700 text-brand-white'}`}>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Navigation & CTA */}
      <div className="flex flex-col items-center mt-12 px-6 sm:px-12 w-full gap-8">
        
        {/* Dots */}
        <div className="flex gap-4">
          {systems.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollTo(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ease-out border border-brand-white active:scale-95 ${
                activeIndex === idx 
                  ? 'bg-brand-white scale-110' 
                  : 'bg-transparent hover:bg-white/20'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* CTA Button */}
        <Link href="/solutions" className="block w-full sm:w-auto px-8 py-4 bg-brand-white text-brand-black font-bold uppercase tracking-widest text-[13px] hover:bg-gray-200 transition-all duration-300 ease-out active:scale-95 text-center">
          Explore Business Solutions
        </Link>

      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   Desktop / medium — Interactive Tabbed Display
───────────────────────────────────────────────────────────────────────────── */
const DesktopInteractiveGrid = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="hidden md:flex border-b-[12px] border-brand-black bg-brand-black flex-col">
      {/* Header */}
      <div className="px-8 md:px-12 lg:px-16 pt-36 pb-12 border-b border-gray-900">
        <SectionLabel text="What We Build" className="mb-6" />
        <h2 className="header-title-sync">
          <span className="block text-brand-white">ECOSYSTEM</span>
          <span className="block text-black" style={{ textShadow: '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6' }}>CAPABILITIES.</span>
        </h2>
      </div>

      {/* Main Container */}
      <div className="flex flex-col lg:flex-row w-full min-h-[600px] border-b border-gray-900">
        
        {/* Left: Navigation List */}
        <div className="w-full lg:w-[40%] flex flex-col bg-brand-white lg:border-r border-gray-300">
          {systems.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div 
                key={item.num}
                onClick={() => setActiveIndex(idx)}
                className={`flex-1 flex flex-col justify-center cursor-pointer border-b border-gray-200 px-8 py-6 transition-colors duration-300 relative group ${isActive ? 'bg-gray-50' : 'bg-brand-white hover:bg-gray-50'}`}
              >
                {/* Active Indicator (Bar + Shadow) */}
                <div className={`absolute left-0 top-0 bottom-0 flex transition-all duration-300 origin-left ${isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}`}>
                  <div className="w-2 h-full bg-brand-black relative z-10 shadow-[2px_0_8px_rgba(0,0,0,0.15)]"></div>
                  <div className="w-12 h-full bg-gradient-to-r from-black/15 to-transparent"></div>
                </div>

                <div className={`flex items-center w-full transition-transform duration-300 relative z-10 ${isActive ? 'translate-x-4' : 'group-hover:translate-x-2'}`}>
                  {/* Number */}
                  <span className={`text-4xl lg:text-5xl font-black w-14 shrink-0 transition-colors duration-300 ${isActive ? 'text-brand-black' : 'text-brand-white group-hover:text-gray-50'}`} style={{ textShadow: isActive ? 'none' : '-1px -1px 0 #ccc, 1px -1px 0 #ccc, -1px 1px 0 #ccc, 1px 1px 0 #ccc' }}>
                    {item.num}
                  </span>
                  
                  {/* Vertical Line */}
                  <div className={`w-[2px] h-10 mx-6 shrink-0 transition-colors duration-300 ${isActive ? 'bg-brand-black' : 'bg-gray-200'}`}></div>
                  
                  {/* Title */}
                  <h3 className={`text-xl lg:text-2xl font-bold uppercase tracking-wide leading-snug transition-colors duration-300 ${isActive ? 'text-brand-black' : 'text-gray-400 group-hover:text-gray-600'}`}>
                    {item.label}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Detailed Content Display */}
        <div className="w-full lg:w-[60%] min-h-[500px] lg:min-h-auto bg-[#050505] relative overflow-hidden flex items-center justify-center p-8 lg:p-12 xl:p-16 border-t lg:border-t-0 border-gray-900">
          
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 z-0" style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.2 }}></div>
          
          {/* Glowing orb */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-white opacity-[0.03] blur-[120px] rounded-full pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          
          {systems.map((item, idx) => {
            const isActive = activeIndex === idx;
            if (!isActive) return null;
            return (
              <div 
                key={`content-${item.num}`}
                className="flex flex-col w-full max-w-3xl relative z-10"
                style={{ animation: 'fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
              >
                {/* Top Label & Number */}
                <div className="flex items-center mb-6">
                  <span className="text-5xl sm:text-6xl font-black text-[#050505]" style={{ textShadow: '-1px -1px 0 rgba(255,255,255,0.1), 1px -1px 0 rgba(255,255,255,0.1), -1px 1px 0 rgba(255,255,255,0.1), 1px 1px 0 rgba(255,255,255,0.1)' }}>{item.num}</span>
                </div>
                
                {/* Main Content */}
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight mb-4 text-brand-white leading-none">
                  {item.label}
                </h3>
                
                <p className="text-base sm:text-lg lg:text-xl text-gray-400 leading-relaxed font-light mb-8 max-w-2xl">
                  {item.desc}
                </p>

                {/* Features & Tags */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 border-t border-gray-800 pt-8">
                  <div>
                    <h4 className="text-white text-xs font-bold tracking-widest uppercase mb-4 opacity-60">Core Capabilities</h4>
                    <ul className="space-y-3">
                      {item.features.map((feat, i) => (
                        <li key={i} className="flex items-start text-gray-300 text-sm">
                          <div className="mt-1 mr-3 flex-shrink-0">
                            <ArrowRight className="w-3.5 h-3.5 text-brand-white" />
                          </div>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-white text-xs font-bold tracking-widest uppercase mb-4 opacity-60">Technologies & Focus</h4>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag, i) => (
                        <span key={i} className="px-3 py-1.5 border border-gray-800 rounded-sm text-[10px] font-bold tracking-widest uppercase text-gray-400 bg-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-auto pt-2">
                  <Link href="/solutions" className="group flex items-center gap-4 text-brand-white font-bold tracking-widest uppercase text-xs w-max">
                    <span className="border-b border-transparent group-hover:border-brand-white transition-colors duration-300 pb-1">Explore Capability</span>
                    <div className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center group-hover:bg-brand-white group-hover:text-brand-black transition-all duration-300">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   Main export — switches between Desktop grid and Mobile layout based on
   whether the 5-column grid would overflow (card width < 140px each).
───────────────────────────────────────────────────────────────────────────── */
export const SystemsSection = () => {
  const gridRef = useRef(null);
  const [useAccordion, setUseAccordion] = useState(false);

  useEffect(() => {
    const check = () => {
      const container = gridRef.current;
      if (!container) return;
      setUseAccordion(container.clientWidth < 700);
    };

    check();
    window.addEventListener('resize', check);

    let ro;
    if (typeof ResizeObserver !== 'undefined' && gridRef.current) {
      ro = new ResizeObserver(check);
      ro.observe(gridRef.current);
    }

    return () => {
      window.removeEventListener('resize', check);
      ro?.disconnect();
    };
  }, []);

  return (
    <section ref={gridRef} className="bg-brand-black text-brand-white border-b border-gray-800">
      {useAccordion ? <MobileHorizontalGrid /> : <DesktopInteractiveGrid />}
    </section>
  );
};
