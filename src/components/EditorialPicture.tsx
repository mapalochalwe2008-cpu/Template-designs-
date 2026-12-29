import { useEffect, useRef, useState } from 'react';
import type { EditorialAsset } from '../data/templates';

interface EditorialPictureProps {
  asset: EditorialAsset;
  className?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

/**
 * Renders optimized WebP imagery with progressive JPEG fallback, explicit intrinsic
 * dimensions, gentle decode fade-in, and graceful flat ground fallback if loading fails.
 */
export function EditorialPicture({
  asset,
  className = '',
  priority = false,
  fallbackLabel,
}: EditorialPictureProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(priority);

  useEffect(() => {
    if (priority) {
      setLoaded(true);
      return;
    }
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [asset.jpg, asset.webp, priority]);

  if (failed) {
    return (
      <div
        className={`w-full h-full bg-linen flex items-center justify-center p-8 text-center ${className}`}
        role="img"
        aria-label={asset.alt}
      >
        {fallbackLabel && (
          <span className="font-serif text-xl text-ink-soft">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <picture className="block w-full h-full bg-linen">
      <source srcSet={asset.webp} type="image/webp" />
      <img
        ref={imgRef}
        src={asset.jpg}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </picture>
  );
}
