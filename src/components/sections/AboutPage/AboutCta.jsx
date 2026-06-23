"use client";
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionLabel } from '../../common';

/* SVG feTurbulence noise for grain texture */
const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n' x='0' y='0'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export const AboutCta = () => {
  return (
    <section
      className="relative text-brand-white overflow-hidden touch-manipulation"
      style={{ backgroundColor: '#090909' }}
    >
      {/* ── Grain texture overlay ───────────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: GRAIN_SVG,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
          opacity: 0.055,
          mixBlendMode: 'overlay',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* ── Content ────────────────────────────────────────────── */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-10 flex flex-col justify-center min-h-[380px] sm:min-h-[450px] lg:min-h-[550px]"
        style={{ padding: 'clamp(1.5rem, 5vw, 6rem)', paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: 'clamp(3rem, 6vw, 5rem)' }}
      >
        <motion.div variants={fadeUp} custom={0}>
          <SectionLabel
            text="Work With Us"
            color="text-gray-500"
            barColor="bg-gray-600"
            barW="w-6"
            className="mb-5 sm:mb-8"
          />
        </motion.div>

        <motion.h2
          variants={fadeUp}
          custom={1}
          className="header-title-sync mb-5 sm:mb-6"
          style={{ textWrap: 'balance' }}
        >
          READY TO
          <br />
          <span
            className="text-black"
            style={{ textShadow: '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6' }}
          >
            WORK WITH US?
          </span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          custom={2}
          className="header-body-sync text-gray-400 mb-6 sm:mb-8 tracking-wide max-w-xl"
        >
          One strategy call. Zero obligation. We'll map your complete digital roadmap — free.
          Let's build something that lasts.
        </motion.p>

        <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
          {/* CTA button — 44px min touch target */}
          <Link
            href="/contact"
            className="cursor-pointer flex items-center justify-center gap-3 px-6 sm:px-7 min-h-[48px] bg-brand-white text-brand-black font-bold uppercase tracking-widest hover:bg-gray-100 transition-all duration-300 ease-out active:scale-[0.98] group w-full sm:w-max focus:outline-none focus:ring-2 focus:ring-brand-white focus:ring-offset-2 focus:ring-offset-brand-black"
            style={{ fontSize: 'clamp(0.6rem, 0.3vw + 0.5rem, 0.8rem)' }}
          >
            Book Free Strategy Call
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          {/* <p className="text-fluid-label text-gray-600 uppercase text-center sm:text-left w-full sm:w-auto">
            Free · No credit card · 30 min
          </p> */}
        </motion.div>
      </motion.div>
    </section>
  );
};
