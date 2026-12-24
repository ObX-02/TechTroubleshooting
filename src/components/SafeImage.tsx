import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex w-full h-full flex-col items-center justify-center bg-gradient-to-br from-[#F4F7FC] via-white to-[#EAF2FF] p-6 text-center text-[#082A6B]"
      >
        <Wrench className="mb-2 h-6 w-6 text-[#0B5FD9]" strokeWidth={1.75} />
        {fallbackTitle && (
          <p className="font-display text-sm font-semibold text-[#082A6B] max-w-[240px]">
            {fallbackTitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
