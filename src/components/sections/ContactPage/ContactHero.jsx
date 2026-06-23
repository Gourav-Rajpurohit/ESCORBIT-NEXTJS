"use client";
import { Container } from '../../Container';

export const ContactHero = () => {
  return (
    <section className="bg-brand-black text-brand-white pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-24 border-b border-gray-800 relative overflow-hidden">
      <Container>
        <div className="max-w-5xl relative z-10 header-block-sync">
          <div className="flex items-center space-x-4 mb-8">
            <span className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold">Contact Us</span>
            <div className="w-8 h-[1px] bg-gray-700"></div>
          </div>
          
          <h1 className="font-black uppercase tracking-tighter leading-[0.85] max-w-5xl" style={{ fontSize: "clamp(3rem, min(10vw, 11svh), 11rem)" }}>
            <span className="block text-brand-white">LET'S BUILD SOMETHING</span>
            <span className="block text-stroke-bg-dark">THAT ACTUALLY GROWS.</span>
          </h1>
        </div>
      </Container>
    </section>
  );
};
