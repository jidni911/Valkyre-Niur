import { useState } from 'react';
import { Shield } from 'lucide-react';

interface ArchivalImageProps {
  src: string;
  alt: string;
  caption?: string;
  figureLabel?: string;
  aspectClass?: string;
  imgClassName?: string;
  containerClassName?: string;
}

export function ArchivalImage({
  src,
  alt,
  caption,
  figureLabel,
  aspectClass = 'aspect-[4/3]',
  imgClassName = 'object-cover object-center',
  containerClassName = '',
}: ArchivalImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`m-0 flex flex-col ${containerClassName}`}>
      <div
        className={`relative w-full overflow-hidden bg-[#161412] border border-[#EAE4D9]/10 ${aspectClass}`}
      >
        {!hasError ? (
          <>
            <img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className={`h-full w-full transition-transform duration-500 ease-out ${imgClassName}`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/70 via-transparent to-[#0E0D0C]/15"
            />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1B1815] via-[#141210] to-[#0E0D0C] px-6 text-center">
            <Shield className="h-8 w-8 text-[#857C6F]" strokeWidth={1.25} />
            <p className="font-display text-lg text-[#C6B292]">{alt}</p>
          </div>
        )}
      </div>
      {(figureLabel || caption) && (
        <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs leading-relaxed text-[#A69D8F]">
          {figureLabel && (
            <span className="font-mono text-[11px] tracking-[0.06em] text-[#C6B292] tabular-nums">
              {figureLabel}
            </span>
          )}
          {figureLabel && caption && <span aria-hidden="true" className="text-[#857C6F]">—</span>}
          {caption && <span className="italic">{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
