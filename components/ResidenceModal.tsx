'use client';

import React, { useEffect } from 'react';
import { Calendar, Check, Heart, MapPin, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Residence, formatSqft, formatUsd } from '@/lib/havenly';
import StampFrame from './StampFrame';

interface ResidenceModalProps {
  residence: Residence | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onRequestViewing: (residence: Residence) => void;
}

export default function ResidenceModal({
  residence,
  isSaved,
  onClose,
  onToggleSave,
  onRequestViewing,
}: ResidenceModalProps) {
  useEffect(() => {
    if (!residence) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [residence, onClose]);

  return (
    <AnimatePresence>
      {residence && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-residence-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A18]/55 p-4 sm:p-6 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[16px] bg-[#FAF9F7] shadow-2xl border border-[#1A1A18]/12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${residence.title} details`}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#1A1A18]/15 bg-[#FAF9F7]/95 text-[#1A1A18] hover:bg-[#1A1A18] hover:text-[#FAF9F7] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left visual stamp column */}
              <div
                className={`md:col-span-5 flex items-center justify-center p-8 ${residence.backdropGradient}`}
              >
                <div className="w-[64%] max-w-[200px]">
                  <StampFrame
                    src={residence.image}
                    alt={`${residence.title} architectural illustration`}
                  />
                </div>
              </div>

              {/* Right details column */}
              <div className="md:col-span-7 p-6 sm:p-8">
                <div className="flex items-center gap-2 text-[12px] text-[#686864]">
                  <span>{residence.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>Restored {residence.yearRestored}</span>
                </div>

                <h3
                  id="modal-residence-title"
                  className="mt-2 font-serif text-[34px] leading-tight text-[#1A1A18]"
                >
                  {residence.title}
                </h3>

                <p className="mt-1 inline-flex items-center gap-1.5 text-[14px] text-[#575753]">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{residence.location}</span>
                </p>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y border-[#1A1A18]/10">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#7A7A75]">
                      Asking
                    </p>
                    <p className="mt-0.5 text-[15px] font-semibold tabular-nums text-[#1A1A18]">
                      {formatUsd(residence.price)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#7A7A75]">
                      Interior
                    </p>
                    <p className="mt-0.5 text-[15px] font-semibold tabular-nums text-[#1A1A18]">
                      {formatSqft(residence.sqft)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#7A7A75]">
                      Bedrooms
                    </p>
                    <p className="mt-0.5 text-[15px] font-semibold tabular-nums text-[#1A1A18]">
                      {residence.bedrooms}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#7A7A75]">
                      Bathrooms
                    </p>
                    <p className="mt-0.5 text-[15px] font-semibold tabular-nums text-[#1A1A18]">
                      {residence.bathrooms}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-[14px] leading-[1.6] text-[#3F3F3C]">
                  {residence.architecturalNotes}
                </p>

                <ul className="mt-4 space-y-2">
                  {residence.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#454541]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1A1A18]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onRequestViewing(residence)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#1A1A18] px-5 py-2.5 text-[13.5px] font-medium text-[#FAF9F7] hover:bg-[#33332F] cursor-pointer"
                  >
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span>Request Private Viewing</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleSave(residence.id)}
                    aria-pressed={isSaved}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#1A1A18]/18 bg-white px-4 py-2.5 text-[13.5px] font-medium text-[#1A1A18] hover:border-[#1A1A18]/45 cursor-pointer"
                  >
                    <Heart
                      className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{isSaved ? 'Saved' : 'Save Home'}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
