import { useState } from 'react';
import { getImage } from '../data/images';

export function ImageWithFallback({
  imageKey,
  src: srcProp,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
}) {
  const [failed, setFailed] = useState(false);
  const src = srcProp || getImage(imageKey);

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1816] via-[#0F5C4E]/90 to-[#1A1816] text-[#FAF8F5] p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full border border-[#C5A059]/60 flex items-center justify-center mb-3 text-[#C5A059]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="w-6 h-6"
            aria-hidden="true"
          >
            <path d="M4 4v16M20 4v16M4 6c3 0 5 2 8 2s5-2 8-2M4 12c3 0 5 2 8 2s5-2 8-2" />
          </svg>
        </div>
        <span className="text-sm font-semibold text-[#E8D5AE] max-w-xs leading-[2.1]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F3EFE8] ${aspectClass}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    </div>
  );
}
