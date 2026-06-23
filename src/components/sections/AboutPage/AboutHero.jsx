"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SectionLabel } from '../../common';

/* ── Animation variants ──────────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const lineExpand = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.8, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const counterSlide = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.8 + i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

/* ═══════════════════════════════════════════════════════════════════════════
   AboutHero — Cinematic full-width hero with background visual
   ═══════════════════════════════════════════════════════════════════════════ */
export const AboutHero = () => {
  return (
    <section className="bg-brand-black text-brand-white min-h-[100svh] flex flex-col relative overflow-hidden touch-manipulation">

      {/* ── Background image — abstract monochromatic art ──────── */}
      <div
        className="absolute inset-0 z-0"
        aria-hidden="true"
      >
        <img
          src="/images/about-hero-bg.png"
          alt=""
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        {/* Dark gradient overlay — ensures text readability */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.7) 40%, rgba(0,0,0,0.4) 100%)',
          }}
        />
        {/* Bottom fade to solid black — clean transition to next section */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{
            background: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)',
          }}
        />
      </div>

      {/* ── Main content — left-aligned typographic statement ──── */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex-1 flex flex-col justify-center relative z-10 px-5 py-16 sm:px-10 sm:py-20 lg:px-16 xl:px-24"
      >
        {/* Section label */}
        <motion.div variants={fadeUp} custom={0}>
          <SectionLabel
            text="About Escorbit"
            color="text-gray-400"
            barColor="bg-gray-500"
            barW="w-10"
            className="mb-6 sm:mb-10"
          />
        </motion.div>

        {/* ── Giant typographic statement ──────────────────────── */}
        <motion.h1
          variants={fadeUp}
          custom={1}
          className="font-black uppercase tracking-tighter leading-[0.85] mb-6 sm:mb-8 max-w-4xl"
          style={{ fontSize: "clamp(3rem, min(10vw, 11svh), 11rem)" }}
        >
          <span className="block">WE</span>
          <span className="block">DON'T</span>
          <span
            className="block text-black"
            style={{ textShadow: '-1.5px -1.5px 0 #F6F6F6, 1.5px -1.5px 0 #F6F6F6, -1.5px 1.5px 0 #F6F6F6, 1.5px 1.5px 0 #F6F6F6' }}
          >
            BUILD
          </span>
          <span className="block">WEBSITES.</span>
        </motion.h1>

        {/* ── Expanding horizontal line ───────────────────────── */}
        <motion.div
          variants={lineExpand}
          className="w-full max-w-[120px] sm:max-w-[180px] h-[2px] bg-gray-500 mb-6 sm:mb-8 origin-left"
        />

        {/* ── Subtext ────────────────────────────────────────── */}
        <motion.p
          variants={fadeUp}
          custom={3}
          className="text-gray-300 max-w-lg leading-relaxed tracking-wide mb-8 sm:mb-12"
          style={{ fontSize: 'clamp(0.85rem, 0.5vw + 0.6rem, 1.15rem)' }}
        >
          We build digital growth systems — scalable infrastructure
          that generates revenue, not just page views.
          That's the difference.
        </motion.p>

        {/* ── Dual CTAs ────────────────────────────────────────── */}
        <motion.div variants={fadeUp} custom={4} className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <Link
            href="/contact"
            className="cursor-pointer group flex items-center justify-center gap-2.5 px-7 min-h-[48px] bg-brand-white text-brand-black text-[11px] font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-white focus:ring-offset-2 focus:ring-offset-brand-black"
          >
            Work With Us
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="/solutions"
            className="cursor-pointer flex items-center justify-center px-7 min-h-[48px] border border-gray-500 text-brand-white text-[11px] font-bold uppercase tracking-widest hover:border-brand-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:ring-offset-brand-black"
          >
            Explore Solutions
          </Link>
        </motion.div>
      </motion.div>

      {/* ── Bottom stat bar ────────────────────────────────────── */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="border-t border-gray-800 grid grid-cols-2 sm:grid-cols-4 relative z-10 bg-brand-black/90 backdrop-blur-sm"
      >
        {[
          { val: '50+',  label: 'Projects Shipped' },
          { val: '4wks', label: 'Avg. Launch Time' },
          { val: '3X',   label: 'Revenue Growth' },
          { val: '10+',  label: 'Systems Built' },
        ].map((s, i) => (
          <motion.div
            key={i}
            variants={counterSlide}
            custom={i}
            className={`
              py-5 px-4 sm:py-6 sm:px-6 flex flex-col
              ${i % 2 === 0 ? 'border-r border-gray-800' : ''}
              ${i < 2 ? 'border-b sm:border-b-0 border-gray-800' : ''}
              ${i < 3 ? 'sm:border-r' : ''}
            `}
          >
            <div
              className="font-bold whitespace-nowrap"
              style={{ fontSize: 'clamp(1.1rem, 1.5vw + 0.5rem, 2.5rem)' }}
            >
              {s.val}
            </div>
            <div className="text-fluid-label text-gray-500 uppercase tracking-widest font-semibold mt-1.5">
              {s.label}
            </div>
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
};
