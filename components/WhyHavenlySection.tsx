'use client';

import React from 'react';
import { motion } from 'motion/react';
import { PILLAR_CARDS, PillarCategory } from '@/lib/havenly';
import SplitHeading from './SplitHeading';
import StampFrame from './StampFrame';

interface WhyHavenlySectionProps {
  onSelectCategory: (category: PillarCategory) => void;
}

export default function WhyHavenlySection({
  onSelectCategory,
}: WhyHavenlySectionProps) {
  return (
    <section
      id="why-havenly"
      aria-labelledby="why-havenly-heading"
      className="bg-[#FAE0D5] py-14 sm:py-20 lg:py-24 px-4 sm:px-8"
    >
      <div className="mx-auto max-w-[1160px] bg-[#F4F4F2] px-6 py-10 sm:px-11 sm:py-14 lg:px-14 lg:py-16 shadow-[0_24px_70px_rgba(26,26,24,0.08)]">
        {/* Header Row matching reference composition */}
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7A7A75]">
              WHY HAVENLY
            </p>
            <div id="why-havenly-heading" className="mt-3">
              <SplitHeading
                as="h2"
                lines={['More than a place', 'to call home']}
                className="font-serif text-[40px] sm:text-[50px] lg:text-[58px] font-normal leading-[0.96] tracking-[-0.02em] text-[#1C1C1B]"
              />
            </div>
          </div>

          <p className="max-w-[300px] text-[13.5px] sm:text-[14px] leading-[1.55] text-[#454541] md:pt-8">
            We look beyond square footage and addresses to find homes with
            character, comfort, and a true sense of place.
          </p>
        </div>

        {/* 3-Column Postage-Stamp Pillar Cards */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {PILLAR_CARDS.map((card, index) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.52,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group"
            >
              <button
                type="button"
                onClick={() => onSelectCategory(card.id)}
                aria-label={`Explore ${card.title}`}
                className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A1A18] cursor-pointer"
              >
                <div
                  className={`relative aspect-[1.08/1] w-full overflow-hidden rounded-[14px] flex items-center justify-center p-6 sm:p-7 ${card.backdropClass}`}
                >
                  <motion.div
                    whileHover={{ scale: 1.075, y: -2 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="w-[56%] max-w-[196px] group-hover:scale-[1.075] transition-transform duration-200 ease-out"
                  >
                    <StampFrame
                      src={card.image}
                      alt={card.alt}
                      priority={index === 1}
                    />
                  </motion.div>
                </div>

                <h3 className="mt-4 text-[18px] sm:text-[19px] font-semibold tracking-[-0.015em] text-[#1A1A18] group-hover:underline decoration-[#1A1A18]/40 underline-offset-4">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-[13px] sm:text-[13.5px] leading-[1.52] text-[#575753]">
                  {card.description}
                </p>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
