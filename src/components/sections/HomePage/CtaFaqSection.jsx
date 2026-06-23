"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from 'next/link';
import { SectionLabel } from '../../common';

const faqs = [
  {
    meta: "01 / Operations",
    question: "WHAT EXACTLY DOES ESCORBIT DO?",
    answer: "We build digital systems and scalable frontend architectures tailored for modern startups. We don't just design web pages; we engineer robust digital growth platforms.",
  },
  {
    meta: "02 / Timeline",
    question: "HOW LONG DOES IT TAKE TO GO LIVE?",
    answer: "Most standard systems take 4 weeks from strategy to deployment. We operate in intense, highly-focused sprints to ensure rapid time-to-market.",
  },
  {
    meta: "03 / Prerequisites",
    question: "DO I NEED AN EXISTING WEBSITE?",
    answer: "No. In fact, starting from scratch allows us to build the architecture perfectly without dealing with legacy technical debt.",
  },
  {
    meta: "04 / Partnership",
    question: "HOW IS ESCORBIT DIFFERENT FROM AN AGENCY?",
    answer: "We act as your dedicated technical growth partner. We align our engineering efforts directly with your business KPIs, rather than just delivering a product and vanishing.",
  },
];

export const CtaFaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Handle Escape key to close the open accordion
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && openIndex !== null) {
        setOpenIndex(null);
        // Focus return handled natively since focus remains on the triggering button when closed via Escape
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [openIndex]);

  return (
    <section className="w-full border-b border-gray-800 bg-[#030305] text-brand-white">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        
        {/* LEFT: Massive CTA Block (Grid Col 1-7) */}
        <div className="lg:col-span-7 bg-brand-black text-brand-white lg:bg-brand-white lg:text-brand-black p-8 sm:p-12 lg:p-20 xl:p-24 border-b lg:border-b-0 lg:border-r border-gray-800 flex flex-col justify-center group relative overflow-hidden">
          
          {/* Subtle background pattern - Mobile (White grid on black BG, more visible) */}
          <div className="absolute inset-0 opacity-[0.08] lg:opacity-0 pointer-events-none transition-opacity" style={{ backgroundImage: 'linear-gradient(#F6F6F6 1px, transparent 1px), linear-gradient(90deg, #F6F6F6 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
          {/* Subtle background pattern - Desktop (Black grid on white BG) */}
          <div className="absolute inset-0 opacity-0 lg:opacity-[0.03] pointer-events-none transition-opacity" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

          <div className="relative z-10">
            <SectionLabel
              text="Initiate Sequence"
              color="text-brand-white lg:text-brand-black"
              barColor="bg-brand-white lg:bg-brand-black"
              className="mb-12"
            />

            <h2 className="text-5xl sm:text-7xl lg:text-[6vw] font-black uppercase tracking-tighter leading-[0.85] mb-8 text-brand-white lg:text-brand-black">
              READY TO<br/>
              ESCAPE<br/>
              <span className="inline lg:hidden text-brand-black" style={{ textShadow: '-1px -1px 0 #F6F6F6, 1px -1px 0 #F6F6F6, -1px 1px 0 #F6F6F6, 1px 1px 0 #F6F6F6' }}>YOUR ORBIT?</span>
              <span className="hidden lg:inline text-brand-white" style={{ textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000' }}>YOUR ORBIT?</span>
            </h2>

            <p className="text-sm sm:text-base text-gray-400 lg:text-gray-600 mb-12 max-w-md leading-relaxed">
              One strategy call. Zero obligation. We'll map your complete digital expansion roadmap — completely free.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <Link href="/contact" className="px-10 py-5 bg-brand-white text-brand-black lg:bg-[#0E1217] lg:text-brand-white text-[13px] font-bold uppercase tracking-widest hover:bg-gray-200 lg:hover:bg-[#1A2027] transition-all duration-300 ease-out active:scale-[0.98] flex items-center justify-center gap-5 group w-full sm:w-auto">
              <span>Book Strategy Call</span>
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="1.5" d="M4 12h16m0 0l-6-6m6 6l-6 6"></path>
              </svg>
            </Link>
            {/* <span className="text-[12px] text-gray-500 uppercase tracking-widest">Free · No credit card · 30 min</span> */}
          </div>
        </div>

        {/* RIGHT: FAQ Vertical Accordion (Grid Col 8-12) */}
        <div className="lg:col-span-5 bg-[#030305] flex flex-col">
          
          <div className="p-8 sm:p-10 lg:p-12 xl:p-16 border-b border-gray-800 bg-[#050505]">
            <SectionLabel
              text="Intelligence Database"
              color="text-brand-white"
              barColor="bg-brand-white"
              className="mb-4"
            />
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight">
              Common Queries.
            </h3>
          </div>

          <div className="flex flex-col">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <button 
                  key={index}
                  onClick={() => toggleFaq(index)}
                  className={`w-full text-left border-b border-gray-800 cursor-pointer group transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-white focus-visible:bg-gray-900 ${isOpen ? 'bg-brand-white text-brand-black' : 'hover:bg-brand-white hover:text-brand-black'}`}
                  aria-expanded={isOpen}
                >
                  <div className="p-8 sm:p-10 lg:px-12 xl:px-16 py-8 flex justify-between items-start gap-8">
                    <div className="flex flex-col">
                      <span className={`text-[10px] uppercase tracking-widest font-mono mb-3 transition-colors ${isOpen ? 'text-gray-500' : 'text-gray-500 group-hover:text-gray-500'}`}>
                        {faq.meta}
                      </span>
                      <h4 className="text-xl sm:text-2xl font-bold uppercase tracking-wider pr-4">
                        {faq.question}
                      </h4>
                    </div>
                    <div className={`text-3xl font-light transition-all duration-300 mt-2 ${isOpen ? 'rotate-45 text-brand-black' : 'text-gray-500 group-hover:text-brand-black'}`} aria-hidden="true">
                      +
                    </div>
                  </div>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-8 sm:px-10 lg:px-12 xl:px-16 pb-8  text-sm sm:text-base text-gray-700 leading-relaxed max-w-xl">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
