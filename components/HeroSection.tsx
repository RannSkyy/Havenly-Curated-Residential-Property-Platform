'use client';

import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { motion } from 'motion/react';
import SplitHeading from './SplitHeading';
import StampFrame from './StampFrame';

interface HeroSectionProps {
  onExploreHomes: () => void;
  onJumpToWhy: () => void;
}

export default function HeroSection({
  onExploreHomes,
  onJumpToWhy,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="bg-[#F4F4F2] pt-10 pb-16 sm:pt-14 sm:pb-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7A7A75]">
              CURATED RESIDENTIAL ADVISORY
            </p>
            <div id="hero-heading" className="mt-3">
              <SplitHeading
                as="h1"
                immediate
                lines={[
                  'Architecture shaped',
                  'around how you',
                  'actually live',
                ]}
                className="font-serif text-[44px] sm:text-[56px] lg:text-[64px] font-normal leading-[0.95] tracking-[-0.025em] text-[#1A1A18]"
              />
            </div>

            <p className="mt-5 max-w-md text-[15px] sm:text-[16px] leading-[1.6] text-[#4E4E4A]">
              Havenly pairs character-rich Mediterranean and countryside homes
              with quiet, walkable neighborhoods chosen for daily warmth and
              long-term permanence.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreHomes}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#1A1A18] px-6 py-3 text-[14px] font-medium text-[#FAF9F7] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#33332F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18] cursor-pointer"
              >
                <span>Explore Curated Homes</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onJumpToWhy}
                className="inline-flex min-h-[44px] items-center px-2 py-2 text-[14px] font-medium text-[#1A1A18] underline decoration-[#1A1A18]/30 underline-offset-4 hover:decoration-[#1A1A18] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Read Our Philosophy
              </button>
            </div>
          </div>

          {/* Right Framed Stamp Triptych */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[16px] havenly-mesh-places p-6 sm:p-10 shadow-[0_20px_50px_rgba(26,26,24,0.08)]">
              <div className="grid grid-cols-3 gap-3 sm:gap-5 items-center">
                <motion.div
                  whileHover={{ y: -6, scale: 1.04 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="translate-y-3"
                >
                  <StampFrame
                    src="/images/stamp-handpicked.png"
                    alt="Handpicked hillside villa illustration"
                    priority
                  />
                </motion.div>

                <motion.div
                  whileHover={{ y: -6, scale: 1.05 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="-translate-y-2"
                >
                  <StampFrame
                    src="/images/stamp-places.png"
                    alt="Coastal cottage with arched blue door"
                    priority
                  />
                </motion.div>

                <motion.div
                  whileHover={{ y: -6, scale: 1.04 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="translate-y-4"
                >
                  <StampFrame
                    src="/images/stamp-lifestyle.png"
                    alt="Countryside garden pergola terrace"
                    priority
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
