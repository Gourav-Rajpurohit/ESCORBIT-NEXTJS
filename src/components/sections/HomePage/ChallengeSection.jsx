"use client";
import { useRef } from 'react';
import { SectionLabel } from '../../common';
import squareIcon from '../../../assets/icons/square.svg';
import circleIcon from '../../../assets/icons/circle.svg';
import triangleIcon from '../../../assets/icons/triangle.svg';
import squareInSquareIcon from '../../../assets/icons/sqaure in square.svg';
export const ChallengeSection = () => {

  return (
    <section className="bg-brand-white text-brand-black border-b border-black overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Side */}
        <div className="header-block-sync border-black border-b lg:border-b-0 lg:border-r">
          <div className="my-auto">
            <SectionLabel
              text="The Challenge"
              barColor="bg-brand-black"
              className="mb-4 sm:mb-8"
            />

            <h2 className="header-title-sync mb-0 sm:mb-6">
              EVERY<br />
              BUSINESS<br />
              <span className="text-white" style={{ textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000' }}>STARTS IN</span><br />
              AN ORBIT.
            </h2>

            <p className="header-body-sync text-gray-600 mt-6 sm:mt-0">
              Limited reach. Outdated systems.<br />
              Local dependency. Weak online presence.
            </p>
          </div>
        </div>

        {/* Right Side — CSS grid guarantees cards always touch seamlessly and equally divide height */}
        <div className="grid grid-cols-2 grid-rows-2 overflow-hidden h-full">

          {/* Card 1 */}
          <div className="bg-brand-black text-brand-white p-5 sm:p-10 lg:p-12 flex flex-col justify-start aspect-square lg:aspect-auto">
            <img src={squareIcon} alt="Square Icon" className="w-8 h-8 object-contain" />
            <div className="mt-6 sm:mt-16 lg:mt-24">
              <h3 className="text-[13px] sm:text-base lg:text-fluid-card font-bold uppercase tracking-wider">Fixed Range</h3>
              <p className="text-fluid-tag text-gray-500 mt-2">Trapped in local geography</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#F6F6F6] border border-brand-black text-brand-black p-5 sm:p-10 lg:p-12 flex flex-col justify-start aspect-square lg:aspect-auto">
            <img src={circleIcon} alt="Circle Icon" className="w-8 h-8 object-contain" />
            <div className="mt-6 sm:mt-16 lg:mt-24">
              <h3 className="text-[13px] sm:text-base lg:text-fluid-card font-bold uppercase tracking-wider">Low Visibility</h3>
              <p className="text-fluid-tag text-gray-500 mt-2">Invisible to digital buyers</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-[#F6F6F6] border border-brand-black text-brand-black p-5 sm:p-10 lg:p-12 flex flex-col justify-start aspect-square lg:aspect-auto">
            <img src={triangleIcon} alt="Triangle Icon" className="w-8 h-8 object-contain" />
            <div className="mt-6 sm:mt-16 lg:mt-24">
              <h3 className="text-[13px] sm:text-base lg:text-fluid-card font-bold uppercase tracking-wider">Not Scalable</h3>
              <p className="text-fluid-tag text-gray-500 mt-2">Operations hit a ceiling</p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-brand-black text-brand-white p-5 sm:p-10 lg:p-12 flex flex-col justify-start aspect-square lg:aspect-auto">
            <img src={squareInSquareIcon} alt="Square inside Square Icon" className="w-8 h-8 object-contain" />
            <div className="mt-6 sm:mt-16 lg:mt-24">
              <h3 className="text-[13px] sm:text-base lg:text-fluid-card font-bold uppercase tracking-wider">Offline Only</h3>
              <p className="text-fluid-tag text-gray-500 mt-2">Revenue tied to foot traffic</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
