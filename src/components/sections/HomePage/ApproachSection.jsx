"use client";
import { ArrowRight } from 'lucide-react';
import { SectionLabel } from '../../common';

// Number styles preserved exactly
const steps = [
  {
    num: '1',
    title: 'Analyze\nBusiness',
    dark: false,
    numClass: 'text-[#E6E6E6]',
    numShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000',
  },
  {
    num: '2',
    title: 'Build\nPresence',
    dark: true,
    numClass: 'text-[#282828]',
    numShadow: '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6',
  },
  {
    num: '3',
    title: 'Launch\nChannels',
    dark: false,
    numClass: 'text-[#E6E6E6]',
    numShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000',
  },
  {
    num: '4',
    title: 'Scale &\nOptimize',
    dark: true,
    numClass: 'text-[#282828]',
    numShadow: '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6',
  },
];

export const ApproachSection = () => {

  return (
    <section className="bg-brand-white text-brand-black border-b border-gray-200 overflow-hidden">
      <div className="flex flex-col lg:flex-row">
        {/* ── Left panel: label + heading ──────────────────────────── */}
        <div className="header-block-sync bg-brand-black text-brand-white w-full lg:w-[40%] border-b lg:border-b-0 lg:border-r border-gray-800">
          <SectionLabel text="Our Approach" className="mb-4 sm:mb-8" />
          <h2 className="header-title-sync">
            ANALYZE.<br />
            BUILD.<br />
            <span className="text-black" style={{ textShadow: '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6' }}>LAUNCH.</span><br />
            <span className="text-black" style={{ textShadow: '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6' }}>SCALE.</span>
          </h2>
        </div>

        {/* ── Right panel: vertical stack (small) / horizontal row (large) ─── */}
        <div className="flex flex-col md:flex-row overflow-hidden w-full lg:w-[60%]">
          {steps.map((step, i) => {
            const isLast    = i === steps.length - 1;
            const sepBorder = !isLast
              ? (step.dark ? 'border-b border-gray-800' : 'border-b border-gray-200')
              : '';
            const dividerCol = step.dark ? 'bg-white/30' : 'bg-brand-black';

            return (
              <div
                key={step.num}
                className={`
                  flex flex-row md:flex-col items-stretch
                  md:flex-1 min-w-0
                  border-l-2 md:border-l-0 border-gray-500
                  ${sepBorder} md:border-b-0
                  ${step.dark ? 'bg-brand-black text-brand-white' : 'bg-brand-white text-brand-black'}
                `}
              >
                {/* Number column */}
                <div className="flex items-center justify-center md:justify-start p-4 sm:p-5 lg:p-4 xl:p-6 2xl:p-8 flex-shrink-0 w-[80px] sm:w-[108px] md:w-auto">
                  <span
                    className={`block text-[4rem] sm:text-[5rem] font-bold leading-none select-none ${step.numClass}`}
                    style={{ textShadow: step.numShadow }}
                  >
                    {step.num}
                  </span>
                </div>

                {/* Highlighted divider (small screens only) */}
                <div className={`w-[2px] self-stretch flex-shrink-0 md:hidden ${dividerCol}`} />

                {/* Content column */}
                <div className="flex-1 min-w-0 overflow-hidden px-4 sm:px-5 lg:px-4 xl:px-6 2xl:px-8 md:pb-6 lg:pb-8 flex flex-row items-center md:items-end justify-between gap-2 min-h-[100px] sm:min-h-[120px] md:min-h-[200px] lg:min-h-[280px]">
                  <h3 className="text-fluid-card font-bold uppercase tracking-wider leading-snug min-w-0 break-normal">
                    {step.title.split('\n').map((line, li, arr) => (
                      <span key={li}>
                        {line}
                        {li < arr.length - 1 && <br />}
                      </span>
                    ))}
                  </h3>
                  <ArrowRight className="w-4 h-4 flex-shrink-0 opacity-60 md:mb-1" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
