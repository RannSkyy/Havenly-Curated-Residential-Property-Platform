'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Home } from 'lucide-react';

interface StampFrameProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export default function StampFrame({
  src,
  alt,
  className = '',
  sizes = '(max-width: 768px) 60vw, 240px',
  priority = false,
}: StampFrameProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`havenly-stamp-shadow ${className}`}>
      <div className="havenly-stamp-frame">
        <span aria-hidden="true" className="havenly-stamp-core" />
        <span aria-hidden="true" className="havenly-stamp-edge-top" />
        <span aria-hidden="true" className="havenly-stamp-edge-bottom" />
        <span aria-hidden="true" className="havenly-stamp-edge-left" />
        <span aria-hidden="true" className="havenly-stamp-edge-right" />
        <div className="relative z-10 aspect-[196/258] w-full overflow-hidden bg-[#EAE6DF]">
          {!imgError ? (
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              priority={priority}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F3E5D8] to-[#DCE4D5] p-4 text-center text-[#4F4F4A]">
              <Home className="h-6 w-6" aria-hidden="true" />
              <span className="text-xs font-medium">{alt}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
