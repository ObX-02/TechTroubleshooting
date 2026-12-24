import { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Search } from 'lucide-react';
import { GUIDE_CATEGORIES } from '../data/guides';
import { AdSlotSettings, Guide, GuideCategory, PageRoute } from '../types/content';
import { SafeImage } from './SafeImage';
import { AdSlot } from './AdSlot';

interface GuidesDirectoryProps {
  guides: Guide[];
  initialCategory?: GuideCategory | 'All';
  onNavigate: (route: PageRoute) => void;
  bookmarks: string[];
  onToggleBookmark: (guideId: string) => void;
  adSlots: AdSlotSettings;
}

export function GuidesDirectory({
  guides,
  initialCategory = 'All',
  onNavigate,
  bookmarks,
  onToggleBookmark,
  adSlots,
}: GuidesDirectoryProps) {
  const [category, setCategory] = useState<GuideCategory | 'All'>(initialCategory);
  const [search, setSearch] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return guides.filter((g) => {
      if (savedOnly && !bookmarks.includes(g.id)) return false;
      if (category !== 'All' && g.category !== category) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.excerpt.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.appliesTo.toLowerCase().includes(q)
      );
    });
  }, [guides, category, search, savedOnly, bookmarks]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0B5FD9]">
            Complete Library
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#082A6B]">
            All Troubleshooting Guides
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600 leading-relaxed">
            Every guide opens on its own full detail page with step-by-step instructions, copyable
            commands, and FAQ answers.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search all ${guides.length} guides...`}
            aria-label="Search guides"
            className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] pl-9 pr-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2 pb-6 border-b border-[#DCE5F2]">
        {GUIDE_CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setSavedOnly(false);
              setCategory(item);
            }}
            className={`rounded-md px-3.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              !savedOnly && category === item
                ? 'bg-[#082A6B] text-[#FACC15]'
                : 'bg-[#F4F7FC] text-[#082A6B] hover:bg-[#EAF2FF]'
            }`}
          >
            {item}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setSavedOnly((prev) => !prev)}
          className={`ml-auto inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            savedOnly
              ? 'border-[#082A6B] bg-[#082A6B] text-[#FACC15]'
              : 'border-[#DCE5F2] bg-white text-[#082A6B] hover:border-[#0B5FD9]'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${savedOnly ? 'fill-[#FACC15]' : ''}`} />
          Saved ({bookmarks.length})
        </button>
      </div>

      <AdSlot
        format="leaderboard"
        visible={adSlots.masterEnabled && adSlots.leaderboard}
        className="my-8"
      />

      {filtered.length === 0 ? (
        <div className="py-16 text-center rounded-xl border border-[#DCE5F2] bg-[#F4F7FC]">
          <p className="font-display text-xl font-bold text-[#082A6B]">No guides found.</p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setSearch('');
              setSavedOnly(false);
            }}
            className="mt-4 rounded-md bg-[#082A6B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0B5FD9] transition-colors cursor-pointer"
          >
            Show All Guides
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 pt-2">
          {filtered.map((guide) => {
            const saved = bookmarks.includes(guide.id);
            return (
              <article
                key={guide.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE5F2] bg-white hover:border-[#0B5FD9] hover:shadow-md transition-all"
              >
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'guide', slug: guide.slug })}
                  className="aspect-video w-full overflow-hidden bg-[#F4F7FC] cursor-pointer"
                >
                  <SafeImage
                    src={guide.imageUrl}
                    alt={guide.imageAlt}
                    fallbackTitle={guide.shortTitle}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      <span className="font-semibold text-[#0B5FD9]">{guide.category}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{guide.readTime}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(guide.id)}
                      aria-label={saved ? 'Remove bookmark' : 'Save guide'}
                      className="text-slate-400 hover:text-[#082A6B] cursor-pointer"
                    >
                      <Bookmark className={`h-4 w-4 ${saved ? 'fill-[#082A6B] text-[#082A6B]' : ''}`} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'guide', slug: guide.slug })}
                    className="mt-2.5 text-left cursor-pointer"
                  >
                    <h2 className="font-display text-lg font-bold leading-snug text-[#082A6B] group-hover:text-[#0B5FD9] transition-colors">
                      {guide.title}
                    </h2>
                  </button>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {guide.excerpt}
                  </p>
                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#EAF0F8] mt-5">
                    <span className="text-xs text-slate-500">{guide.difficulty}</span>
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'guide', slug: guide.slug })}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#082A6B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0B5FD9] transition-colors cursor-pointer"
                    >
                      Read More
                      <ArrowRight className="h-3.5 w-3.5 text-[#FACC15]" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
