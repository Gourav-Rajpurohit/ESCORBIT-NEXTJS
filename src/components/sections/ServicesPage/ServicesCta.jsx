"use client";
import Link from 'next/link';

export const ServicesCta = () => {
  return (
    <section className="bg-brand-white text-brand-black py-24 sm:py-32">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-12 lg:px-20 header-block-sync px-0 sm:px-0 lg:px-0">
        <div className="max-w-4xl">
          <h2 className="header-title-sync mb-6">
            <span className="block text-brand-black">LET'S START</span>
            <span className="block text-stroke-bg-light">BUILDING.</span>
          </h2>
          <p className="text-fluid-body text-gray-600 mb-12">
            Book a free strategy call and we'll map out your custom digital expansion plan.
          </p>
          
          <Link href="/contact" className="px-10 py-5 bg-brand-black text-brand-white text-xs sm:text-sm font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors duration-300 w-full sm:w-auto text-center block">
            BOOK FREE STRATEGY CALL
          </Link>
        </div>
      </div>
    </section>
  );
};
