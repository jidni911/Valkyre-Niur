import { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, Bookmark, Check } from 'lucide-react';
import { ArchivalImage } from './components/ArchivalImage';
import { ReadingScale, StoryReader } from './components/StoryReader';
import { TopBar } from './components/TopBar';
import { ALL_STORIES, formatStoryForCopy } from './data/stories';
import {
  ASSETS,
  DOSSIER_ENTRIES,
  INTRODUCTION_PARAGRAPHS,
} from './data/valkyrieData';

type FilterTab = 'All' | 'Saved';

const STORAGE_SAVED_KEY = 'valkyre-noir-saved';
const STORAGE_READ_KEY = 'valkyre-noir-read';

function loadStringArray(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStoryId, setActiveStoryId] = useState(ALL_STORIES[0].id);
  const [filterTab, setFilterTab] = useState<FilterTab>('All');
  const [readingScale, setReadingScale] = useState<ReadingScale>('standard');
  const [savedIds, setSavedIds] = useState<string[]>(() => loadStringArray(STORAGE_SAVED_KEY));
  const [readIds, setReadIds] = useState<string[]>(() => loadStringArray(STORAGE_READ_KEY));
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeIndex = Math.max(
    0,
    ALL_STORIES.findIndex((story) => story.id === activeStoryId),
  );
  const activeStory = ALL_STORIES[activeIndex] ?? ALL_STORIES[0];

  const overviewChapters = useMemo(() => {
    if (filterTab === 'Saved') {
      return ALL_STORIES.filter((story) => savedIds.includes(story.id));
    }
    return ALL_STORIES;
  }, [filterTab, savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_READ_KEY, JSON.stringify(readIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [readIds]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(window.scrollY / docHeight);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }
      if (event.key === 'ArrowRight') {
        const nextIndex = (activeIndex + 1) % ALL_STORIES.length;
        setActiveStoryId(ALL_STORIES[nextIndex].id);
      } else if (event.key === 'ArrowLeft') {
        const prevIndex = (activeIndex - 1 + ALL_STORIES.length) % ALL_STORIES.length;
        setActiveStoryId(ALL_STORIES[prevIndex].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const scrollToReader = () => {
    const el = document.getElementById('stories');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const selectStory = (storyId: string, scroll = false) => {
    setActiveStoryId(storyId);
    if (scroll) {
      scrollToReader();
    }
  };

  const handleRandomStory = () => {
    const pool = ALL_STORIES.filter((s) => s.id !== activeStory.id);
    const pick = pool[Math.floor(Math.random() * pool.length)] ?? ALL_STORIES[0];
    setActiveStoryId(pick.id);
    scrollToReader();
  };

  const toggleSaved = (storyId: string) => {
    setSavedIds((prev) =>
      prev.includes(storyId) ? prev.filter((id) => id !== storyId) : [...prev, storyId],
    );
  };

  const toggleRead = (storyId: string) => {
    setReadIds((prev) =>
      prev.includes(storyId) ? prev.filter((id) => id !== storyId) : [...prev, storyId],
    );
  };

  const handleCopyStory = async () => {
    const content = formatStoryForCopy(activeStory);
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(activeStory.id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      const fallback = document.createElement('textarea');
      fallback.value = content;
      fallback.style.position = 'fixed';
      fallback.style.opacity = '0';
      document.body.appendChild(fallback);
      fallback.select();
      try {
        document.execCommand('copy');
        setCopiedId(activeStory.id);
        window.setTimeout(() => setCopiedId(null), 2200);
      } finally {
        document.body.removeChild(fallback);
      }
    }
  };

  const readRatio = readIds.length / ALL_STORIES.length;

  return (
    <div id="top" className="min-h-screen bg-[#0E0D0C] text-[#EAE4D9]">
      <TopBar
        scrollProgress={scrollProgress}
        savedCount={savedIds.length}
        onRandomStory={handleRandomStory}
        onOpenSaved={() => {
          setFilterTab('Saved');
          const el = document.getElementById('index');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      <main>
        {/* Hero Spread */}
        <section className="border-b border-[#EAE4D9]/12">
          <div className="mx-auto max-w-[1200px] px-6 py-12 md:px-10 md:py-16">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <p className="font-mono text-xs tracking-[0.06em] text-[#C6B292]">
                    Seven Chapters · Dhaka
                  </p>

                  <h1 className="mt-4 font-display text-[clamp(3.25rem,6.4vw,5.6rem)] font-medium leading-[0.94] tracking-[-0.015em] text-[#F2ECE2]">
                    Valkyre Noir
                  </h1>

                  <p className="mt-4 font-display text-[clamp(1.3rem,2.2vw,1.85rem)] italic leading-snug text-[#C6B292]">
                    A yellow chalk line on a Dhaka balcony, the people who vanished when the phone stopped ringing, and the long quiet road back to morning.
                  </p>

                  <div className="mt-7 h-px w-24 bg-[#B9382C]" aria-hidden="true" />

                  <p className="mt-7 max-w-[56ch] text-[16.5px] leading-[1.8] tracking-[0.01em] text-[#D7CFC2]">
                    Told across three acts and seven chapters—following Nuir through anger,
                    exhaustion, bad bets, stubborn nights under a desk lamp, and a quiet return to
                    the corner tea stall where it began.
                  </p>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <a
                    href="#stories"
                    className="inline-flex min-h-[44px] items-center gap-2.5 bg-[#9E2F25] px-6 py-2.5 text-sm font-medium tracking-[0.02em] text-[#F7F3EC] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#B9382C] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#C6B292]"
                  >
                    <span>Read Chapter 01</span>
                    <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
                  </a>

                  <a
                    href="#index"
                    className="inline-flex min-h-[44px] items-center border-b border-[#EAE4D9]/25 py-2 text-sm tracking-[0.02em] text-[#C6B292] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#C6B292] hover:text-[#EAE4D9]"
                  >
                    See All 7 Chapters
                  </a>
                </div>
              </div>

              <div className="flex flex-col lg:col-span-5">
                <ArchivalImage
                  src={ASSETS.portrait}
                  alt="Painted portrait of Nuir standing on a damp Dhaka balcony at dusk"
                  figureLabel="Fig. 1"
                  caption="Nuir, dusk balcony after monsoon rain."
                  aspectClass="aspect-[3/4] lg:flex-1 lg:aspect-auto lg:min-h-[430px]"
                  imgClassName="object-cover object-top scale-[1.02]"
                  containerClassName="h-full"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-[#EAE4D9]/12 bg-[#141210]">
            <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-10">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#A69D8F]">
                <span className="font-mono text-[#EAE4D9] tabular-nums">
                  {ALL_STORIES.length} Chapters
                </span>
                <span aria-hidden="true" className="text-[#857C6F]">·</span>
                <span className="font-mono tabular-nums">{readIds.length} Read</span>
                <span aria-hidden="true" className="text-[#857C6F]">·</span>
                <span className="font-mono tabular-nums">{savedIds.length} Saved</span>
              </div>

              <div className="flex items-center gap-3 sm:w-64">
                <div className="h-[3px] flex-1 bg-[#EAE4D9]/10">
                  <div
                    className="h-full origin-left bg-[#C6B292] transition-transform duration-300 ease-out"
                    style={{ transform: `scaleX(${Math.max(0, Math.min(1, readRatio))})` }}
                  />
                </div>
                <span className="font-mono text-[11px] text-[#A69D8F] tabular-nums whitespace-nowrap shrink-0">
                  {Math.round(readRatio * 100)}%
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Reader */}
        <section id="stories" className="scroll-mt-20 border-b border-[#EAE4D9]/12">
          <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-20">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
              <aside className="lg:col-span-4">
                <div className="flex items-baseline justify-between border-b border-[#EAE4D9]/12 pb-3">
                  <h2 className="font-display text-2xl font-medium text-[#F2ECE2]">
                    Chapters
                  </h2>
                  <span className="text-xs text-[#857C6F]">Arrow keys navigate</span>
                </div>

                <div className="mt-3 space-y-6">
                  {Array.from(new Set(ALL_STORIES.map((s) => s.act))).map((act) => {
                    const chapters = ALL_STORIES.filter((s) => s.act === act);
                    return (
                      <div key={act}>
                        <p className="px-2.5 pb-2 text-[11px] font-medium tracking-[0.04em] text-[#C6B292]">
                          {act}
                        </p>
                        <ol className="divide-y divide-[#EAE4D9]/8 border-t border-[#EAE4D9]/10">
                          {chapters.map((story) => {
                            const isActive = story.id === activeStory.id;
                            const isSaved = savedIds.includes(story.id);
                            const isRead = readIds.includes(story.id);

                            return (
                              <li key={story.id}>
                                <button
                                  type="button"
                                  onClick={() => selectStory(story.id, false)}
                                  className={`flex w-full items-start justify-between gap-3 px-2.5 py-3.5 text-left transition-colors duration-150 cursor-pointer ${
                                    isActive
                                      ? 'bg-[#1A1714] text-[#F2ECE2]'
                                      : 'text-[#A69D8F] hover:bg-[#141210] hover:text-[#EAE4D9]'
                                  }`}
                                >
                                  <div className="flex min-w-0 items-baseline gap-3">
                                    <span
                                      className={`font-mono text-[11px] tabular-nums shrink-0 ${
                                        isActive ? 'text-[#B9382C]' : 'text-[#857C6F]'
                                      }`}
                                    >
                                      {story.number}
                                    </span>
                                    <div className="min-w-0">
                                      <p
                                        className={`font-display text-[1.2rem] leading-snug ${
                                          isActive ? 'text-[#F2ECE2]' : 'text-[#D7CFC2]'
                                        }`}
                                      >
                                        {story.title}
                                      </p>
                                      <p className="mt-0.5 text-[11px] text-[#857C6F]">
                                        {story.focus}
                                      </p>
                                    </div>
                                  </div>

                                  <div className="mt-1.5 flex items-center gap-1.5 shrink-0">
                                    {isRead && (
                                      <Check
                                        className="h-3.5 w-3.5 text-[#C6B292]"
                                        strokeWidth={1.75}
                                        aria-label="Read"
                                      />
                                    )}
                                    {isSaved && (
                                      <Bookmark
                                        className="h-3.5 w-3.5 text-[#B9382C]"
                                        strokeWidth={1.75}
                                        fill="currentColor"
                                        aria-label="Saved"
                                      />
                                    )}
                                  </div>
                                </button>
                              </li>
                            );
                          })}
                        </ol>
                      </div>
                    );
                  })}
                </div>
              </aside>

              <div className="lg:col-span-8">
                <StoryReader
                  story={activeStory}
                  totalCount={ALL_STORIES.length}
                  currentIndex={activeIndex}
                  readingScale={readingScale}
                  isSaved={savedIds.includes(activeStory.id)}
                  isRead={readIds.includes(activeStory.id)}
                  copied={copiedId === activeStory.id}
                  onChangeScale={setReadingScale}
                  onToggleSave={() => toggleSaved(activeStory.id)}
                  onToggleRead={() => toggleRead(activeStory.id)}
                  onCopy={handleCopyStory}
                  onPrev={() => {
                    const prev = (activeIndex - 1 + ALL_STORIES.length) % ALL_STORIES.length;
                    setActiveStoryId(ALL_STORIES[prev].id);
                  }}
                  onNext={() => {
                    const next = (activeIndex + 1) % ALL_STORIES.length;
                    setActiveStoryId(ALL_STORIES[next].id);
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Chapter Index */}
        <section id="index" className="scroll-mt-20 border-b border-[#EAE4D9]/12 bg-[#12100E]">
          <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#EAE4D9]/12 pb-5">
              <div>
                <h2 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] font-medium text-[#F2ECE2]">
                  All Seven Chapters
                </h2>
                <p className="mt-1 text-xs tracking-[0.03em] text-[#857C6F]">
                  Select any chapter to continue reading
                </p>
              </div>

              <div role="tablist" aria-label="Chapter filter" className="flex items-center gap-1.5">
                {(['All', 'Saved'] as const).map((tab) => {
                  const active = filterTab === tab;
                  const label = tab === 'Saved' ? `Saved (${savedIds.length})` : 'All Chapters (7)';
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilterTab(tab)}
                      className={`min-h-[38px] border-b-2 px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'border-[#B9382C] bg-[#1E1A16] text-[#F2ECE2]'
                          : 'border-transparent text-[#A69D8F] hover:bg-[#181512] hover:text-[#EAE4D9]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {overviewChapters.length === 0 ? (
              <div className="mt-10 border-b border-[#EAE4D9]/10 py-14 text-center">
                <p className="font-display text-2xl text-[#C6B292]">No saved chapters yet.</p>
                <p className="mt-2 text-sm text-[#857C6F]">
                  Use Save Chapter inside the reader to keep favorites close.
                </p>
                <button
                  type="button"
                  onClick={() => setFilterTab('All')}
                  className="mt-5 border border-[#C6B292]/40 px-4 py-2 text-xs text-[#EAE4D9] transition-colors hover:border-[#C6B292] cursor-pointer"
                >
                  Show All 7 Chapters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {overviewChapters.map((story) => {
                  const isActive = story.id === activeStory.id;
                  const isSaved = savedIds.includes(story.id);
                  const isRead = readIds.includes(story.id);

                  return (
                    <button
                      key={story.id}
                      type="button"
                      onClick={() => selectStory(story.id, true)}
                      className={`group flex flex-col border-b border-[#EAE4D9]/12 pb-6 text-left transition-colors duration-150 cursor-pointer ${
                        isActive ? 'text-[#F2ECE2]' : 'text-[#D7CFC2] hover:text-[#F2ECE2]'
                      }`}
                    >
                      <div className="w-full overflow-hidden border border-[#EAE4D9]/10 bg-[#161412] aspect-[16/9]">
                        <img
                          src={ASSETS[story.artworkKey]}
                          alt={story.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-4 text-[11px] tracking-[0.04em] text-[#857C6F]">
                        <span>
                          <span className="font-mono text-[#C6B292] tabular-nums">
                            {story.number}
                          </span>
                          <span aria-hidden="true" className="mx-2">·</span>
                          <span>{story.readTime}</span>
                        </span>
                        <span className="whitespace-nowrap shrink-0 text-[#C6B292]">
                          {isSaved ? 'Saved' : isRead ? 'Read' : ''}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-[1.55rem] font-medium leading-snug text-[#EAE4D9] transition-colors group-hover:text-[#C6B292]">
                        {story.title}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-[#A69D8F]">
                        {story.whisper}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* About */}
        <section id="character" className="scroll-mt-20 bg-[#0E0D0C]">
          <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-20">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#EAE4D9]/12 pb-5">
              <h2 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] font-medium text-[#F2ECE2]">
                About the Story
              </h2>
              <p className="text-xs tracking-[0.03em] text-[#857C6F]">
                Valkyre Noir · Dhaka
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="max-w-[66ch] space-y-6 text-[16px] leading-[1.82] text-[#D7CFC2] lg:col-span-7">
                {INTRODUCTION_PARAGRAPHS.map((paragraph, idx) => (
                  <p key={paragraph.slice(0, 24)} className={idx === 0 ? 'drop-cap' : ''}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="flex flex-col gap-8 lg:col-span-5">
                <dl className="divide-y divide-[#EAE4D9]/10 border-t border-b border-[#EAE4D9]/12">
                  {DOSSIER_ENTRIES.map((entry) => (
                    <div key={entry.label} className="flex items-baseline justify-between gap-6 py-4">
                      <dt className="text-xs text-[#857C6F] shrink-0">{entry.label}</dt>
                      <dd className="text-right text-sm text-[#EAE4D9]">{entry.value}</dd>
                    </div>
                  ))}
                </dl>

                <ArchivalImage
                  src={ASSETS.rooftop}
                  alt="Nuir standing peacefully on a concrete Dhaka rooftop at dawn after monsoon rain"
                  figureLabel="Fig. 2"
                  caption="Morning over Dhaka after the rain."
                  aspectClass="aspect-[16/9]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#EAE4D9]/12 bg-[#0E0D0C]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[#857C6F] sm:flex-row sm:items-center md:px-10">
          <p className="font-display text-base tracking-[0.02em] text-[#C6B292]">
            Valkyre Noir
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#top" className="transition-colors hover:text-[#EAE4D9]">
              Top
            </a>
            <a href="#stories" className="transition-colors hover:text-[#EAE4D9]">
              Reader
            </a>
            <a href="#index" className="transition-colors hover:text-[#EAE4D9]">
              Chapters
            </a>
            <a href="#character" className="transition-colors hover:text-[#EAE4D9]">
              About
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
