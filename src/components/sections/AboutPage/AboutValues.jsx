"use client";
import { motion } from 'framer-motion';
import { SectionLabel } from '../../common';

const values = [
  {
    num: '01',
    title: 'Brutal Honesty',
    desc: 'We tell you what works, not what sounds good. No fluff, no empty promises — only actionable strategy that moves the needle.',
  },
  {
    num: '02',
    title: 'Systems Over Tasks',
    desc: 'We build infrastructure that keeps working long after the project ends. Scalable systems, not one-off fixes or quick patches.',
  },
  {
    num: '03',
    title: 'Speed With Structure',
    desc: '4-week framework. We move fast without cutting corners — because time is money and quality compounds over time.',
  },
  {
    num: '04',
    title: 'Ownership',
    desc: 'We treat your business like our own. Every decision, every detail, every outcome — we are fully invested in your success.',
  },
];

const rowFade = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

/* ── Stacked editorial rows — each value is a full-width horizontal band ─── */
export const AboutValues = () => {
  return (
    <section className="border-b border-gray-200">

      {/* ── Header ──────────────────────────────────────────────── */}
      <div className="bg-brand-black text-brand-white border-b border-gray-800">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className=""
          style={{ padding: 'clamp(1.5rem, 5vw, 8rem)', paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: 'clamp(3rem, 6vw, 5rem)' }}
        >
          <motion.div variants={rowFade} custom={0}>
            <SectionLabel
              text="Our Values"
              color="text-gray-500"
              barColor="bg-gray-600"
              barW="w-8"
              className="mb-6"
            />
          </motion.div>
          <motion.h2 variants={rowFade} custom={1} className="header-title-sync">
            WHAT WE
            <br />
            <span
              className="text-black"
              style={{ textShadow: '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6' }}
            >
              STAND FOR.
            </span>
          </motion.h2>
        </motion.div>
      </div>

      {/* ── Value Rows ──────────────────────────────────────────── */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {values.map((val, i) => {
          const isDark = i % 2 === 0;
          return (
            <motion.div
              key={val.num}
              variants={rowFade}
              custom={i}
              className={`
                group cursor-pointer border-b transition-colors duration-200 touch-manipulation
                ${isDark
                  ? 'bg-brand-black text-brand-white border-gray-800 hover:bg-brand-white hover:text-brand-black'
                  : 'bg-brand-white text-brand-black border-gray-200 hover:bg-brand-black hover:text-brand-white'
                }
              `}
            >
              {/* ── Mobile: card-style stacked layout ───────────────── */}
              {/* ── Desktop: horizontal row layout ─────────────────── */}
              <div className="px-5 py-6 sm:px-10 sm:py-10 lg:px-16 lg:py-14">

                {/* Mobile: Number + Title inline row */}
                <div className="flex items-center gap-4 sm:hidden mb-4">
                  <span
                    className={`
                      text-[2rem] font-bold leading-none select-none flex-shrink-0 transition-colors duration-200
                      ${isDark ? 'text-stroke-bg-dark' : 'text-stroke-bg-light'}
                    `}
                    aria-hidden="true"
                  >
                    {val.num}
                  </span>
                  <div className={`w-[1px] h-8 flex-shrink-0 ${isDark ? 'bg-gray-700 group-hover:bg-gray-300' : 'bg-gray-200 group-hover:bg-gray-600'} transition-colors duration-200`} />
                  <h3 className="text-sm font-bold uppercase tracking-wider leading-snug">
                    {val.title}
                  </h3>
                </div>

                {/* Mobile: Description below */}
                <p className={`
                  sm:hidden text-xs leading-relaxed transition-colors duration-200
                  ${isDark ? 'text-gray-400 group-hover:text-gray-500' : 'text-gray-500 group-hover:text-gray-400'}
                `}>
                  {val.desc}
                </p>

                {/* ── Desktop: horizontal row ─────────────────────── */}
                <div className="hidden sm:flex items-center gap-0">
                  {/* Number */}
                  <div className="w-[100px] md:w-[120px] lg:w-[180px] flex-shrink-0">
                    <span
                      className={`
                        font-bold leading-none select-none transition-colors duration-200
                        ${isDark ? 'text-stroke-bg-dark' : 'text-stroke-bg-light'}
                      `}
                      style={{
                        fontSize: 'clamp(3rem, 5vw + 1rem, 5rem)',
                      }}
                      aria-hidden="true"
                    >
                      {val.num}
                    </span>
                  </div>

                  {/* Vertical divider */}
                  <div className={`
                    w-[1px] h-16 lg:h-20 flex-shrink-0 mx-6 lg:mx-10
                    ${isDark ? 'bg-gray-700 group-hover:bg-gray-300' : 'bg-gray-200 group-hover:bg-gray-600'}
                    transition-colors duration-200
                  `} />

                  {/* Title */}
                  <div className="w-[160px] md:w-[200px] lg:w-[280px] flex-shrink-0">
                    <h3 className="text-base lg:text-lg font-bold uppercase tracking-wider leading-snug">
                      {val.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className={`
                    flex-1 text-sm lg:text-[15px] leading-relaxed transition-colors duration-200
                    ${isDark ? 'text-gray-400 group-hover:text-gray-500' : 'text-gray-500 group-hover:text-gray-400'}
                  `}>
                    {val.desc}
                  </p>

                  {/* Arrow indicator */}
                  <div className={`
                    hidden lg:flex items-center justify-center flex-shrink-0
                    w-10 h-10 border ml-8 transition-opacity duration-200
                    opacity-0 group-hover:opacity-100
                    ${isDark ? 'border-gray-600' : 'border-gray-300'}
                  `}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};
