"use client";
import Link from 'next/link';
import { SectionLabel } from '../../common/SectionLabel';

export const SolutionsCta = () => {
  return (
    <section className="bg-brand-white py-24 sm:py-32 lg:py-48 relative border-t border-gray-200 overflow-hidden">
      
      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="relative px-6 sm:px-12 lg:px-20 z-10 flex flex-col justify-center max-w-[1600px] mx-auto">
        
        <div className="mb-8 sm:mb-12 self-start">
          <SectionLabel 
            text="Next Steps" 
            color="text-gray-500" 
            barColor="bg-brand-black" 
          />
        </div>

        <h2 className="text-[13vw] lg:text-[9vw] xl:text-[8vw] font-black uppercase tracking-tighter leading-[0.85] mb-8 sm:mb-12 text-brand-black">
          READY TO<br/>
          <span className="text-brand-white" style={{ textShadow: '-1px -1px 0 #050505, 1px -1px 0 #050505, -1px 1px 0 #050505, 1px 1px 0 #050505' }}>EXPAND?</span>
        </h2>

        <div className="flex flex-col xl:flex-row gap-8 xl:gap-16 items-start">
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed w-full xl:w-1/2 p-4 border-l border-gray-300">
            Every project starts with a free strategy call. No commitment. Just actionable insights and an architectural blueprint for your digital growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto mt-4 xl:mt-0 xl:ml-auto">
            <Link href="/contact" className="px-8 py-5 bg-brand-black text-brand-white text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-all duration-300 ease-out active:scale-[0.98] w-full sm:w-auto text-center border border-brand-black">
              Book Strategy Call
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};
