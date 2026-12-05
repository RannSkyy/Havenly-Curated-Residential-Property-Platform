'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useSmoothScroll } from './SmoothScrollProvider';

export default function BackToTop() {
  const { scrollTo } = useSmoothScroll();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 360);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => scrollTo(0)}
          initial={{ opacity: 0, y: 14, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.92 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 z-40 inline-flex h-11 items-center gap-2 rounded-md border border-[#1A1A18]/15 bg-[#FAF9F7]/95 px-3.5 text-[13px] font-medium text-[#1A1A18] shadow-[0_8px_24px_rgba(26,26,24,0.12)] backdrop-blur-sm hover:bg-[#1A1A18] hover:text-[#FAF9F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18] cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline whitespace-nowrap">Back to top</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
