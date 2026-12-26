import { Shuffle } from 'lucide-react';

interface TopBarProps {
  scrollProgress: number;
  savedCount: number;
  onRandomStory: () => void;
  onOpenSaved: () => void;
}

export function TopBar({ scrollProgress, savedCount, onRandomStory, onOpenSaved }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#EAE4D9]/12 bg-[#0E0D0C]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 md:px-10">
        <a
          href="#top"
          className="font-display text-2xl font-medium tracking-[0.02em] text-[#EAE4D9] whitespace-nowrap shrink-0 transition-colors hover:text-[#C6B292] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#C6B292]"
        >
          Valkyre Niur
        </a>

        <nav aria-label="Primary sections" className="hidden items-center gap-7 md:flex">
          <a
            href="#stories"
            className="border-b border-transparent py-1 text-sm tracking-[0.02em] text-[#A69D8F] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#C6B292]/60 hover:text-[#EAE4D9] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#C6B292]"
          >
            Read
          </a>
          <a
            href="#index"
            className="border-b border-transparent py-1 text-sm tracking-[0.02em] text-[#A69D8F] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#C6B292]/60 hover:text-[#EAE4D9] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#C6B292]"
          >
            Chapters
          </a>
          <button
            type="button"
            onClick={onOpenSaved}
            className="border-b border-transparent py-1 text-sm tracking-[0.02em] text-[#A69D8F] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#C6B292]/60 hover:text-[#EAE4D9] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#C6B292] cursor-pointer"
          >
            {savedCount > 0 ? `Saved (${savedCount})` : 'Saved'}
          </button>
          <a
            href="#character"
            className="border-b border-transparent py-1 text-sm tracking-[0.02em] text-[#A69D8F] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#C6B292]/60 hover:text-[#EAE4D9] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#C6B292]"
          >
            About
          </a>
        </nav>

        <button
          type="button"
          onClick={onRandomStory}
          className="inline-flex min-h-[40px] items-center gap-2 border border-[#C6B292]/45 bg-[#1C1916] px-4 py-2 text-xs font-medium tracking-[0.04em] text-[#EAE4D9] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#C6B292] hover:bg-[#9E2F25] hover:text-[#F7F3EC] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#C6B292] cursor-pointer"
        >
          <Shuffle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          <span>Random Chapter</span>
        </button>
      </div>

      <div aria-hidden="true" className="h-[2px] w-full bg-[#EAE4D9]/6">
        <div
          className="h-full origin-left bg-[#B9382C] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
        />
      </div>
    </header>
  );
}
