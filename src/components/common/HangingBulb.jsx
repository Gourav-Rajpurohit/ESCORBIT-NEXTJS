"use client";
import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

export const HangingBulb = () => {
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  // Map horizontal drag to pendulum rotation
  const rotate = useTransform(dragX, [-300, 300], [50, -50]);
  // Map vertical drag to a slight "pull" stretch
  const y = useTransform(dragY, [-300, 300], [-20, 50]);
  return (
    <>
      <style>
        {`
          @keyframes filament-pulse {
            0%, 100% { filter: drop-shadow(0 0 15px rgba(246, 246, 246, 0.8)); }
            50% { filter: drop-shadow(0 0 40px rgba(246, 246, 246, 1)); }
          }
          @keyframes flicker-on {
            0% { opacity: 0; }
            10% { opacity: 1; }
            15% { opacity: 0; }
            20% { opacity: 0.8; }
            25% { opacity: 0; }
            35% { opacity: 1; }
            40% { opacity: 0.3; }
            50% { opacity: 1; }
            60% { opacity: 0.5; }
            70% { opacity: 1; }
            80% { opacity: 0.8; }
            100% { opacity: 1; }
          }
          @keyframes flicker-ambient {
            0% { opacity: 0; }
            10% { opacity: 0.3; }
            15% { opacity: 0; }
            20% { opacity: 0.2; }
            25% { opacity: 0; }
            35% { opacity: 0.4; }
            40% { opacity: 0.1; }
            50% { opacity: 0.3; }
            60% { opacity: 0.15; }
            70% { opacity: 0.4; }
            80% { opacity: 0.2; }
            100% { opacity: 0.45; }
          }
          .animate-flicker-core {
            animation: flicker-on 2s cubic-bezier(0.4, 0, 0.2, 1) forwards, filament-pulse 4s ease-in-out infinite 2.5s;
            opacity: 0;
            animation-delay: 0.5s;
          }
          .animate-flicker-ambient {
            animation: flicker-ambient 2s cubic-bezier(0.4, 0, 0.2, 1) forwards;
            opacity: 0;
            animation-delay: 0.5s;
          }
        `}
      </style>

      <div className="absolute top-0 right-[10%] lg:right-[20%] flex flex-col items-center z-[40] pointer-events-none drop-shadow-2xl scale-[0.65] sm:scale-[0.8] lg:scale-100 origin-top">
        
        {/* Visual Assembly (Rotates as a pendulum) */}
        <motion.div 
          style={{ originX: 0.5, originY: 0, rotate, y }}
          className="flex flex-col items-center pointer-events-none"
        >
          {/* Twisted Wire */}
        <div 
          className="w-[8px] h-[160px] relative shadow-[inset_-3px_0_4px_rgba(0,0,0,0.8),inset_1.5px_0_2px_rgba(246,246,246,0.15)] z-0"
          style={{
            background: 'repeating-linear-gradient(-55deg, #111, #111 5px, #333 5px, #333 7px, #222 7px, #222 10px)',
            borderLeft: '1px solid #050505',
            borderRight: '1px solid #050505'
          }}
        ></div>

        {/* SVG Bulb Container */}
        <div className="relative w-[140px] h-[240px] -mt-1 flex justify-center">
          
          {/* Directional Spotlight Cone (Placed behind the lamp) */}
          <div 
            className="absolute top-[150px] left-1/2 -translate-x-1/2 w-[600px] h-[800px] pointer-events-none animate-flicker-ambient z-0 origin-top"
            style={{
              background: 'linear-gradient(to bottom, rgba(246,246,246,0.2) 0%, rgba(246,246,246,0.03) 60%, rgba(246,246,246,0) 100%)',
              clipPath: 'polygon(42.5% 0%, 57.5% 0%, 100% 100%, 0% 100%)',
              filter: 'blur(10px)',
              mixBlendMode: 'screen'
            }}
          ></div>

          <svg viewBox="0 0 140 240" className="relative w-full h-full overflow-visible z-10">
            <defs>
              <linearGradient id="lamp-body" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#050505" />
                <stop offset="25%" stopColor="#1a1a1a" />
                <stop offset="50%" stopColor="#333" />
                <stop offset="75%" stopColor="#1a1a1a" />
                <stop offset="100%" stopColor="#000" />
              </linearGradient>
              <linearGradient id="lamp-trim" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#000" />
                <stop offset="50%" stopColor="#222" />
                <stop offset="100%" stopColor="#000" />
              </linearGradient>
            </defs>

            {/* Wire Connector & Base */}
            <path d="M 66 0 L 74 0 L 74 20 L 66 20 Z" fill="url(#lamp-trim)" />
            
            {/* Heat Sink Fins (Modern Architectural Touch) */}
            <rect x="62" y="20" width="16" height="4" fill="#000" />
            <rect x="60" y="24" width="20" height="6" fill="url(#lamp-trim)" rx="1" />
            <rect x="62" y="30" width="16" height="4" fill="#000" />
            <rect x="56" y="34" width="28" height="8" fill="url(#lamp-trim)" rx="1" />
            
            {/* Main Geometric Cone Shade */}
            <path d="M 56 42 L 84 42 L 130 150 L 10 150 Z" fill="url(#lamp-body)" />
            
            {/* Inner Dark Rim (gives thickness to the shade) */}
            <ellipse cx="70" cy="150" rx="60" ry="14" fill="#050505" stroke="#111" strokeWidth="1" />

            {/* LED Diffuser Glowing Ring Inside */}
            <g className="animate-flicker-core">
              {/* Diffuser Base */}
              <ellipse cx="70" cy="150" rx="45" ry="9" fill="#F6F6F6" />
              {/* Intense Glow Layer */}
              <ellipse cx="70" cy="150" rx="45" ry="9" fill="#F6F6F6" filter="blur(4px)" opacity="0.9" />
              {/* Center Core Bulb */}
              <ellipse cx="70" cy="150" rx="20" ry="4" fill="#F6F6F6" filter="blur(2px)" />
            </g>
          </svg>
        </div>
        </motion.div>

        {/* Invisible Drag Handle */}
        <motion.div
          drag
          dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
          dragElastic={0.5}
          dragTransition={{ bounceStiffness: 200, bounceDamping: 10 }}
          style={{ x: dragX, y: dragY }}
          className="absolute top-[160px] w-[140px] h-[140px] rounded-full cursor-grab active:cursor-grabbing z-50 pointer-events-auto"
          >
        </motion.div>
      </div>
    </>
  );
};
