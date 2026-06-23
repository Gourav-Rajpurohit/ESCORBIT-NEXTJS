"use client";
import { SectionLabel } from '../../common';

const stats = [
  { value: '50+',  label: 'Projects\nLaunched'  },
  { value: '10+',  label: 'Systems\nBuilt'       },
  { value: '4wks', label: 'Time To\nLaunch'      },
  { value: '3X',   label: 'Growth\nImpact'       },
];

export const ResultsSection = () => (
  <section className="bg-brand-white text-brand-black border-b border-gray-200">

    {/* ── Header strip ───────────────────────────────────────────────────── */}
    <div className="px-8 sm:px-12 lg:px-16 pt-12 sm:pt-14 pb-10 border-b border-gray-200">
      <SectionLabel
        text="Proven Results"
        barColor="bg-brand-black"
        className="mb-5"
      />
      <h2 className="text-fluid-subsection font-bold uppercase tracking-tight">
        Real Growth. Real Numbers.
      </h2>
    </div>

    {/* ── Stats row — always 4 columns, border-separated, edge-to-edge ───── */}
    {/*                                                                        */}
    {/* Using grid-cols-4 on all sizes keeps the layout clean. Stats are      */}
    {/* short text so each column is wide enough even on a 375px phone.       */}
    {/* Border-based separation (no gap) ensures dividers touch perfectly.    */}
    {/* ── Stats grid — 2×2 on mobile, 4×1 on md+ ────────────────────────── */}
    <div className="grid grid-cols-2 md:grid-cols-4">
      {stats.map((stat, i) => (
        <div
          key={i}
          className={`
            flex flex-col justify-between
            p-5 sm:p-6 lg:p-10
            min-h-[120px] sm:min-h-[140px] lg:min-h-[160px]
            ${i % 2 === 0 ? 'border-r border-gray-200' : ''}
            ${i < 2 ? 'border-b md:border-b-0 border-gray-200' : ''}
            ${i < stats.length - 1 ? 'md:border-r md:border-gray-200' : ''}
          `}
        >
          {/* Stat value */}
          <div className="text-fluid-stat font-bold tracking-tighter leading-none">
            {stat.value}
          </div>

          {/* Stat label */}
          <div className="text-[11px] sm:text-[13px] text-gray-500 uppercase tracking-tight mt-3 leading-relaxed">
            {stat.label.split('\n').map((line, li, arr) => (
              <span key={li}>
                {line}
                {li < arr.length - 1 && <br />}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>

  </section>
);
