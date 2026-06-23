"use client";
import React, { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';

export const SolutionsScrollSpyMobile = ({ data }) => {
  const containerRef = useRef(null);
  const [activeId, setActiveId] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80px", "end end"]
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const itemCount = data.length;
    let index = Math.round(latest * (itemCount - 1));
    if (index >= itemCount) index = itemCount - 1;
    if (index < 0) index = 0;
    
    if (activeId !== index) {
      setActiveId(index);
    }
  });

  const handleNavClick = (idx) => {
    if (!containerRef.current) return;
    
    const targetProgress = idx / (data.length - 1);
    
    const rect = containerRef.current.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    const startScrollY = absoluteTop - 80;
    
    const containerHeight = containerRef.current.clientHeight;
    const viewportHeight = window.visualViewport?.height || window.innerHeight;
    const scrollableDistance = containerHeight - viewportHeight + 80;
    
    window.scrollTo({
      top: startScrollY + (scrollableDistance * targetProgress),
      behavior: 'smooth'
    });
  };

  return (
    <div ref={containerRef} style={{ height: `${data.length * 45}vh` }} className="w-full relative bg-brand-black text-brand-white">
      {/* Sticky wrapper that locks to the navbar */}
      <div className="sticky top-[80px] h-[calc(100svh-80px)] w-full flex overflow-hidden">
        
        {/* Sticky Left Index */}
        <div className="w-12 sm:w-16 border-r border-gray-800 flex-shrink-0 relative bg-brand-black z-10">
          <div className="h-full flex flex-col justify-center items-center gap-8 sm:gap-12">
            {data.map((item, idx) => (
              <div 
                key={idx}
                onClick={() => handleNavClick(idx)}
                className={`font-mono font-black text-sm sm:text-lg select-none flex justify-center items-center transition-all duration-300 cursor-pointer ${
                  activeId === idx 
                    ? 'opacity-100 scale-150 origin-center text-brand-white' 
                    : 'opacity-30 text-brand-white hover:opacity-60'
                }`}
              >
                {item.number}
              </div>
            ))}
          </div>
        </div>

        {/* Sliding Content Right */}
        <div className="flex-1 relative bg-[#111111] py-4 sm:py-6 pr-0 flex flex-col">
           
           {/* The Right Edge Slot Bar */}
           <div className="absolute top-4 bottom-4 sm:top-6 sm:bottom-6 right-0 w-1.5 sm:w-2 bg-brand-white z-50 shadow-[-2px_0_10px_rgba(255,255,255,0.2)]"></div>
           
           {/* Depth shadow for the slot to make it look like a deep physical gap */}
           <div className="absolute top-4 bottom-4 sm:top-6 sm:bottom-6 right-1.5 sm:right-2 w-6 bg-gradient-to-l from-black/20 to-transparent z-40 pointer-events-none"></div>

           {/* Card Track (Overflow hidden) */}
           <div className="flex-1 relative overflow-hidden">
             <AnimatePresence mode="wait">
               <motion.div
                 key={activeId}
                 className="absolute inset-y-0 left-4 sm:left-6 right-1.5 sm:right-2 flex flex-col bg-brand-white text-brand-black border border-gray-200 border-r-0 z-10 shadow-[-15px_0_30px_rgba(0,0,0,0.9)] overflow-hidden"
                 style={{ padding: "clamp(0.75rem, 3svh, 2rem) clamp(0.75rem, 3vw, 1.5rem)" }}
                 initial={{ x: "100%", opacity: 0 }}
                 animate={{ x: "0%", opacity: 1 }}
                 exit={{ x: "100%", opacity: 0 }}
                 transition={{ duration: 0.35, ease: "easeInOut" }}
               >
                  {/* Geometric accent corner */}
                  <div className="absolute top-0 left-0 w-6 h-6 sm:w-8 sm:h-8 border-t border-l border-gray-300 opacity-80"></div>
                  
                  {/* Card Content Wrapper */}
                  <div className="flex flex-col h-full justify-between mt-4 sm:mt-5">
                    
                    {/* Top Group: Label + Title + Desc */}
                    <div className="flex flex-col flex-shrink-0">
                      <span 
                        className="text-brand-white bg-brand-black font-bold uppercase tracking-[0.2em] self-start rounded-sm"
                        style={{
                           fontSize: "clamp(0.5rem, 1.2svh, 0.65rem)",
                           padding: "clamp(0.15rem, 0.5svh, 0.35rem) clamp(0.4rem, 1vw, 0.75rem)",
                           marginBottom: "clamp(0.5rem, 1.5svh, 1.5rem)"
                        }}
                      >
                        {data[activeId].systemLabel}
                      </span>
                      
                      <h2 
                        className="font-black uppercase tracking-tight leading-[1.05] text-brand-black whitespace-pre-line"
                        style={{
                           fontSize: "clamp(1.1rem, 3.8svh, 2.2rem)",
                           marginBottom: "clamp(0.35rem, 1.2svh, 1rem)"
                        }}
                      >
                        {data[activeId].title}
                      </h2>
                      
                      <p 
                        className="hidden sm:block text-gray-600 leading-snug pr-1 sm:pr-4 font-medium flex-shrink-0"
                        style={{
                           fontSize: "clamp(0.7rem, 1.8svh, 0.95rem)",
                           marginBottom: "clamp(0.5rem, 1.5svh, 1.5rem)"
                        }}
                      >
                        {data[activeId].description}
                      </p>
                    </div>
                    
                    {/* Middle Group: Services Box */}
                    <div 
                      className="bg-[#f6f6f6] border border-gray-200/60 rounded-sm flex flex-col justify-center flex-grow my-1 overflow-hidden"
                      style={{ 
                        padding: "clamp(0.5rem, 1.5svh, 1.25rem) clamp(0.5rem, 2vw, 1.25rem)"
                      }}
                    >
                      <h3 
                        className="font-extrabold uppercase tracking-[0.15em] text-gray-500 flex-shrink-0"
                        style={{
                           fontSize: "clamp(0.7rem, 1.8svh, 0.95rem)",
                           marginBottom: "clamp(0.35rem, 1.2svh, 1rem)"
                        }}
                      >
                        {data[activeId].listTitle}
                      </h3>
                      <ul className="flex flex-col flex-grow" style={{ gap: "clamp(0.5rem, 1.8svh, 1rem)" }}>
                        {data[activeId].listItems.map((listItem, i) => (
                          <li key={i} className="text-gray-800 font-medium flex items-start gap-2 overflow-hidden" style={{ fontSize: "clamp(0.9rem, 2.4svh, 1.1rem)" }}>
                            <div className="w-1.5 h-1.5 bg-brand-black rounded-full flex-shrink-0" style={{ marginTop: "clamp(0.25rem, 0.6svh, 0.35rem)" }}></div>
                            <span className="leading-tight truncate whitespace-normal" style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{listItem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom Group: Push button */}
                    <div className="pb-6 sm:pb-3 -mt-4 flex-shrink-0 flex flex-col" style={{ gap: "clamp(0.3rem, 0.9svh, 0.55rem)" }}>
                      <button 
                        className="w-full flex items-center justify-between bg-transparent text-gray-600 border border-gray-300/80 hover:border-gray-400 hover:text-brand-black active:scale-[0.98] active:bg-gray-100 font-extrabold uppercase tracking-[0.15em] transition-all group"
                        style={{
                           fontSize: "clamp(0.55rem, 1.4svh, 0.7rem)",
                           padding: "clamp(0.6rem, 1.8svh, 1rem) clamp(0.75rem, 2vw, 1.5rem)",
                        }}
                      >
                        <span>How It Works</span>
                        {/* Elevated Arrow (Top-Right) */}
                        <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2.5" d="M7 17L17 7M17 7H7M17 7V17"></path>
                        </svg>
                      </button>

                      <button 
                        className="w-full flex items-center justify-between bg-brand-black text-brand-white font-extrabold uppercase tracking-[0.2em] hover:bg-[#222] active:scale-[0.98] transition-all group"
                        style={{
                           fontSize: "clamp(0.6rem, 1.6svh, 0.8rem)",
                           padding: "clamp(0.7rem, 2svh, 1.1rem) clamp(0.75rem, 2vw, 1.5rem)",
                        }}
                      >
                        <span>Let's Talk</span>
                        <svg className="w-3 h-3 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2.5" d="M4 12h16m0 0l-6-6m6 6l-6 6"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
               </motion.div>
             </AnimatePresence>
           </div>
        </div>

      </div>
    </div>
  );
};
