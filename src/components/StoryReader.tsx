import { ArrowLeft, ArrowRight, Bookmark, Check, Copy } from 'lucide-react';
import { ArchivalImage } from './ArchivalImage';
import type { StoryEntry } from '../data/stories';
import { ASSETS } from '../data/valkyrieData';

export type ReadingScale = 'compact' | 'standard' | 'large';

const READING_SCALE_CLASS: Record<ReadingScale, string> = {
  compact: 'text-[15.5px] leading-[1.8]',
  standard: 'text-[17.5px] leading-[1.88]',
  large: 'text-[20px] leading-[1.92]',
};

const ARTWORK_CAPTION: Record<StoryEntry['artworkKey'], string> = {
  balcony: 'Yellow chalk marks beside milk tea on a quiet Dhaka balcony.',
  emptyHook: 'An empty brass key hook and an open velvet bangle box.',
  rainStreet: 'Early morning rain along the lane with the blue-hood rickshaw.',
  wedding: 'Standing quietly near the edge of the fairy-lit wedding courtyard.',
  bookstore: 'The glowing bookstore seen through wet night bus glass.',
  candle: 'One white candle on a steel saucer during load-shedding.',
  rooftop: 'Dawn over Dhaka’s water tanks after the rain finally lifted.',
};

interface StoryReaderProps {
  story: StoryEntry;
  totalCount: number;
  currentIndex: number;
  readingScale: ReadingScale;
  isSaved: boolean;
  isRead: boolean;
  copied: boolean;
  onChangeScale: (scale: ReadingScale) => void;
  onToggleSave: () => void;
  onToggleRead: () => void;
  onCopy: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function StoryReader({
  story,
  totalCount,
  currentIndex,
  readingScale,
  isSaved,
  isRead,
  copied,
  onChangeScale,
  onToggleSave,
  onToggleRead,
  onCopy,
  onPrev,
  onNext,
}: StoryReaderProps) {
  const artworkSrc = ASSETS[story.artworkKey];

  return (
    <article
      key={story.id}
      className="fade-panel flex h-full flex-col border-t border-[#EAE4D9]/12 pt-8 lg:border-t-0 lg:pt-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE4D9]/12 pb-5">
        <div className="flex flex-col gap-1">
          <p className="text-[11px] tracking-[0.05em] text-[#857C6F]">
            {story.act}
          </p>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs tracking-[0.03em] text-[#A69D8F]">
            <span className="font-mono text-[#C6B292] tabular-nums">
              Chapter {story.number} / {String(totalCount).padStart(2, '0')}
            </span>
            <span aria-hidden="true" className="text-[#857C6F]">·</span>
            <span>{story.focus}</span>
            <span aria-hidden="true" className="text-[#857C6F]">·</span>
            <span>{story.readTime} read</span>
          </div>
        </div>

        <div
          role="group"
          aria-label="Story text size"
          className="inline-flex items-center gap-1 border border-[#EAE4D9]/12 bg-[#161412] p-0.5"
        >
          {(['compact', 'standard', 'large'] as const).map((size) => {
            const active = readingScale === size;
            const label = size === 'compact' ? 'Small' : size === 'standard' ? 'Medium' : 'Large';
            return (
              <button
                key={size}
                type="button"
                onClick={() => onChangeScale(size)}
                aria-pressed={active}
                className={`min-h-[34px] px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#2A241E] text-[#F2ECE2]'
                    : 'text-[#A69D8F] hover:text-[#EAE4D9]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8">
        <h3 className="font-display text-[clamp(2.2rem,3.8vw,3.3rem)] font-medium leading-[1.06] text-[#F2ECE2]">
          {story.title}
        </h3>

        <p className="mt-4 max-w-[58ch] font-display text-xl italic leading-relaxed text-[#C6B292] md:text-[1.45rem]">
          “{story.epigraph}”
        </p>
      </div>

      <div className="mt-8">
        <ArchivalImage
          src={artworkSrc}
          alt={story.title}
          caption={ARTWORK_CAPTION[story.artworkKey]}
          aspectClass="aspect-[16/9]"
          imgClassName="object-cover object-center"
        />
      </div>

      <div
        className={`mt-9 max-w-[66ch] space-y-6 tracking-[0.01em] text-[#E4DDD0] transition-[font-size] duration-150 ${READING_SCALE_CLASS[readingScale]}`}
      >
        {story.paragraphs.map((paragraph, index) => (
          <p key={paragraph.slice(0, 28)} className={index === 0 ? 'drop-cap' : ''}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-[#EAE4D9]/12 pt-7">
        <button
          type="button"
          onClick={onToggleSave}
          aria-pressed={isSaved}
          className={`inline-flex min-h-[40px] items-center gap-2 border px-4 py-2 text-xs font-medium tracking-[0.03em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            isSaved
              ? 'border-[#C6B292] bg-[#26201A] text-[#F2ECE2]'
              : 'border-[#EAE4D9]/18 bg-[#151311] text-[#A69D8F] hover:border-[#C6B292]/60 hover:text-[#EAE4D9]'
          }`}
        >
          <Bookmark
            className="h-3.5 w-3.5 shrink-0"
            strokeWidth={1.75}
            fill={isSaved ? 'currentColor' : 'none'}
          />
          <span>{isSaved ? 'Saved' : 'Save Chapter'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleRead}
          aria-pressed={isRead}
          className={`inline-flex min-h-[40px] items-center gap-2 border px-4 py-2 text-xs font-medium tracking-[0.03em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            isRead
              ? 'border-[#9E2F25] bg-[#9E2F25]/20 text-[#F2ECE2]'
              : 'border-[#EAE4D9]/18 bg-[#151311] text-[#A69D8F] hover:border-[#C6B292]/60 hover:text-[#EAE4D9]'
          }`}
        >
          <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          <span>{isRead ? 'Read' : 'Mark Read'}</span>
        </button>

        <button
          type="button"
          onClick={onCopy}
          className="inline-flex min-h-[40px] items-center gap-2 border border-[#EAE4D9]/18 bg-[#151311] px-4 py-2 text-xs font-medium tracking-[0.03em] text-[#A69D8F] whitespace-nowrap shrink-0 transition-colors hover:border-[#C6B292]/60 hover:text-[#EAE4D9] cursor-pointer"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          ) : (
            <Copy className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          )}
          <span>{copied ? 'Copied' : 'Copy Chapter'}</span>
        </button>
      </div>

      <nav
        aria-label="Chapter pagination"
        className="mt-8 flex items-center justify-between gap-4 border-t border-[#EAE4D9]/12 pt-6"
      >
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm text-[#C6B292] whitespace-nowrap shrink-0 transition-colors hover:text-[#F2ECE2] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#C6B292] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          <span>Previous Chapter</span>
        </button>

        <span className="font-mono text-xs text-[#857C6F] tabular-nums">
          {currentIndex + 1} / {totalCount}
        </span>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm text-[#C6B292] whitespace-nowrap shrink-0 transition-colors hover:text-[#F2ECE2] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#C6B292] cursor-pointer"
        >
          <span>Next Chapter</span>
          <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
        </button>
      </nav>
    </article>
  );
}
