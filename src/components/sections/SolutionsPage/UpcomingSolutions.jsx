"use client";
import { useRef, useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { SectionLabel } from '../../common';

const upcomingSolutions = [
  {
    num: '01',
    tag: 'In Development',
    title: 'AI-Powered Analytics',
    shortTitle: 'AI Analytics',
    desc: 'Predictive insights and AI-driven reporting dashboards. Know what your customers want before they do.',
  },
  {
    num: '02',
    tag: 'Prototyping',
    title: 'B2B Wholesale Portals',
    shortTitle: 'B2B Wholesale',
    desc: 'Specialized commerce infrastructure for bulk ordering, tiered pricing, and corporate account management.',
  },
  {
    num: '03',
    tag: 'Design Phase',
    title: 'Mobile App Ecosystems',
    shortTitle: 'Mobile Apps',
    desc: 'Native iOS and Android applications perfectly synced with your central commerce database.',
  },
  {
    num: '04',
    tag: 'Architecting',
    title: 'Omnichannel Retail',
    shortTitle: 'Omnichannel',
    desc: 'Bridge the gap between physical retail POS systems and your digital storefront for unified inventory.',
  },
];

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
      <div className="w-full border-b border-gray-800 pb-12 pt-24 px-6 sm:px-12">
        <h2 className="header-title-sync text-[12vw] sm:text-[8vw]">
          <span className="block text-brand-white">UPCOMING</span>
          <span className="block text-black" style={{ textShadow: '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6' }}>SOLUTIONS.</span>
        </h2>
      </div>

      {/* Horizontal Carousel */}
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar border-b border-gray-800"
      >
        {upcomingSolutions.map((item, idx) => {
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
                className={`block text-[clamp(3.5rem,12vw,6rem)] font-black leading-none mb-8 transition-all duration-500 ${isActive ? 'text-[#E6E6E6]' : 'text-[#222]'}`}
                style={{
                  textShadow: isActive 
                    ? '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000'
                    : '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6'
                }}
              >
                {item.num}
              </span>

              {/* Bottom — bar + tag + title + desc + arrow */}
              <div className="flex flex-col flex-grow mt-auto">
                <div className={`w-8 h-[2px] mb-4 transition-colors duration-500 ${isActive ? 'bg-brand-black' : 'bg-brand-white'}`} />
                <div className={`text-[clamp(0.7rem,2.5vw,0.9rem)] font-bold uppercase tracking-widest mb-2 transition-colors duration-500 ${isActive ? 'text-black/50' : 'text-white/50'}`}>
                  {item.tag}
                </div>
                <h3 className={`text-[clamp(1.5rem,5.5vw,2rem)] font-black uppercase tracking-widest mb-4 transition-colors duration-500 ${isActive ? 'text-brand-black' : 'text-brand-white'}`}>
                  {item.title}
                </h3>
                <p className={`text-[clamp(0.9rem,3.5vw,1.1rem)] leading-relaxed mb-6 transition-colors duration-500 ${isActive ? 'text-gray-700' : 'text-gray-400'}`}>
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

      {/* Mobile Navigation */}
      <div className="flex flex-col items-center mt-12 px-6 sm:px-12 w-full gap-8">
        <div className="flex gap-4">
          {upcomingSolutions.map((_, idx) => (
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
      </div>
    </div>
  );
};

const DesktopAccordionGrid = () => {
  const [clickedIndex, setClickedIndex] = useState(null);

  return (
    <div className="pb-16 bg-brand-black w-full">
      {/* Header */}
      <div className="px-8 md:px-12 lg:px-16 pt-24 pb-12">
        <h2 className="header-title-sync">
          <span className="block text-brand-white">UPCOMING</span>
          <span className="block text-black" style={{ textShadow: '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6' }}>SOLUTIONS.</span>
        </h2>
      </div>

      {/* Interactive Accordion Container */}
      <div className="px-8 md:px-12 lg:px-16 h-[600px] w-full" onMouseLeave={() => setClickedIndex(null)}>
        <div className="flex w-full h-full border border-gray-800 bg-[#0A0A0A] overflow-hidden group/container">
          {upcomingSolutions.map((item, idx) => {
            const isLight = idx % 2 === 0;
            return (
            <div 
              key={item.num}
              onClick={() => setClickedIndex(clickedIndex === idx ? null : idx)}
              data-active={clickedIndex === idx}
              className={`flex-1 hover:flex-[2.5] data-[active=true]:flex-[2.5] relative transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] border-r ${isLight ? 'border-gray-300 bg-brand-white text-brand-black' : 'border-gray-800 bg-brand-black text-brand-white'} last:border-r-0 group/item cursor-pointer overflow-hidden`}
            >
              {/* Background Glow on hover */}
              <div className={`absolute inset-0 bg-gradient-to-t ${isLight ? 'from-black/5' : 'from-white/10'} to-transparent opacity-0 group-hover/item:opacity-100 group-data-[active=true]/item:opacity-100 transition-opacity duration-700`} />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                {/* Top Section */}
                <div className="flex justify-between items-start">
                  <span className={`text-[clamp(2.5rem,4vw,5.5rem)] font-black leading-none transition-all duration-700 group-hover/item:scale-110 group-data-[active=true]/item:scale-110 origin-top-left ${isLight ? 'text-gray-300 group-hover/item:text-brand-black group-data-[active=true]/item:text-brand-black' : 'text-[#222] group-hover/item:text-brand-white group-data-[active=true]/item:text-brand-white'}`}>
                    {item.num}
                  </span>
                  <div className="opacity-0 group-hover/item:opacity-100 group-data-[active=true]/item:opacity-100 transition-all duration-700 translate-x-4 group-hover/item:translate-x-0 group-data-[active=true]/item:translate-x-0">
                    <div className={`text-[clamp(0.55rem,1vw,0.75rem)] font-bold px-2 py-1 rounded-sm uppercase tracking-widest whitespace-nowrap ${isLight ? 'bg-brand-black text-brand-white' : 'bg-brand-white text-brand-black'}`}>
                      {item.tag}
                    </div>
                  </div>
                </div>
                
                {/* Bottom Section */}
                <div className="flex flex-col mt-auto relative min-h-[160px] justify-end">
                  {/* Vertical Text (visible when collapsed) */}
                <div className="absolute bottom-0 left-0 origin-bottom-left -rotate-90 whitespace-nowrap opacity-100 group-hover/item:opacity-0 group-data-[active=true]/item:opacity-0 transition-opacity duration-300">
                  <h3 className={`text-[clamp(1rem,1.5vw,1.25rem)] font-bold uppercase tracking-widest ${isLight ? 'text-gray-400' : 'text-gray-600'}`}>
                    {item.shortTitle}
                  </h3>
                </div>

                {/* Full Content (visible when expanded) */}
                <div className="opacity-0 group-hover/item:opacity-100 group-data-[active=true]/item:opacity-100 transition-all duration-700 translate-y-8 group-hover/item:translate-y-0 group-data-[active=true]/item:translate-y-0 w-[260px] lg:w-[350px] xl:w-[400px]">
                  <div className={`w-12 h-1 mb-6 ${isLight ? 'bg-brand-black' : 'bg-brand-white'}`} />
                  <h3 className={`text-[clamp(1.5rem,2.5vw,2.5rem)] font-bold uppercase tracking-wide mb-4 ${isLight ? 'text-brand-black' : 'text-brand-white'}`}>
                    {item.title}
                  </h3>
                  <p className={`leading-relaxed text-[clamp(0.75rem,1.2vw,0.875rem)] ${isLight ? 'text-gray-600' : 'text-gray-400'}`}>
                    {item.desc}
                  </p>
                </div>
                </div>
              </div>
            </div>
          )})}
        </div>
      </div>
    </div>
  );
};

export const UpcomingSolutions = () => {
  const [useMobileLayout, setUseMobileLayout] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const check = () => {
      const container = containerRef.current;
      if (!container) return;
      setUseMobileLayout(container.clientWidth < 768);
    };
    
    check();
    window.addEventListener('resize', check);
    
    let ro;
    if (typeof ResizeObserver !== 'undefined' && containerRef.current) {
      ro = new ResizeObserver(check);
      ro.observe(containerRef.current);
    }
    
    return () => {
      window.removeEventListener('resize', check);
      if (ro) ro.disconnect();
    };
  }, []);

  return (
    <section ref={containerRef} className="bg-brand-black text-brand-white border-t border-gray-800">
      {useMobileLayout ? <MobileHorizontalGrid /> : <DesktopAccordionGrid />}
    </section>
  );
};
