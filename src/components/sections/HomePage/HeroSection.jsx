"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';
import { SectionLabel } from '../../common/SectionLabel';

export const HeroSection = () => {
  return (
    <section className="min-h-[100svh] lg:min-h-[100dvh] flex flex-col relative border-b border-gray-800 bg-brand-black overflow-hidden">
      
      {/* Massive Overlay Layout */}
      <div className="flex-grow w-full relative grid grid-cols-12 lg:grid-rows-[auto_1fr_auto] lg:min-h-[calc(100dvh-80px)] pt-24 lg:pt-14">

        {/* Background Blueprint Graphic (Overlapping columns 6 to 12) */}
        <div className="absolute top-[-10%] right-[-35%] w-[110vw] h-auto sm:top-[-5%] sm:right-[-15%] sm:w-[80vw] lg:top-[10%] lg:right-0 lg:w-[60vw] lg:h-full flex items-start lg:items-center justify-center opacity-30 lg:opacity-60 pointer-events-none z-0">
          <svg viewBox="0 0 800 800" className="w-full h-full max-w-[800px] max-h-[800px]">
            {/* Outer solid ring */}
            <circle cx="400" cy="400" r="380" fill="none" stroke="#333" strokeWidth="1" />
            
            {/* Rotating dashed ring */}
            <motion.circle 
              cx="400" cy="400" r="340" fill="none" stroke="#F6F6F6" strokeWidth="2" 
              strokeDasharray="4 12"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              style={{ originX: '50%', originY: '50%' }}
            />
            
            {/* Inner rotating complex group */}
            <motion.g 
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              style={{ originX: '50%', originY: '50%' }}
            >
              <rect x="150" y="150" width="500" height="500" fill="none" stroke="#555" strokeWidth="1" />
              <circle cx="400" cy="400" r="250" fill="none" stroke="#F6F6F6" strokeWidth="1" />
              <line x1="400" y1="50" x2="400" y2="750" stroke="#F6F6F6" strokeWidth="1" strokeDasharray="2 4" />
              <line x1="50" y1="400" x2="750" y2="400" stroke="#F6F6F6" strokeWidth="1" strokeDasharray="2 4" />
            </motion.g>
            
            {/* Center core */}
            <circle cx="400" cy="400" r="40" fill="#F6F6F6" />
          </svg>
        </div>

        {/* Left Aligned Typography Content */}
        <div className="col-span-12 lg:col-span-10 row-start-1 lg:row-start-2 px-6 sm:px-12 lg:px-20 z-10 flex flex-col justify-center mt-6 lg:mt-0 pointer-events-none">
          
          {/* Meta Label */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8 sm:mb-12 self-start pointer-events-auto"
          >
            <SectionLabel 
              text="Digital Expansion Company" 
              color="text-gray-400" 
              barColor="bg-brand-white" 
            />
          </motion.div>

          {/* Headline */}
          <motion.h1 
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="font-black uppercase tracking-tighter leading-[0.85] mb-8 sm:mb-12 pointer-events-auto text-brand-white"
            style={{ fontSize: "clamp(3rem, min(10vw, 11svh), 11rem)" }}
          >
            HELPING<br/>
            BUSINESSES<br/>
            <span className="text-brand-black" style={{ textShadow: '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6' }}>ESCAPE</span><br/>
            THEIR ORBIT.
          </motion.h1>

          {/* Description & Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col xl:flex-row gap-8 xl:gap-16 items-start pointer-events-auto"
          >
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed w-full xl:w-1/2 p-4 border-l border-gray-700">
              We are not a web agency. ESCORBIT is a remote digital growth partner that helps businesses break beyond local limitations and build scalable systems.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto">
              <Link href="/contact" className="px-8 py-5 bg-brand-white text-brand-black text-xs font-bold uppercase tracking-widest hover:bg-gray-300 transition-all duration-300 ease-out active:scale-[0.98] w-full sm:w-auto text-center border border-brand-white">
                Book Strategy Call
              </Link>
              <Link href="/solutions" className="px-8 py-5 bg-brand-black text-brand-white border border-gray-600 text-xs font-bold uppercase tracking-widest hover:border-brand-white transition-all duration-300 ease-out active:scale-[0.98] w-full sm:w-auto text-center">
                Explore Solutions
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="col-span-12 row-start-3 mt-12 lg:mt-auto bg-brand-black border-t border-gray-800 grid grid-cols-3 z-20 pointer-events-auto"
        >
          
          <div className="p-4 sm:p-8 lg:p-10 border-r border-gray-800 flex flex-col justify-center items-center xl:items-start group transition-colors cursor-default">
            <div className="text-[12px] sm:text-[15px] text-gray-400 uppercase tracking-widest font-mono mb-1 sm:mb-2 "> REACH </div>
            <div className="text-2xl sm:text-5xl lg:text-6xl font-bold text-brand-white  transition-colors">3.2M</div>
          </div>
          
          <div className="p-4 sm:p-8 lg:p-10 border-r border-gray-800 flex flex-col justify-center items-center xl:items-start bg-brand-white text-brand-black group transition-colors cursor-default">
            <div className="text-[12px] sm:text-[15px] text-gray-500 uppercase tracking-widest font-mono mb-1 sm:mb-2"> UPTIME </div>
            <div className="text-2xl sm:text-5xl lg:text-6xl font-bold">99.9%</div>
          </div>
          
          <div className="p-4 sm:p-8 lg:p-10 border-gray-800 flex flex-col justify-center items-center xl:items-start group transition-colors cursor-default">
            <div className="text-[12px] sm:text-[15px] text-gray-400 uppercase tracking-widest font-mono mb-1 sm:mb-2"> GROWTH </div>
            <div className="text-2xl sm:text-5xl lg:text-6xl font-bold text-brand-white  transition-colors">+147%</div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
