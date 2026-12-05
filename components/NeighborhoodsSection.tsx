'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Compass, Sun, Trees } from 'lucide-react';
import { motion } from 'motion/react';
import { NEIGHBORHOOD_PROFILES, SettingPreference } from '@/lib/havenly';
import SplitHeading from './SplitHeading';
import StampFrame from './StampFrame';

interface NeighborhoodsSectionProps {
  onBrowseRegion: (region: SettingPreference) => void;
}

export default function NeighborhoodsSection({
  onBrowseRegion,
}: NeighborhoodsSectionProps) {
  const [selectedRegion, setSelectedRegion] =
    useState<SettingPreference>('coastal');

  const activeProfile =
    NEIGHBORHOOD_PROFILES.find((p) => p.id === selectedRegion) ??
    NEIGHBORHOOD_PROFILES[0];

  return (
    <section
      id="neighborhoods"
      aria-labelledby="neighborhoods-heading"
      className="bg-[#FAF9F7] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#1A1A18]/8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7A7A75]">
              NEIGHBORHOOD GUIDES
            </p>
            <div id="neighborhoods-heading" className="mt-2.5">
              <SplitHeading
                as="h2"
                lines={['Places worth living,', 'season after season']}
                className="font-serif text-[38px] sm:text-[48px] font-normal leading-[0.98] tracking-[-0.02em] text-[#1A1A18]"
              />
            </div>
          </div>

          {/* Region Switcher */}
          <div
            role="tablist"
            aria-label="Select neighborhood region"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EEEDE9] p-1"
          >
            {NEIGHBORHOOD_PROFILES.map((region) => {
              const active = region.id === selectedRegion;
              return (
                <button
                  key={region.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedRegion(region.id)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18] ${
                    active
                      ? 'bg-[#FAF9F7] text-[#1A1A18] shadow-xs'
                      : 'text-[#575753] hover:text-[#1A1A18]'
                  }`}
                >
                  {region.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Neighborhood Profile Panel */}
        <motion.div
          key={activeProfile.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch rounded-[16px] border border-[#1A1A18]/10 bg-[#F4F4F2] p-6 sm:p-8"
        >
          <div
            className={`lg:col-span-5 flex items-center justify-center rounded-[12px] p-8 ${activeProfile.backdropClass}`}
          >
            <div className="w-[58%] max-w-[200px]">
              <StampFrame
                src={activeProfile.image}
                alt={activeProfile.name}
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-[12px] font-medium text-[#686864]">
                {activeProfile.subtitle}
              </p>
              <h3 className="mt-1.5 font-serif text-[32px] sm:text-[38px] leading-tight text-[#1A1A18]">
                {activeProfile.name}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-[#454541]">
                {activeProfile.description}
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-5 py-5 border-y border-[#1A1A18]/10">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[12px] text-[#686864]">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Walkability Index</span>
                  </p>
                  <p className="mt-1 text-[22px] font-semibold tabular-nums text-[#1A1A18]">
                    {activeProfile.walkScore} / 100
                  </p>
                </div>

                <div>
                  <p className="inline-flex items-center gap-1.5 text-[12px] text-[#686864]">
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sunlit Days / Year</span>
                  </p>
                  <p className="mt-1 text-[22px] font-semibold tabular-nums text-[#1A1A18]">
                    {activeProfile.sunDaysPerYear} days
                  </p>
                </div>

                <div>
                  <p className="inline-flex items-center gap-1.5 text-[12px] text-[#686864]">
                    <Trees className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Typical Grounds</span>
                  </p>
                  <p className="mt-1 text-[22px] font-semibold tabular-nums text-[#1A1A18]">
                    {activeProfile.avgLotSize}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-[13.5px] text-[#454541]">
                <span className="font-semibold text-[#1A1A18]">
                  Signature Character:
                </span>{' '}
                {activeProfile.signatureFeature}
              </p>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onBrowseRegion(activeProfile.id)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#1A1A18] px-5 py-2.5 text-[13.5px] font-medium text-[#FAF9F7] hover:bg-[#33332F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18]"
              >
                <span>Browse {activeProfile.name} Homes</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
