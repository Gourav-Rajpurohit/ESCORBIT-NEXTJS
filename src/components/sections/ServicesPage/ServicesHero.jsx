"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';
import { SectionLabel } from '../../common/SectionLabel';

const marqueeItems = [
  "FRONTEND ENGINEERING", "BACKEND ARCHITECTURE", "UI/UX DESIGN", 
  "MOBILE DEVELOPMENT", "CLOUD INFRASTRUCTURE", "DATA PIPELINES", 
  "WEB3 INTEGRATION", "AI AUTOMATION", "E-COMMERCE PORTALS"
];

/* ── Animation variants ──────────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const BlueprintTemple = () => {
  const columns = [];
  const colCount = 6;
  const colWidth = 36;
  const totalColWidth = 520;
  const startX = 400 - (totalColWidth / 2) + (colWidth / 2);
  const spacing = (totalColWidth - colWidth) / (colCount - 1);

  for (let i = 0; i < colCount; i++) {
    const x = startX + i * spacing - (colWidth / 2);
    columns.push(
      <g key={i}>
        {/* Main Column Body */}
        <rect x={x} y={420} width={colWidth} height={360} fill="url(#metal-pillar)" stroke="#111" strokeWidth="1" />
        
        {/* Fluting & Inner Structure (Overlayed on fill) */}
        <line x1={x + colWidth * 0.25} y1={420} x2={x + colWidth * 0.25} y2={780} stroke="#111" strokeWidth="1" />
        <line x1={x + colWidth * 0.5} y1={420} x2={x + colWidth * 0.5} y2={780} stroke="#333" strokeWidth="1" />
        <line x1={x + colWidth * 0.75} y1={420} x2={x + colWidth * 0.75} y2={780} stroke="#111" strokeWidth="1" />
        
        {/* Ionic-style Capital */}
        <rect x={x - 8} y={400} width={colWidth + 16} height={20} fill="url(#metal-pillar-horizontal)" stroke="#111" strokeWidth="1" />
        <rect x={x - 4} y={390} width={colWidth + 8} height={10} fill="url(#metal-trim)" stroke="#111" strokeWidth="1" />
        <circle cx={x - 4} cy={410} r="6" fill="url(#metal-trim)" stroke="#111" strokeWidth="1" />
        <circle cx={x + colWidth + 4} cy={410} r="6" fill="url(#metal-trim)" stroke="#111" strokeWidth="1" />
        
        {/* Detailed Base */}
        <rect x={x - 6} y={780} width={colWidth + 12} height={16} fill="url(#metal-trim)" stroke="#111" strokeWidth="1" />
        <rect x={x - 12} y={796} width={colWidth + 24} height={14} fill="url(#metal-pillar-horizontal)" stroke="#111" strokeWidth="1" />
        
        {/* Vertical Construction Line */}
        <line x1={x + colWidth / 2} y1={50} x2={x + colWidth / 2} y2={980} stroke="#222" strokeWidth="1" strokeDasharray="2 6" />
      </g>
    );
  }

  // Dome removed

  return (
    <svg viewBox="0 0 800 1000" className="w-full h-full max-w-[1400px] max-h-[1400px] drop-shadow-2xl">
      <defs>
        {/* Sleek gunmetal cylinder highlight for pillars */}
        <linearGradient id="metal-pillar" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0a0a0a" />
          <stop offset="20%" stopColor="#2a2a2a" />
          <stop offset="35%" stopColor="#666" />
          <stop offset="45%" stopColor="#888" />
          <stop offset="55%" stopColor="#555" />
          <stop offset="80%" stopColor="#1a1a1a" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>

        {/* Polished horizontal bevel for steps and architraves */}
        <linearGradient id="metal-pillar-horizontal" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#666" />
          <stop offset="20%" stopColor="#888" />
          <stop offset="50%" stopColor="#444" />
          <stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>

        {/* Deep, rich shadow gradient for trims */}
        <linearGradient id="metal-trim" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#444" />
          <stop offset="30%" stopColor="#2a2a2a" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>

        {/* Volumetric spherical shading for the dome */}
        <radialGradient id="metal-dome" cx="50%" cy="15%" r="85%" fx="50%" fy="15%">
          <stop offset="0%" stopColor="#888" />
          <stop offset="30%" stopColor="#555" />
          <stop offset="70%" stopColor="#222" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </radialGradient>
      </defs>

      {/* Background Deep Grid */}
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#111" strokeWidth="0.5" />
      </pattern>
      <rect width="100%" height="100%" fill="url(#grid)" />

      {/* Primary Circular Scaffolding */}
      <circle cx="400" cy="520" r="480" fill="none" stroke="#111" strokeWidth="1" />
      <circle cx="400" cy="520" r="400" fill="none" stroke="#1a1a1a" strokeWidth="1" strokeDasharray="2 8" />
      <circle cx="400" cy="520" r="320" fill="none" stroke="#222" strokeWidth="0.5" />
      
      {/* Dome and Lantern removed */}

      {/* Architrave & Frieze */}
      <rect x="90" y="360" width="620" height="30" fill="url(#metal-pillar-horizontal)" stroke="#111" strokeWidth="1" />
      <rect x="100" y="320" width="600" height="40" fill="url(#metal-trim)" stroke="#111" strokeWidth="1" />
      
      {/* Frieze Details (Triglyphs) */}
      {Array.from({ length: 15 }).map((_, i) => (
        <g key={`tri${i}`} transform={`translate(${115 + i * 40}, 325)`}>
          <rect x="0" y="0" width="10" height="30" fill="url(#metal-pillar)" stroke="#111" strokeWidth="1" />
          <line x1="3" y1="0" x2="3" y2="30" stroke="#111" strokeWidth="1" />
          <line x1="7" y1="0" x2="7" y2="30" stroke="#111" strokeWidth="1" />
        </g>
      ))}

      {/* Pediment (Triangle) */}
      <polygon points="80,320 400,160 720,320" fill="url(#metal-trim)" stroke="#111" strokeWidth="1.5" />
      <polygon points="120,315 400,175 680,315" fill="url(#metal-pillar-horizontal)" stroke="#111" strokeWidth="1" />
      
      {/* Pediment Tympanum Eye */}
      <circle cx="400" cy="265" r="35" fill="url(#metal-dome)" stroke="#111" strokeWidth="1" />
      <circle cx="400" cy="265" r="25" fill="none" stroke="#333" strokeWidth="1" strokeDasharray="2 4" />
      <polygon points="400,230 435,285 365,285" fill="url(#metal-pillar)" stroke="#111" strokeWidth="1" />

      {/* Pillars */}
      {columns}

      {/* Foundation Base (Ziggurat style) */}
      <rect x="80" y="810" width="640" height="25" fill="url(#metal-trim)" stroke="#111" strokeWidth="1" />
      <rect x="60" y="835" width="680" height="15" fill="url(#metal-pillar-horizontal)" stroke="#111" strokeWidth="1" />
      <rect x="40" y="850" width="720" height="15" fill="url(#metal-trim)" stroke="#111" strokeWidth="1" />
      
      {/* Foundation Internal Scaffolding overlay */}
      <line x1="80" y1="822" x2="720" y2="822" stroke="#111" strokeWidth="1" />
      <line x1="60" y1="842" x2="740" y2="842" stroke="#111" strokeWidth="1" />
    </svg>
  );
};

export const ServicesHero = () => {
  return (
    <section className="min-h-[100svh] lg:min-h-[100dvh] flex flex-col relative border-b border-gray-800 bg-brand-black overflow-hidden">
      
      {/* Massive Overlay Layout */}
      <div className="flex-grow w-full relative grid grid-cols-12 grid-rows-[1fr_auto] min-h-[calc(100svh-80px)] lg:min-h-[calc(100dvh-80px)] pt-24 lg:pt-14">

        {/* Background Graphic: Blueprint Temple */}
        <div className="absolute top-[5%] right-[-10%] w-[120vw] h-auto opacity-50 sm:top-[20%] sm:right-[-20%] sm:w-[110vw] sm:opacity-40 md:top-[15%] md:right-[-25%] md:w-[100vw] md:opacity-50 lg:top-[5%] lg:right-[-25%] xl:right-[-20%] 2xl:right-[-15%] lg:w-[100vw] xl:w-[90vw] 2xl:w-[80vw] lg:opacity-60 lg:h-full flex items-start lg:items-center justify-center pointer-events-none z-0">
          <BlueprintTemple />
        </div>

        {/* Left Aligned Typography Content */}
        <div className="col-span-12 lg:col-span-10 row-start-1 px-6 sm:px-12 lg:px-20 z-10 flex flex-col justify-start sm:justify-center pt-[40svh] sm:pt-0 mt-0 sm:mt-12 lg:mt-0 pointer-events-none">
          
          <motion.div
            initial="hidden"
            animate="visible"
            className="flex flex-col w-full"
          >
            {/* Section Label */}
            <motion.div variants={fadeUp} custom={0} className="mb-8 sm:mb-12 self-start pointer-events-auto">
              <SectionLabel 
                text="Capabilities / Expertise" 
                color="text-gray-400" 
                barColor="bg-brand-white" 
              />
            </motion.div>

            {/* Massive Headline */}
            <motion.h1 
              variants={fadeUp} custom={1}
              className="font-black uppercase tracking-tighter leading-[0.85] pointer-events-auto mb-8 sm:mb-12"
              style={{ fontSize: "clamp(3rem, min(10vw, 11svh), 11rem)" }}
            >
              <span className="block text-brand-white">ENGINEERING</span>
              <span className="block text-stroke-bg-dark tracking-wide">DIGITAL</span>
              <span className="block text-brand-white">DOMINANCE.</span>
            </motion.h1>

            {/* Description & Actions */}
            <motion.div variants={fadeUp} custom={2} className="flex flex-col xl:flex-row gap-8 xl:gap-16 items-start pointer-events-auto">
              <p 
                className="hidden sm:block text-gray-400 leading-relaxed w-full xl:w-1/2 p-4 border-l border-gray-700"
                style={{ fontSize: "clamp(0.875rem, min(1.5vw, 2svh), 1.15rem)" }}
              >
                We don't just build software. We forge digital ecosystems designed to scale, disrupt, and dominate your industry. Every line of code serves a strategic purpose.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto">
                <Link href="/contact" className="px-8 py-5 bg-brand-white text-brand-black text-xs font-bold uppercase tracking-widest hover:bg-gray-300 transition-all duration-300 ease-out active:scale-[0.98] w-full sm:w-auto text-center border border-brand-white">
                  START A PROJECT
                </Link>
                <Link href="/solutions" className="px-8 py-5 bg-brand-black text-brand-white border border-gray-600 text-xs font-bold uppercase tracking-widest hover:border-brand-white transition-all duration-300 ease-out active:scale-[0.98] w-full sm:w-auto text-center">
                  VIEW PROCESS
                </Link>
              </div>
            </motion.div>

          </motion.div>
        </div>

        {/* Brutalist Marquee Footer */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="col-span-12 row-start-2 relative border-t border-gray-800 bg-[#0A0A0A] py-6 overflow-hidden z-20 pointer-events-auto"
        >
          <div className="flex whitespace-nowrap animate-marquee">
            {/* Double the array for seamless infinite scroll */}
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <div key={i} className="flex items-center">
                <span className="text-sm sm:text-lg font-bold uppercase tracking-widest text-brand-white mx-8">
                  {item}
                </span>
                <span className="text-gray-700 mx-4">/</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
