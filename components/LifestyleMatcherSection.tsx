'use client';

import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { motion } from 'motion/react';
import {
  LightPreference,
  PacePreference,
  RESIDENCES,
  Residence,
  SettingPreference,
  formatUsd,
  matchLifestyleResidences,
} from '@/lib/havenly';
import SplitHeading from './SplitHeading';

interface LifestyleMatcherSectionProps {
  onOpenResidence: (residence: Residence) => void;
  onSendBrief: (briefSummary: string) => void;
}

const SETTING_OPTIONS: Array<{ id: SettingPreference; label: string }> = [
  { id: 'coastal', label: 'Coastal Cove' },
  { id: 'countryside', label: 'Open Countryside' },
  { id: 'hillside', label: 'Hillside Village' },
];

const LIGHT_OPTIONS: Array<{ id: LightPreference; label: string }> = [
  { id: 'morning-terrace', label: 'Morning Loggia' },
  { id: 'courtyard-garden', label: 'Garden Pergola' },
  { id: 'sea-breeze', label: 'Sea-Facing Steps' },
];

const PACE_OPTIONS: Array<{ id: PacePreference; label: string }> = [
  { id: 'quiet-retreat', label: 'Quiet Retreat' },
  { id: 'village-walkable', label: 'Walkable Village' },
  { id: 'gathering-host', label: 'Long-Table Hosting' },
];

export default function LifestyleMatcherSection({
  onOpenResidence,
  onSendBrief,
}: LifestyleMatcherSectionProps) {
  const [setting, setSetting] = useState<SettingPreference>('countryside');
  const [light, setLight] = useState<LightPreference>('courtyard-garden');
  const [pace, setPace] = useState<PacePreference>('gathering-host');

  const recommendations = useMemo(
    () => matchLifestyleResidences(RESIDENCES, { setting, light, pace }),
    [setting, light, pace]
  );

  const handleApplyBrief = () => {
    const sLabel = SETTING_OPTIONS.find((o) => o.id === setting)?.label;
    const lLabel = LIGHT_OPTIONS.find((o) => o.id === light)?.label;
    const pLabel = PACE_OPTIONS.find((o) => o.id === pace)?.label;
    onSendBrief(
      `Lifestyle preference brief: ${sLabel}, ${lLabel}, oriented around a ${pLabel} pace.`
    );
  };

  return (
    <section
      id="lifestyle-matcher"
      aria-labelledby="lifestyle-heading"
      className="bg-[#F4F4F2] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#1A1A18]/8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7A7A75]">
              MADE FOR YOUR LIFESTYLE
            </p>
            <div id="lifestyle-heading" className="mt-2.5">
              <SplitHeading
                as="h2"
                lines={['Tailored to your', 'everyday rhythm']}
                className="font-serif text-[38px] sm:text-[48px] font-normal leading-[0.98] tracking-[-0.02em] text-[#1A1A18]"
              />
            </div>
          </div>

          <p className="max-w-sm text-[14px] leading-[1.6] text-[#575753]">
            Select the setting, outdoor architecture, and pace that matter most
            to see matching residences immediately.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Interactive Preference Selectors */}
          <div className="lg:col-span-5 rounded-[14px] border border-[#1A1A18]/10 bg-[#FAF9F7] p-6 space-y-6">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#686864]">
                01. Preferred Setting
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SETTING_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={setting === opt.id}
                    onClick={() => setSetting(opt.id)}
                    className={`min-h-[40px] rounded-md px-3.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      setting === opt.id
                        ? 'bg-[#1A1A18] text-[#FAF9F7]'
                        : 'bg-[#EEEDE9] text-[#454541] hover:bg-[#E2E0DA]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#686864]">
                02. Outdoor & Light Orientation
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {LIGHT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={light === opt.id}
                    onClick={() => setLight(opt.id)}
                    className={`min-h-[40px] rounded-md px-3.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      light === opt.id
                        ? 'bg-[#1A1A18] text-[#FAF9F7]'
                        : 'bg-[#EEEDE9] text-[#454541] hover:bg-[#E2E0DA]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#686864]">
                03. Daily Pace
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {PACE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={pace === opt.id}
                    onClick={() => setPace(opt.id)}
                    className={`min-h-[40px] rounded-md px-3.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      pace === opt.id
                        ? 'bg-[#1A1A18] text-[#FAF9F7]'
                        : 'bg-[#EEEDE9] text-[#454541] hover:bg-[#E2E0DA]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-[#1A1A18]/10">
              <button
                type="button"
                onClick={handleApplyBrief}
                className="inline-flex w-full min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#1A1A18] px-4 py-2.5 text-[13.5px] font-medium text-[#FAF9F7] hover:bg-[#33332F] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Use Preferences in Advisory Form</span>
              </button>
            </div>
          </div>

          {/* Right Live Matched Residences */}
          <div className="lg:col-span-7 space-y-4">
            {recommendations.map((home, idx) => (
              <motion.article
                key={home.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -3 }}
                transition={{
                  duration: 0.3,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[14px] border border-[#1A1A18]/10 bg-[#FAF9F7] p-5 hover:shadow-[0_12px_30px_rgba(26,26,24,0.06)]"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[12px] text-[#686864]">
                    <span>0{idx + 1}. Closest Match</span>
                    <span aria-hidden="true">·</span>
                    <span>{home.location}</span>
                  </div>
                  <h3 className="text-[19px] font-semibold text-[#1A1A18]">
                    {home.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.5] text-[#575753] max-w-lg">
                    {home.summary}
                  </p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                  <span className="text-[15px] font-semibold tabular-nums text-[#1A1A18]">
                    {formatUsd(home.price)}
                  </span>
                  <button
                    type="button"
                    aria-label={`Inspect ${home.title}`}
                    onClick={() => onOpenResidence(home)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#1A1A18]/18 bg-white px-3.5 py-2 text-[13px] font-medium text-[#1A1A18] hover:bg-[#1A1A18] hover:text-[#FAF9F7] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Inspect Home</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
