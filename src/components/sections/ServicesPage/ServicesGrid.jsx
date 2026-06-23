"use client";
import { useState, useRef, useEffect } from 'react';
import { servicesData } from './ServicesInteractive';
import { ArrowRight } from 'lucide-react';

export const ServicesGrid = () => {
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

  return (
    <section className="bg-brand-black text-brand-white py-24 sm:py-32 border-b border-gray-800">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-12 lg:px-20">
        
        {/* Section Heading */}
        <div className="mb-12 md:mb-20 header-block-sync px-0 sm:px-0 lg:px-0">
          <h2 className="header-title-sync max-w-5xl">
            <span className="block text-brand-white">ALL SERVICES.</span>
            <span className="block text-stroke-bg-dark">ONE GOAL.</span>
            <span className="block text-brand-white">YOUR GROWTH.</span>
          </h2>
        </div>

        {/* 12-Card Bento Grid (Carousel on Mobile) */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-4 md:pb-0 -mx-6 px-6 sm:-mx-12 sm:px-12 md:mx-0 md:px-0"
        >
          {servicesData.map((service, idx) => {
            const Icon = service.icon;
            return (
              <a 
                href={`#${service.id}`}
                key={service.id} 
                data-index={idx}
                className="flex-shrink-0 w-[85vw] sm:w-[60vw] md:w-full snap-center md:snap-align-none bg-[#0A0A0A] border border-gray-800 p-8 sm:p-10 flex flex-col group hover:bg-[#111] hover:border-brand-white transition-all duration-500 min-h-[320px] relative overflow-hidden cursor-pointer"
              >
                {/* Subtle top-light gradient on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-white to-transparent opacity-0 group-hover:opacity-100 transform -translate-y-full group-hover:translate-y-0 transition-all duration-500"></div>

                <div className="mb-8 text-brand-white transform group-hover:scale-110 group-hover:-translate-y-1 origin-top-left transition-all duration-500">
                  <Icon className="w-8 h-8" strokeWidth={1.5} />
                </div>
                
                <h3 className="text-xl font-bold uppercase tracking-widest mb-4 pr-8 text-brand-white transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-sm text-gray-500 leading-relaxed mt-auto group-hover:text-gray-400 transition-colors duration-300 mb-6">
                  {service.shortDesc}
                </p>

                {/* Animated Explore Button (Always visible on mobile, hover on desktop) */}
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-widest uppercase text-brand-white opacity-100 translate-y-0 md:opacity-0 md:group-hover:opacity-100 transform md:translate-y-4 md:group-hover:translate-y-0 transition-all duration-500 mt-auto">
                  <span>Explore Service</span>
                  <div className="w-6 h-6 rounded-full border border-gray-700 flex items-center justify-center group-hover:bg-brand-white group-hover:text-brand-black transition-colors duration-500">
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Mobile Navigation Indicators */}
        <div className="flex flex-col items-center gap-4 mt-6 md:hidden">
          <div className="flex items-center gap-1.5">
            {servicesData.map((_, i) => (
              <div 
                key={i} 
                className={`h-1 transition-all duration-300 ${i === activeIndex ? 'w-8 bg-brand-white' : 'w-2 bg-gray-800'}`}
              ></div>
            ))}
          </div>
          <div className="text-[10px] font-bold tracking-widest font-mono text-gray-500">
            {String(activeIndex + 1).padStart(2, '0')} <span className="mx-1 text-gray-700">/</span> {servicesData.length}
          </div>
        </div>

      </div>
    </section>
  );
};
