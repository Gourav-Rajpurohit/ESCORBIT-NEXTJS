"use client";
import React from 'react';

export const GeometricHandOrb = () => {
  return (
    <div className="relative w-full aspect-square max-w-[600px] mx-auto flex items-center justify-center select-none overflow-hidden group">
      
      {/* 1. Dynamic Background Glow */}
      <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] bg-brand-white/10 blur-[100px] rounded-full transition-all duration-1000 group-hover:bg-brand-white/20 group-hover:scale-110" />

      {/* 2. Precision Axis & Grid */}
      <div className="absolute inset-0 flex items-center justify-center opacity-40 pointer-events-none z-0">
        {/* Fine crosshairs */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-brand-white/30 to-transparent" />
        <div className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-brand-white/30 to-transparent" />
        
        {/* Subtle diagonal construction lines */}
        <div className="absolute w-[150%] h-[1px] bg-gradient-to-r from-transparent via-brand-white/10 to-transparent rotate-45" />
        <div className="absolute w-[150%] h-[1px] bg-gradient-to-r from-transparent via-brand-white/10 to-transparent -rotate-45" />
      </div>

      {/* 3. SVG Compass/Measurement Dial */}
      <svg className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] animate-[spin_120s_linear_infinite] z-10 pointer-events-none" viewBox="0 0 340 340">
        <circle cx="170" cy="170" r="160" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        {Array.from({ length: 72 }).map((_, i) => {
          const angle = (i * 5 * Math.PI) / 180;
          const isMajor = i % 9 === 0;
          const innerR = isMajor ? 152 : 156;
          const outerR = 160;
          const x1 = 170 + innerR * Math.cos(angle);
          const y1 = 170 + innerR * Math.sin(angle);
          const x2 = 170 + outerR * Math.cos(angle);
          const y2 = 170 + outerR * Math.sin(angle);
          return (
            <line 
              key={i} 
              x1={x1} y1={y1} x2={x2} y2={y2} 
              stroke={isMajor ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.15)"} 
              strokeWidth={isMajor ? 1.5 : 0.5} 
            />
          )
        })}
      </svg>

      {/* 4. The Core Orb */}
      <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] z-30">
        {/* Intense solid center */}
        <div className="absolute inset-0 rounded-full bg-brand-white shadow-[0_0_60px_rgba(255,255,255,1)] animate-[pulse_4s_ease-in-out_infinite]" />
        
        {/* Inner detail rings */}
        <div className="absolute inset-[2px] rounded-full bg-brand-black" />
        <div className="absolute inset-[6px] rounded-full bg-brand-white shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]" />
        <div className="absolute inset-[30%] rounded-full border border-brand-black/20" />
        
        {/* Orbiting Ring 1 */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] rounded-full border border-brand-white/40 animate-[spin_15s_linear_infinite]">
          {/* Orbiting Satellite Particle */}
          <div className="absolute -top-[3px] left-[50%] w-1.5 h-1.5 bg-brand-white rounded-full shadow-[0_0_10px_white]" />
        </div>
        
        {/* Orbiting Ring 2 (Dashed) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] rounded-full border border-brand-white/20 border-dashed animate-[spin_25s_linear_infinite_reverse]" />
      </div>

      {/* 5. The Architectural Cradle (Abstract Hand) */}
      <div className="absolute bottom-[5%] left-0 w-full h-[60%] z-20 pointer-events-none flex justify-center items-end">
        
        {/* Outer Prism Support */}
        <div className="absolute bottom-[10%] w-[380px] h-[380px] border-b border-r border-brand-white/20 rotate-45 origin-center">
          <div className="absolute inset-0 bg-gradient-to-tl from-brand-white/[0.02] to-transparent" />
        </div>

        {/* Middle Prism Support */}
        <div className="absolute bottom-[18%] w-[280px] h-[280px] border-b-2 border-r-2 border-brand-white/30 rotate-45 origin-center backdrop-blur-[1px]">
          <div className="absolute inset-0 bg-gradient-to-tl from-brand-white/[0.04] to-transparent" />
        </div>

        {/* Inner Sharp Cradle */}
        <div className="absolute bottom-[28%] w-[160px] h-[160px] border-b-[3px] border-r-[3px] border-brand-white rotate-45 origin-center shadow-[4px_4px_15px_rgba(255,255,255,0.2)]" />

        {/* Vertical Pedestal Beams */}
        <div className="absolute bottom-0 left-[35%] w-[1px] h-[40%] bg-gradient-to-t from-transparent to-brand-white/40" />
        <div className="absolute bottom-0 right-[35%] w-[1px] h-[40%] bg-gradient-to-t from-transparent to-brand-white/40" />
        
        <div className="absolute bottom-[5%] left-[42%] w-[1px] h-[20%] bg-brand-white/20" />
        <div className="absolute bottom-[5%] right-[42%] w-[1px] h-[20%] bg-brand-white/20" />
      </div>

      {/* Strategic Nodes */}
      <div className="absolute top-[35%] left-[15%] w-[4px] h-[4px] bg-brand-white rounded-full shadow-[0_0_8px_white] z-20" />
      <div className="absolute top-[35%] right-[15%] w-[4px] h-[4px] bg-brand-white rounded-full shadow-[0_0_8px_white] z-20" />

    </div>
  );
};
