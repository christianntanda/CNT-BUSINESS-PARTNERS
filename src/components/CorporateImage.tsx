import { useState } from 'react';
import { Layers } from 'lucide-react';

interface CorporateImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function CorporateImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  priority = false,
  fallbackTitle = 'CNT Business Partners',
}: CorporateImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#070D1B] via-[#0F1B33] to-[#13294B] text-slate-300 p-6 ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-500/10 text-sky-400">
          <Layers className="h-6 w-6" aria-hidden="true" />
        </div>
        <span className="text-sm font-medium tracking-tight text-slate-200 text-center">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
