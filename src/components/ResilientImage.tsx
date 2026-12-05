import React, { useEffect, useState } from 'react';
import { Megaphone } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-dark-surface-container-high via-dark-surface-container to-p360-black text-dark-on-surface-variant p-3 text-center ${className}`}
      >
        <Megaphone className="w-6 h-6 text-p360-red mb-1.5 shrink-0" aria-hidden="true" />
        <span className="text-xs font-medium text-dark-on-surface line-clamp-2">
          {fallbackLabel || alt}
        </span>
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
};
