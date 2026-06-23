"use client";
import { motion } from 'framer-motion';
import { SectionLabel } from '../../common';

const team = [
  { num: '01', department: 'Strategy', role: 'Founder & CEO', dark: true },
  { num: '02', department: 'UI/UX', role: 'Head of Design', dark: false },
  { num: '03', department: 'Ads & Growth', role: 'Growth Lead', dark: true },
  { num: '04', department: 'Dev & Infra', role: 'Tech Lead', dark: false },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

/* ── Magazine-style team: large header + vertical cards ───────────────────── */
export const AboutTeam = () => {
  return (
    <section className="border-b border-gray-200">

      {/* ── Header — full-width with description ────────────────── */}
      <div className="bg-brand-white text-brand-black border-b border-gray-200">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-8"
          style={{ padding: 'clamp(1.5rem, 5vw, 8rem)', paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: 'clamp(3rem, 6vw, 5rem)' }}
        >
          <div>
            <motion.div variants={fadeUp} custom={0}>
              <SectionLabel
                text="The Team"
                barColor="bg-brand-black"
                barW="w-8"
                className="mb-6"
              />
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="header-title-sync">
              THE PEOPLE
              <br />
              <span
                className="text-white"
                style={{ textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000' }}
              >
                BEHIND IT ALL.
              </span>
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-fluid-body text-gray-500 max-w-sm leading-relaxed tracking-wide lg:pb-2"
          >
            A lean, senior team. No juniors, no overhead.
            Every person on our team has shipped at scale.
          </motion.p>
        </motion.div>
      </div>

      {/* ── Team Cards ───────────────────────────────────────────── */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {/* ── Mobile: compact horizontal rows (no giant numbers) ── */}
        <div className="sm:hidden">
          {team.map((member, i) => {
            const isDark = member.dark;
            return (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                className={`
                  flex items-center gap-5 px-5 py-6 border-b touch-manipulation
                  ${isDark ? 'bg-brand-black text-brand-white border-gray-800' : 'bg-brand-light text-brand-black border-gray-200'}
                `}
              >
                {/* Outlined number — compact */}
                <span
                  className={`text-[2.5rem] font-bold leading-none select-none flex-shrink-0 ${isDark ? 'text-black' : 'text-white'}`}
                  style={{
                    textShadow: isDark
                      ? '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6'
                      : '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000',
                  }}
                  aria-hidden="true"
                >
                  {member.num}
                </span>

                {/* Divider */}
                <div className={`w-[1px] h-10 flex-shrink-0 ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`} />

                {/* Text block */}
                <div className="flex-1 min-w-0">
                  <div className={`text-[8px] uppercase tracking-[0.25em] font-bold mb-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                    {member.department}
                  </div>
                  <h3 className="text-base font-bold uppercase tracking-tight leading-tight">
                    {member.role}
                  </h3>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Tablet/Desktop: tall vertical cards ──────────────── */}
        <div className="hidden sm:grid sm:grid-cols-2 xl:grid-cols-4">
          {team.map((member, i) => {
            const isDark = member.dark;
            return (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                className={`
                  group relative cursor-pointer overflow-hidden
                  transition-colors duration-200 ease-out
                  ${isDark ? 'bg-brand-black text-brand-white' : 'bg-brand-light text-brand-black'}
                `}
                style={{
                  borderRight: '1px solid',
                  borderBottom: '1px solid',
                  borderColor: isDark ? '#1f2937' : '#e5e7eb',
                }}
              >
                {/* Top — department + line */}
                <div className="p-8 sm:p-10 lg:p-12 pb-0">
                  <div className={`text-[9px] uppercase tracking-[0.25em] font-bold mb-6 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                    {member.department}
                  </div>
                  <div className={`w-full h-[1px] ${isDark ? 'bg-gray-800' : 'bg-gray-200'}`} />
                </div>

                {/* Large outlined number */}
                <div className="flex items-center justify-center py-10 sm:py-14 lg:py-20">
                  <span
                    className={`font-bold select-none ${isDark ? 'text-black' : 'text-white'}`}
                    style={{
                      fontSize: 'clamp(5rem, 10vw, 10rem)',
                      lineHeight: 0.85,
                      textShadow: isDark
                        ? '-1.5px -1.5px 0 #F6F6F6, 1.5px -1.5px 0 #F6F6F6, -1.5px 1.5px 0 #F6F6F6, 1.5px 1.5px 0 #F6F6F6'
                        : '-1.5px -1.5px 0 #000, 1.5px -1.5px 0 #000, -1.5px 1.5px 0 #000, 1.5px 1.5px 0 #000',
                    }}
                    aria-hidden="true"
                  >
                    {member.num}
                  </span>
                </div>

                {/* Bottom — role title */}
                <div className="p-8 sm:p-10 lg:p-12 pt-0">
                  <div className={`w-full h-[1px] mb-6 ${isDark ? 'bg-gray-800' : 'bg-gray-200'}`} />
                  <h3
                    className="font-bold uppercase tracking-tight leading-tight"
                    style={{ fontSize: 'clamp(1rem, 1.5vw + 0.5rem, 1.5rem)' }}
                  >
                    {member.role}
                  </h3>
                  <div className={`mt-4 w-0 group-hover:w-8 h-[2px] transition-all duration-200 ${isDark ? 'bg-brand-white' : 'bg-brand-black'}`} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};
