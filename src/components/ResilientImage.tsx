import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#07211A] via-[#0E3328] to-[#174637] p-6 text-center text-[#FAF7F0] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="mb-3 h-8 w-8 text-[#C8A96A]" strokeWidth={1.25} />
        <p className="font-display text-xl font-semibold tracking-wide text-[#FAF7F0]">
          {fallbackTitle}
        </p>
        {fallbackSubtitle && (
          <p className="mt-1 text-xs tracking-wider text-[#C8A96A] uppercase">
            {fallbackSubtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
