'use client';

import React, { useMemo } from 'react';
import {
  ArrowUpRight,
  BedDouble,
  ChevronDown,
  Heart,
  MapPin,
  Maximize2,
  RotateCcw,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  PillarCategory,
  Residence,
  SettingPreference,
  SortOption,
  filterAndSortResidences,
  formatSqft,
  formatUsd,
} from '@/lib/havenly';
import SplitHeading from './SplitHeading';
import StampFrame from './StampFrame';

interface ResidencesSectionProps {
  residences: Residence[];
  activeCategory: PillarCategory | 'all';
  onCategoryChange: (cat: PillarCategory | 'all') => void;
  activeRegion: SettingPreference | 'all';
  onRegionChange: (region: SettingPreference | 'all') => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  savedIds: string[];
  onlySaved: boolean;
  onToggleOnlySaved: () => void;
  onToggleSave: (id: string) => void;
  onOpenResidence: (residence: Residence) => void;
}

const CATEGORY_TABS: Array<{ id: PillarCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All Homes' },
  { id: 'handpicked', label: 'Handpicked Homes' },
  { id: 'places', label: 'Places Worth Living' },
  { id: 'lifestyle', label: 'Made for Your Lifestyle' },
];

export default function ResidencesSection({
  residences,
  activeCategory,
  onCategoryChange,
  activeRegion,
  onRegionChange,
  sortBy,
  onSortChange,
  savedIds,
  onlySaved,
  onToggleOnlySaved,
  onToggleSave,
  onOpenResidence,
}: ResidencesSectionProps) {
  const visibleResidences = useMemo(
    () =>
      filterAndSortResidences(residences, {
        category: activeCategory,
        region: activeRegion,
        sortBy,
        savedIds,
        onlySaved,
      }),
    [residences, activeCategory, activeRegion, sortBy, savedIds, onlySaved]
  );

  const resetFilters = () => {
    onCategoryChange('all');
    onRegionChange('all');
    onSortChange('featured');
    if (onlySaved) onToggleOnlySaved();
  };

  return (
    <section
      id="residences"
      aria-labelledby="residences-heading"
      className="bg-[#F4F4F2] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#1A1A18]/8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7A7A75]">
              CURATED PORTFOLIO
            </p>
            <div id="residences-heading" className="mt-2.5">
              <SplitHeading
                as="h2"
                lines={['Residences with', 'lasting character']}
                className="font-serif text-[38px] sm:text-[48px] font-normal leading-[0.98] tracking-[-0.02em] text-[#1A1A18]"
              />
            </div>
          </div>

          <p className="max-w-sm text-[14px] leading-[1.6] text-[#575753]">
            Filter by collection, region, or saved homes. Every listing includes
            architectural provenance and private tour availability.
          </p>
        </div>

        {/* Filter & Sort Controls */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between pb-6 border-b border-[#1A1A18]/10">
          {/* Collection Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter residences by collection"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORY_TABS.map((tab) => {
              const selected = activeCategory === tab.id && !onlySaved;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    if (onlySaved) onToggleOnlySaved();
                    onCategoryChange(tab.id);
                  }}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18] ${
                    selected
                      ? 'bg-[#1A1A18] text-[#FAF9F7]'
                      : 'bg-[#E9E8E4] text-[#454541] hover:bg-[#DFDDD7] hover:text-[#1A1A18]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}

            <button
              type="button"
              aria-pressed={onlySaved}
              onClick={onToggleOnlySaved}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3.5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18] ${
                onlySaved
                  ? 'bg-[#1A1A18] text-[#FAF9F7]'
                  : 'bg-[#FAF9F7] border border-[#1A1A18]/15 text-[#1A1A18] hover:border-[#1A1A18]/40'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${onlySaved ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>Saved ({savedIds.length})</span>
            </button>
          </div>

          {/* Region & Sort Dropdowns */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <label htmlFor="region-filter" className="sr-only">
                Filter by region
              </label>
              <select
                id="region-filter"
                value={activeRegion}
                onChange={(e) =>
                  onRegionChange(e.target.value as SettingPreference | 'all')
                }
                className="min-h-[40px] appearance-none rounded-md border border-[#1A1A18]/15 bg-[#FAF9F7] pl-3.5 pr-9 py-2 text-[13px] font-medium text-[#1A1A18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18] cursor-pointer"
              >
                <option value="all">All Regions</option>
                <option value="coastal">Mediterranean Coast</option>
                <option value="countryside">Sunlit Countryside</option>
                <option value="hillside">Historic Hillside Towns</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#575753]"
                aria-hidden="true"
              />
            </div>

            <div className="relative">
              <label htmlFor="sort-residences" className="sr-only">
                Sort residences
              </label>
              <select
                id="sort-residences"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="min-h-[40px] appearance-none rounded-md border border-[#1A1A18]/15 bg-[#FAF9F7] pl-3.5 pr-9 py-2 text-[13px] font-medium text-[#1A1A18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18] cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="sqft-desc">Size: Largest First</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#575753]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Residence Cards Grid or Empty State */}
        {visibleResidences.length === 0 ? (
          <div className="mt-12 rounded-xl border border-[#1A1A18]/10 bg-[#FAF9F7] p-10 text-center">
            <p className="font-serif text-[28px] text-[#1A1A18]">
              No matching residences
            </p>
            <p className="mt-2 text-[14px] text-[#575753]">
              {onlySaved
                ? 'Save a home with the heart button to compare your favorites here.'
                : 'Try adjusting your collection or region filters to view available homes.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#1A1A18] px-4 py-2 text-[13px] font-medium text-[#FAF9F7] hover:bg-[#33332F] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Show All Homes</span>
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleResidences.map((residence, idx) => {
              const isSaved = savedIds.includes(residence.id);
              return (
                <motion.article
                  key={residence.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  whileHover={{ y: -4 }}
                  transition={{
                    duration: 0.42,
                    delay: (idx % 3) * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col rounded-[14px] border border-[#1A1A18]/10 bg-[#FAF9F7] p-4 transition-shadow duration-200 hover:shadow-[0_18px_40px_rgba(26,26,24,0.08)]"
                >
                  {/* Visual Showcase */}
                  <div
                    className={`relative aspect-[1.15/1] w-full overflow-hidden rounded-[10px] flex items-center justify-center p-5 ${residence.backdropGradient}`}
                  >
                    <div className="w-[52%] max-w-[168px] transition-transform duration-200 hover:scale-105">
                      <StampFrame
                        src={residence.image}
                        alt={`${residence.title} in ${residence.location}`}
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleSave(residence.id)}
                      aria-label={
                        isSaved
                          ? `Remove ${residence.title} from saved homes`
                          : `Save ${residence.title} to favorites`
                      }
                      aria-pressed={isSaved}
                      className={`absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18] ${
                        isSaved
                          ? 'border-[#1A1A18] bg-[#1A1A18] text-[#FAF9F7]'
                          : 'border-[#1A1A18]/12 bg-[#FAF9F7]/90 text-[#1A1A18] hover:bg-[#FAF9F7]'
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Unboxed Editorial Metadata */}
                  <div className="mt-4 flex flex-1 flex-col">
                    <div className="flex items-center gap-1.5 text-[12px] text-[#686864]">
                      <span>{residence.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>Restored {residence.yearRestored}</span>
                    </div>

                    <div className="mt-1.5 flex items-baseline justify-between gap-3">
                      <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-[#1A1A18]">
                        {residence.title}
                      </h3>
                      <span className="text-[15px] font-semibold tabular-nums text-[#1A1A18] whitespace-nowrap">
                        {formatUsd(residence.price)}
                      </span>
                    </div>

                    <p className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-[#575753]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{residence.location}</span>
                    </p>

                    <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[#575753] line-clamp-2">
                      {residence.summary}
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-[#1A1A18]/8 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 text-[12.5px] tabular-nums text-[#575753]">
                        <span className="inline-flex items-center gap-1">
                          <BedDouble className="h-3.5 w-3.5" aria-hidden="true" />
                          {residence.bedrooms} Beds
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {formatSqft(residence.sqft)}
                        </span>
                      </div>

                      <button
                        type="button"
                        aria-label={`View details for ${residence.title}`}
                        onClick={() => onOpenResidence(residence)}
                        className="inline-flex min-h-[38px] items-center gap-1 text-[13px] font-semibold text-[#1A1A18] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18]"
                      >
                        <span>View Residence</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
