'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitHeadingProps {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
}

export default function SplitHeading({
  lines,
  as = 'h2',
  className = '',
  immediate = false,
}: SplitHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const words = el.querySelectorAll('.gsap-word');
    if (words.length === 0) return;

    if (prefersReducedMotion) {
      gsap.set(words, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          words,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      } else {
        gsap.fromTo(
          words,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [immediate]);

  const Tag = as;

  return (
    <Tag ref={containerRef} className={className} style={{ textWrap: 'balance' }}>
      {lines.map((line, lineIdx) => {
        const tokens = line.trim().split(/\s+/);
        return (
          <span key={`${line}-${lineIdx}`} className="block">
            {tokens.map((word, wordIdx) => (
              <React.Fragment key={`${word}-${wordIdx}`}>
                <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
                  <span className="gsap-word inline-block will-change-transform">
                    {word}
                  </span>
                </span>
                {wordIdx < tokens.length - 1 ? ' ' : ''}
              </React.Fragment>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}
