"use client";
export const ServicesStats = () => {
  const stats = [
    { value: '12+', label: 'CATEGORIES' },
    { value: '100%', label: 'CUSTOM APPROACH' },
    { value: 'END TO END', label: 'EXECUTION' },
    { value: 'GROWTH', label: 'FOCUSED' },
  ];

  return (
    <section className="w-full bg-brand-black pt-0 pb-16">
      <div className="max-w-[1000px] mx-auto px-0 sm:px-6 lg:px-12 relative z-10">
        {/* 2x2 Card Grid on Mobile, 4-Column Inline on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 auto-rows-fr">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col items-center justify-center text-center px-4 py-12 group cursor-pointer transition-colors duration-300 rounded-none
                bg-[#111111] border border-[#f6f6f6] hover:bg-[#151515]
                lg:bg-transparent lg:hover:bg-transparent lg:border-0
                ${idx < 3 ? 'lg:border-r lg:border-white/20' : ''}
              `}
            >
              <span className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-black mb-4 uppercase tracking-tighter text-brand-white transition-all duration-500 group-hover:scale-105 group-hover:text-gray-300 leading-[1.05]">
                {stat.value.split(' ').map((word, i) => (
                  <span key={i} className="block">{word}</span>
                ))}
              </span>
              <span className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-[0.2em] font-extrabold transition-colors duration-500 group-hover:text-brand-white">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
