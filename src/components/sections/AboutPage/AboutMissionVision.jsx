"use client";
import { motion } from 'framer-motion';
import { SectionLabel } from '../../common';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

/* ── Asymmetric editorial layout — large quote + blocks ──────────────────── */
export const AboutMissionVision = () => {
  return (
    <section className="border-b border-gray-800">

      {/* ── Mission — massive quote block ──────────────────────── */}
      <div className="bg-brand-white text-brand-black border-b border-gray-200">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col"
          style={{ padding: 'clamp(1.5rem, 5vw, 8rem)', paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: 'clamp(3rem, 6vw, 5rem)' }}
        >
          <motion.div variants={fadeUp} custom={0}>
            <SectionLabel
              text="Our Mission"
              barColor="bg-brand-black"
              barW="w-8"
              className="mb-6 sm:mb-10"
            />
          </motion.div>

          {/* Pull-quote — mobile-friendly size with natural wrapping */}
          <motion.blockquote
            variants={fadeUp}
            custom={1}
            className="font-bold uppercase tracking-tight leading-[1.1] sm:leading-[1.05] mb-8 sm:mb-10"
            style={{ fontSize: 'clamp(1.4rem, 3.5vw + 0.5rem, 5.5rem)' }}
          >
            "To give every business — regardless of size — the digital infrastructure{' '}
            <span
              className="text-white"
              style={{ textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000' }}
            >
              once reserved for large enterprises."
            </span>
          </motion.blockquote>

          {/* <motion.div variants={fadeUp} custom={2} className="flex items-center gap-3 sm:gap-4">
            <div className="w-6 sm:w-10 h-[2px] bg-brand-black flex-shrink-0" />
            <span className="text-[9px] sm:text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">Escorbit Mission Statement</span>
          </motion.div> */}
        </motion.div>
      </div>

      {/* ── Vision — dark panel with asymmetric layout ─────────── */}
      <div className="bg-brand-black text-brand-white">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col lg:flex-row"
        >
          {/* Left — large outlined symbol (compact on mobile) */}
          <div className="lg:w-2/5 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-gray-800 py-10 sm:py-16 lg:py-0">
            <motion.span
              variants={fadeUp}
              custom={0}
              className="text-black font-bold select-none"
              style={{
                fontSize: 'clamp(5rem, 15vw, 20rem)',
                lineHeight: 0.85,
                textShadow: '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6',
              }}
              aria-hidden="true"
            >
              ∞
            </motion.span>
          </div>

          {/* Right — text */}
          <div
            className="lg:w-3/5 flex flex-col justify-center"
            style={{ padding: 'clamp(1.5rem, 5vw, 8rem)', paddingTop: 'clamp(2.5rem, 5vw, 5rem)', paddingBottom: 'clamp(2.5rem, 5vw, 5rem)' }}
          >
            <motion.div variants={fadeUp} custom={0}>
              <SectionLabel
                text="Our Vision"
                color="text-gray-500"
                barColor="bg-gray-600"
                barW="w-6"
                className="mb-6 sm:mb-8"
              />
            </motion.div>

            <motion.h2
              variants={fadeUp}
              custom={1}
              className="font-bold uppercase tracking-tight mb-6 sm:mb-8"
              style={{ fontSize: 'clamp(1.25rem, 2.5vw + 0.5rem, 3.5rem)' }}
            >
              A world where geography is never the ceiling for a business's potential.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-fluid-body text-gray-400 max-w-lg leading-relaxed tracking-wide"
            >
              Every product, service, and idea deserves to reach the customers
              it was built for — online, at scale, without limitation. We're
              building the bridge.
            </motion.p>
          </div>
        </motion.div>
      </div>

    </section>
  );
};
