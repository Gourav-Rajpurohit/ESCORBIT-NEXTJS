"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';
import { SectionLabel, HangingBulb } from '../../common';
export const SolutionsHeader = () => {
  return (
    <section className="min-h-[100svh] lg:min-h-[100dvh] flex flex-col relative border-b border-gray-800 bg-brand-black overflow-hidden">
      
      {/* Massive Overlay Layout */}
      <div className="flex-grow w-full relative grid grid-cols-12 grid-rows-[1fr_auto] lg:grid-rows-[auto_1fr_auto] min-h-[calc(100svh-80px)] lg:min-h-[calc(100dvh-80px)] pt-24 lg:pt-14">

        {/* Background Graphic (Overlapping columns 6 to 12) */}
        <div className="absolute top-[-5%] right-[-25%] w-[110vw] h-auto sm:top-[-5%] sm:right-[-15%] sm:w-[80vw] lg:top-[5%] lg:right-[-5%] xl:right-0 lg:w-[60vw] lg:h-full flex items-start lg:items-center justify-center opacity-100 pointer-events-none z-0">
          <div className="w-full h-full scale-75 lg:scale-[1.2] xl:scale-[1.4] 2xl:scale-[1.6] flex items-center justify-center transition-transform duration-700">
            {/* <GeometricHandOrb /> */}
          </div>
        </div>
        
        <HangingBulb />

        {/* Left Aligned Typography Content */}
        <div className="col-span-12 lg:col-span-10 row-start-1 lg:row-start-2 px-6 sm:px-12 lg:px-20 z-10 flex flex-col justify-center mt-6 lg:mt-0 pointer-events-none">
          
          {/* Meta Label */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="self-start pointer-events-auto"
            style={{ marginBottom: "clamp(1.5rem, min(3vw, 4svh), 3rem)" }}
          >
          </motion.div>

          {/* Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="font-black uppercase tracking-tighter leading-[0.85] pointer-events-auto text-brand-white"
            style={{ 
               fontSize: "clamp(3rem, min(10vw, 11svh), 12rem)",
               marginBottom: "clamp(1.5rem, min(4vw, 5svh), 3rem)"
            }}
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
            <p 
              className="text-slate-300 leading-relaxed w-full xl:w-1/2 p-4 border-l border-gray-700"
              style={{ fontSize: "clamp(0.875rem, min(1.5vw, 2svh), 1rem)" }}
            >
              We are not a web agency. ESCORBIT is a remote digital growth partner that helps businesses break beyond local limitations and build scalable systems.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto">
              <Link href="/contact" className="px-8 py-5 bg-brand-white text-brand-black text-xs font-bold uppercase tracking-widest hover:bg-gray-300 transition-all duration-300 ease-out active:scale-[0.98] w-full sm:w-auto text-center border border-brand-white">
                START A PROJECT
              </Link>
              <Link href="/services" className="px-8 py-5 bg-brand-black text-brand-white border border-gray-600 text-xs font-bold uppercase tracking-widest hover:border-brand-white transition-all duration-300 ease-out active:scale-[0.98] w-full sm:w-auto text-center">
                EXPLORE SERVICES
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="col-span-12 row-start-2 lg:row-start-3 mt-12 lg:mt-auto bg-brand-black border-t border-gray-800 grid grid-cols-3 z-20 pointer-events-auto"
        >
          
          <div className="border-r border-gray-800 flex flex-col justify-center items-center xl:items-start group transition-colors cursor-default" style={{ padding: "clamp(1rem, min(2.5vw, 4svh), 2.5rem)" }}>
            <div className="text-gray-400 uppercase tracking-widest font-mono mb-1 sm:mb-2" style={{ fontSize: "clamp(0.65rem, min(1vw, 1.5svh), 0.875rem)" }}> REACH </div>
            <div className="font-bold text-brand-white transition-colors" style={{ fontSize: "clamp(1.5rem, min(4vw, 6svh), 4rem)" }}>3.2M</div>
          </div>
          
          <div className="border-r border-gray-800 flex flex-col justify-center items-center xl:items-start bg-brand-white text-brand-black group transition-colors cursor-default" style={{ padding: "clamp(1rem, min(2.5vw, 4svh), 2.5rem)" }}>
            <div className="text-gray-500 uppercase tracking-widest font-mono mb-1 sm:mb-2" style={{ fontSize: "clamp(0.65rem, min(1vw, 1.5svh), 0.875rem)" }}> UPTIME </div>
            <div className="font-bold" style={{ fontSize: "clamp(1.5rem, min(4vw, 6svh), 4rem)" }}>99.9%</div>
          </div>
          
          <div className="border-gray-800 flex flex-col justify-center items-center xl:items-start group transition-colors cursor-default" style={{ padding: "clamp(1rem, min(2.5vw, 4svh), 2.5rem)" }}>
            <div className="text-gray-400 uppercase tracking-widest font-mono mb-1 sm:mb-2" style={{ fontSize: "clamp(0.65rem, min(1vw, 1.5svh), 0.875rem)" }}> GROWTH </div>
            <div className="font-bold text-brand-white transition-colors" style={{ fontSize: "clamp(1.5rem, min(4vw, 6svh), 4rem)" }}>+147%</div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
