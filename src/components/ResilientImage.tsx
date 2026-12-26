import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  label?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  loading = 'lazy',
  label,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex items-center justify-center bg-gradient-to-br from-[#0f131a] via-[#0a0d12] to-[#0b1730] text-[#9aa3b2] ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <div className="px-6 text-center">
          <p className="font-display text-2xl tracking-wider text-white/80">
            {label ?? 'VELOCITY X'}
          </p>
          <p className="mt-1 text-xs text-[#9aa3b2]">Visual asset unavailable</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0c0f15] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`${className} transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
