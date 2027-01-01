import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F4F4F5] text-[#52525B] border border-[#E4E4E7] p-6 text-center ${className}`}
      >
        <Layers className="w-6 h-6 text-[#71717A] mb-3" aria-hidden="true" />
        <p className="text-sm font-medium text-[#111113]">{fallbackTitle}</p>
        <p className="text-xs text-[#71717A] mt-1">Hình ảnh minh họa sản phẩm</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={`block bg-[#F4F4F5] ${className}`}
    />
  );
}
