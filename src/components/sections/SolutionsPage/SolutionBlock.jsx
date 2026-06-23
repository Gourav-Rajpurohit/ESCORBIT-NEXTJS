"use client";
import { Container } from '../../Container';
import { cn } from '../../../utils/cn';

export const SolutionBlock = ({ number, systemLabel, title, description, listTitle, listItems, isReversed }) => {
  const isDark = !isReversed;

  const contentLayout = (
    <div className={cn("flex flex-col w-full", isReversed ? "items-end text-right" : "items-start text-left")}>
      <div
        className={cn(
          "font-bold leading-none mb-6",
          isDark ? "text-[#333333]" : "text-[#E5E5E5]"
        )}
        style={{ fontSize: 'clamp(3.5rem, 6vw, 6rem)' }}
      >
        {number}
      </div>
      
      {systemLabel && (
        <div className={cn(
          "text-[10px] md:text-[11px] uppercase tracking-[0.2em] mb-6 font-bold px-3 py-1.5 inline-block",
          isDark ? "bg-white text-black" : "bg-black text-white"
        )}>
          {systemLabel}
        </div>
      )}
      
      <h2
        className="font-bold uppercase tracking-tight leading-[1.1] mb-6 md:mb-8"
        style={{ fontSize: 'clamp(1.75rem, 3.25vw, 2.75rem)' }}
      >
        {title.split('\n').map((line, i) => (
          <span key={i}>
            {line}
            {i !== title.split('\n').length - 1 && <br />}
          </span>
        ))}
      </h2>
      
      <div className="max-w-sm lg:max-w-md leading-relaxed space-y-4 md:space-y-6">
        {description.split('\n\n').map((para, i) => (
          <p 
            key={i}
            className={cn(
              i === 0 
                ? cn("text-lg md:text-xl font-medium", isDark ? "text-gray-300" : "text-gray-700")
                : cn("text-sm md:text-base", isDark ? "text-gray-400" : "text-gray-500")
            )}
          >
            {para}
          </p>
        ))}
      </div>
    </div>
  );

  const boxLayout = (
    <div className={cn(
      "relative pt-12 md:pt-16 lg:pt-24 pb-6 md:pb-8 lg:pb-10 px-6 md:px-10 lg:px-12 border-2 min-h-[400px] lg:min-h-[500px] flex flex-col justify-center",
      isDark ? "bg-[#0a0a0a] border-gray-700" : "bg-[#f6f6f6] border-gray-300"
    )}>
      {/* Corner Brackets - Only Top-Left and Bottom-Right */}
      <div className={cn("absolute top-[-2px] left-[-2px] w-4 h-4 border-t-2 border-l-2", isDark ? "border-gray-400" : "border-gray-500")}></div>
      <div className={cn("absolute bottom-[-2px] right-[-2px] w-4 h-4 border-b-2 border-r-2", isDark ? "border-gray-400" : "border-gray-500")}></div>

      <h3 
        className="font-bold mb-8 md:mb-12"
        style={{ fontSize: 'clamp(1.1rem, 1.5vw, 1.5rem)' }}
      >
        {listTitle}
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 md:gap-x-8 gap-y-6 md:gap-y-8 mb-10 md:mb-12">
        {listItems.map((item, idx) => (
          <div key={idx} className="flex items-start space-x-3 md:space-x-4">
            <div className={cn("w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0", isDark ? "bg-brand-white" : "bg-brand-black")}></div>
            <span 
              className={cn("leading-relaxed whitespace-nowrap", isDark ? "text-gray-300" : "text-gray-600")}
              style={{ fontSize: 'clamp(0.7rem, 1vw, 0.95rem)' }}
            >
              {item}
            </span>
          </div>
        ))}
      </div>

      <div className={cn(
        "flex flex-col sm:flex-row justify-center gap-4 mt-auto pt-6 border-t w-full",
        isDark ? "border-gray-700" : "border-gray-300"
      )}>
        <button className={cn(
          "px-8 py-4 font-bold uppercase tracking-widest text-[11px] md:text-xs transition-colors border-2 text-center",
          isDark 
            ? "bg-brand-white text-brand-black border-brand-white hover:bg-gray-200 hover:border-gray-200" 
            : "bg-brand-black text-brand-white border-brand-black hover:bg-gray-800 hover:border-gray-800"
        )}>
          Let's talk
        </button>
        <button className={cn(
          "px-8 py-4 font-bold uppercase tracking-widest text-[11px] md:text-xs transition-colors border-2 text-center",
          isDark 
            ? "border-gray-700 text-brand-white hover:border-brand-white" 
            : "border-gray-300 text-brand-black hover:border-brand-black"
        )}>
          How it works?
        </button>
      </div>
    </div>
  );

  return (
    <section className={cn(
      "relative border-b overflow-hidden",
      isDark ? "bg-brand-black text-brand-white border-gray-800" : "bg-brand-white text-brand-black border-gray-200"
    )}>
      <Container className="py-16 sm:py-20 lg:py-32 relative z-10">
        
        {/* Staggered Vertical Line */}
        <div className={cn(
          "hidden lg:block absolute inset-y-[-100vh] w-[2px] z-0",
          isDark ? "bg-gray-700" : "bg-gray-300",
          isReversed ? "left-7/12" : "left-5/12"
        )}></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 lg:gap-0 items-center relative z-10">
          
          {/* Content Column (5/12 width on Desktop) */}
          <div className={cn(
            "order-1", 
            isReversed ? "lg:order-2 lg:col-span-5 lg:pl-16 xl:pl-20" : "lg:order-1 lg:col-span-5 lg:pr-16 xl:pr-20"
          )}>
            {contentLayout}
          </div>
          
          {/* Box Column (7/12 width on Desktop) */}
          <div className={cn(
            "order-2", 
            isReversed ? "lg:order-1 lg:col-span-7 lg:pr-12 xl:pr-16" : "lg:order-2 lg:col-span-7 lg:pl-12 xl:pl-16"
          )}>
            {boxLayout}
          </div>
          
        </div>
      </Container>
    </section>
  );
};
