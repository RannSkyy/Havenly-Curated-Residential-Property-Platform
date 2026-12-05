'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useSmoothScroll } from './SmoothScrollProvider';

const NAV_ITEMS = [
  { label: 'Philosophy', href: '#why-havenly', id: 'why-havenly' },
  { label: 'Residences', href: '#residences', id: 'residences' },
  { label: 'Neighborhoods', href: '#neighborhoods', id: 'neighborhoods' },
  { label: 'Lifestyle', href: '#lifestyle-matcher', id: 'lifestyle-matcher' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({
  onScheduleTour,
}: {
  onScheduleTour: () => void;
}) {
  const { scrollTo } = useSmoothScroll();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('why-havenly');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollTo(href, -72);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F4F4F2]/92 backdrop-blur-md border-b border-[#1A1A18]/10'
          : 'bg-[#F4F4F2]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            scrollTo(0);
          }}
          className="font-serif text-[26px] font-medium tracking-[-0.02em] text-[#1A1A18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A1A18]"
        >
          Havenly
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#5C5C58]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1A1A18] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A1A18] ${
                  isActive ? 'text-[#1A1A18]' : ''
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#1A1A18]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA + Mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onScheduleTour();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#1A1A18] px-4 py-2 text-[13px] font-medium text-[#FAF9F7] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#33332F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18] cursor-pointer"
          >
            Schedule Tour
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-md text-[#1A1A18] hover:bg-[#1A1A18]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-b border-[#1A1A18]/10 bg-[#FAF9F7] px-4 pb-5 pt-2 shadow-lg"
          >
            <div className="flex flex-col divide-y divide-[#1A1A18]/8">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="flex min-h-[44px] items-center justify-between py-2.5 text-[15px] font-medium text-[#1A1A18]"
                >
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onScheduleTour();
              }}
              className="mt-3 w-full min-h-[44px] rounded-md bg-[#1A1A18] px-4 py-2.5 text-[14px] font-medium text-[#FAF9F7] hover:bg-[#33332F] cursor-pointer"
            >
              Schedule Tour
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
