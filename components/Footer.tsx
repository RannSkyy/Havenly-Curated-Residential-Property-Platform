'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useSmoothScroll } from './SmoothScrollProvider';

export default function Footer() {
  const { scrollTo } = useSmoothScroll();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    scrollTo(target, -72);
  };

  return (
    <footer className="border-t border-[#1A1A18]/10 bg-[#F4F4F2] py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollTo(0);
              }}
              className="font-serif text-[28px] font-medium tracking-[-0.02em] text-[#1A1A18]"
            >
              Havenly
            </a>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-[#575753]">
              Handpicked homes with architectural character, comfort, and a
              lasting sense of place.
            </p>
          </div>

          <div className="flex flex-wrap gap-10 text-[13.5px]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A7A75]">
                Explore
              </p>
              <ul className="mt-3 space-y-2 text-[#454541]">
                <li>
                  <a
                    href="#why-havenly"
                    onClick={(e) => handleLink(e, '#why-havenly')}
                    className="hover:text-[#1A1A18] hover:underline underline-offset-4"
                  >
                    Philosophy
                  </a>
                </li>
                <li>
                  <a
                    href="#residences"
                    onClick={(e) => handleLink(e, '#residences')}
                    className="hover:text-[#1A1A18] hover:underline underline-offset-4"
                  >
                    Residences
                  </a>
                </li>
                <li>
                  <a
                    href="#neighborhoods"
                    onClick={(e) => handleLink(e, '#neighborhoods')}
                    className="hover:text-[#1A1A18] hover:underline underline-offset-4"
                  >
                    Neighborhoods
                  </a>
                </li>
                <li>
                  <a
                    href="#lifestyle-matcher"
                    onClick={(e) => handleLink(e, '#lifestyle-matcher')}
                    className="hover:text-[#1A1A18] hover:underline underline-offset-4"
                  >
                    Lifestyle Matcher
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A7A75]">
                Advisory
              </p>
              <ul className="mt-3 space-y-2 text-[#454541]">
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => handleLink(e, '#contact')}
                    className="hover:text-[#1A1A18] hover:underline underline-offset-4"
                  >
                    Schedule a Tour
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:advisory@havenlyhomes.com"
                    className="hover:text-[#1A1A18] hover:underline underline-offset-4"
                  >
                    advisory@havenlyhomes.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#1A1A18]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12.5px] text-[#686864]">
          <p>© 2026 Havenly Residential Advisory. All rights reserved.</p>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="inline-flex items-center gap-1.5 font-medium text-[#1A1A18] hover:underline underline-offset-4 cursor-pointer"
          >
            <span>Return to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
