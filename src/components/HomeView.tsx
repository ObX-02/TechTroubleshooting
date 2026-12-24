import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Laptop,
  Search,
  Smartphone,
  Wifi,
  Wrench,
} from 'lucide-react';
import { GUIDE_CATEGORIES } from '../data/guides';
import { AdSlotSettings, Guide, GuideCategory, PageRoute } from '../types/content';
import { SafeImage } from './SafeImage';
import { AdSlot } from './AdSlot';

interface HomeViewProps {
  guides: Guide[];
  initialVisibleCount: number;
  onNavigate: (route: PageRoute) => void;
  bookmarks: string[];
  onToggleBookmark: (guideId: string) => void;
  adSlots: AdSlotSettings;
  subscribedEmail: string | null;
  onSubscribe: (email: string) => void;
}

const CATEGORY_CARDS: Array<{
  category: GuideCategory;
  desc: string;
  icon: typeof Laptop;
}> = [
  { category: 'Windows & PC', desc: 'Errors, updates & BSOD', icon: Laptop },
  { category: 'Wi-Fi & Network', desc: 'Drops, speed & routers', icon: Wifi },
  { category: 'Mobile Devices', desc: 'iPhone, iOS & Android', icon: Smartphone },
  { category: 'Hardware & Browsers', desc: 'Printers, battery & Chrome', icon: Wrench },
];

export function HomeView({
  guides,
  initialVisibleCount,
  onNavigate,
  bookmarks,
  onToggleBookmark,
  adSlots,
  subscribedEmail,
  onSubscribe,
}: HomeViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<GuideCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [inlineEmail, setInlineEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const leadGuide = guides[0];

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return guides.filter((guide) => {
      if (selectedCategory !== 'All' && guide.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        guide.title.toLowerCase().includes(q) ||
        guide.excerpt.toLowerCase().includes(q) ||
        guide.category.toLowerCase().includes(q) ||
        guide.appliesTo.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const isFiltered = selectedCategory !== 'All' || searchQuery.trim().length > 0;
  const visibleGuides =
    showAll || isFiltered ? filteredGuides : filteredGuides.slice(0, initialVisibleCount);
  const remainingCount = Math.max(0, filteredGuides.length - visibleGuides.length);

  if (!leadGuide) {
    return (
      <div className="mx-auto max-w-[900px] px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-extrabold text-[#082A6B]">
          No guides published yet
        </h1>
        <p className="mt-3 text-slate-600">
          Open the Admin Dashboard to publish your first troubleshooting guide.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'admin', tab: 'guides' })}
          className="mt-6 rounded-md bg-[#082A6B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0B5FD9] cursor-pointer"
        >
          Open Admin Dashboard
        </button>
      </div>
    );
  }

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inlineEmail.trim())) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    onSubscribe(inlineEmail.trim());
    setInlineEmail('');
  };

  return (
    <div>
      {/* Hero Banner matching attached Navy + Royal Blue + Yellow + Green identity */}
      <section className="bg-gradient-to-br from-[#082A6B] via-[#0B3C95] to-[#0B5FD9] text-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FACC15]">
                Step-by-Step Technology Troubleshooting
              </p>
              <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-white">
                Fix Windows, Wi-Fi, Phone &amp; Printer Problems Fast
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-blue-100 max-w-xl">
                Clear, tested repair checklists written in plain English. Click any guide below to
                open its complete step-by-step solution page.
              </p>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm font-medium text-white">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#4ADE80] shrink-0" />
                  <span>12 Full Fix Guides</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#4ADE80] shrink-0" />
                  <span>Copyable Commands</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#4ADE80] shrink-0" />
                  <span>Safe Beginner Steps</span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'guide', slug: leadGuide.slug })}
                  className="inline-flex items-center gap-2 rounded-md bg-[#FACC15] px-5 py-3 text-sm font-bold text-[#082A6B] hover:bg-[#fde047] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Read Windows Guide
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'finder' })}
                  className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open Fix Finder
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'guide', slug: leadGuide.slug })}
                className="group block w-full overflow-hidden rounded-xl border-2 border-[#FACC15]/80 bg-[#051D4D] shadow-2xl cursor-pointer"
                aria-label={`Open ${leadGuide.title}`}
              >
                <div className="aspect-video w-full overflow-hidden">
                  <SafeImage
                    src={leadGuide.imageUrl}
                    alt={leadGuide.imageAlt}
                    loading="eager"
                    fallbackTitle={leadGuide.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* 4-Column Category Navigation Strip */}
        <section
          aria-label="Browse by category"
          className="py-8 border-b border-[#DCE5F2] grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {CATEGORY_CARDS.map(({ category, desc, icon: Icon }) => {
            const count = guides.filter((g) => g.category === category).length;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onNavigate({ page: 'guides', category })}
                className="group flex items-start gap-3.5 rounded-lg border border-[#DCE5F2] bg-[#F4F7FC] p-4 text-left hover:border-[#0B5FD9] hover:bg-white transition-colors cursor-pointer"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#082A6B] text-[#FACC15] group-hover:bg-[#0B5FD9] group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-[#082A6B] truncate">
                    {category}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">{desc}</p>
                  <p className="text-xs font-semibold text-[#0B5FD9] mt-1 tabular-nums">
                    {count} {count === 1 ? 'guide' : 'guides'}
                  </p>
                </div>
              </button>
            );
          })}
        </section>

        {/* AdSense Top Leaderboard Unit */}
        <AdSlot
          format="leaderboard"
          visible={adSlots.masterEnabled && adSlots.leaderboard}
          className="my-8"
        />

        {/* Main Guides Showcase: 6 Shown Initially + "Show More Guides" + Full-Page Read More */}
        <section aria-labelledby="guides-heading" className="py-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0B5FD9]">
                Step-by-Step Solutions
              </p>
              <h2
                id="guides-heading"
                className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#082A6B]"
              >
                Troubleshooting Guides
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                Showing {visibleGuides.length} of {filteredGuides.length} complete fix guides.
                Click <strong>Read More</strong> on any card to open the full guide page.
              </p>
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Windows, Wi-Fi, printer..."
                aria-label="Search troubleshooting guides"
                className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] pl-9 pr-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Interactive category tabs */}
          <div className="mt-6 flex flex-wrap items-center gap-2 pb-6 border-b border-[#DCE5F2]">
            {GUIDE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-md px-3.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-[#082A6B] text-[#FACC15]'
                    : 'bg-[#F4F7FC] text-[#082A6B] hover:bg-[#EAF2FF]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {visibleGuides.length === 0 ? (
            <div className="py-16 text-center rounded-lg border border-[#DCE5F2] bg-[#F4F7FC] mt-8">
              <p className="font-display text-lg font-bold text-[#082A6B]">
                No troubleshooting guides matched your search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-3 rounded-md bg-[#082A6B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B5FD9] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {visibleGuides.map((guide) => {
                const isSaved = bookmarks.includes(guide.id);
                return (
                  <article
                    key={guide.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE5F2] bg-white hover:border-[#0B5FD9] hover:shadow-md transition-all duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'guide', slug: guide.slug })}
                      className="aspect-video w-full overflow-hidden bg-[#F4F7FC] cursor-pointer"
                      aria-label={`Read full guide: ${guide.title}`}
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
                        <span className="truncate">
                          <span className="font-semibold text-[#0B5FD9]">{guide.category}</span>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span>{guide.readTime}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleBookmark(guide.id)}
                          aria-label={isSaved ? 'Remove bookmark' : 'Save guide for later'}
                          className="text-slate-400 hover:text-[#082A6B] transition-colors shrink-0 cursor-pointer"
                        >
                          <Bookmark
                            className={`h-4 w-4 ${isSaved ? 'fill-[#082A6B] text-[#082A6B]' : ''}`}
                          />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'guide', slug: guide.slug })}
                        className="mt-2.5 text-left cursor-pointer"
                      >
                        <h3 className="font-display text-lg font-bold leading-snug text-[#082A6B] group-hover:text-[#0B5FD9] transition-colors">
                          {guide.title}
                        </h3>
                      </button>

                      <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-2">
                        {guide.excerpt}
                      </p>

                      <div className="mt-auto pt-5 flex items-center justify-between border-t border-[#EAF0F8] mt-5">
                        <span className="text-xs font-medium text-slate-500">
                          {guide.difficulty} · {guide.steps.length} steps
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigate({ page: 'guide', slug: guide.slug })}
                          className="inline-flex items-center gap-1.5 rounded-md bg-[#082A6B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0B5FD9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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

          {/* Progressive reveal button: Show More / Show Less */}
          {!isFiltered && filteredGuides.length > initialVisibleCount && (
            <div className="mt-10 flex flex-col items-center gap-3">
              {remainingCount > 0 ? (
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="inline-flex items-center gap-2 rounded-md bg-[#FACC15] px-6 py-3 text-sm font-bold text-[#082A6B] hover:bg-[#fde047] shadow-sm transition-colors cursor-pointer"
                >
                  Load More Guides ({remainingCount} More Available)
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowAll(false)}
                  className="inline-flex items-center gap-2 rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-5 py-2.5 text-sm font-semibold text-[#082A6B] hover:bg-white transition-colors cursor-pointer"
                >
                  Show Fewer Guides
                </button>
              )}
              <p className="text-xs text-slate-500">
                Or open our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'guides' })}
                  className="font-semibold text-[#0B5FD9] hover:underline cursor-pointer"
                >
                  complete Guides Library
                </button>{' '}
                to browse all {guides.length} pages.
              </p>
            </div>
          )}
        </section>

        {/* AdSense Mid-Page In-Article Unit */}
        <AdSlot
          format="in-article"
          visible={adSlots.masterEnabled && adSlots.inArticle}
          className="my-10"
        />

        {/* Interactive Fix Finder Banner + Sidebar Resources */}
        <section className="py-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-xl border border-[#DCE5F2] bg-[#082A6B] p-7 sm:p-9 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FACC15]">
                Interactive Diagnostic Tool
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-white">
                Not sure which guide fixes your device?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-blue-100 leading-relaxed max-w-xl">
                Pick your device (Windows PC, Router/Wi-Fi, Printer, iPhone, or Android) and choose
                your symptom to jump straight to the right step-by-step fix page.
              </p>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'finder' })}
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#FACC15] px-5 py-2.5 text-sm font-bold text-[#082A6B] hover:bg-[#fde047] transition-colors cursor-pointer"
              >
                Launch Quick Fix Finder
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-[#082A6B]">
                Why Readers Trust TechTroubleshooting
              </h3>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
                <div>
                  <p className="font-display font-bold text-[#082A6B] flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" />
                    Safe Order First
                  </p>
                  <p className="mt-1.5 text-slate-600 leading-relaxed">
                    Every article starts with simple non-destructive checks before advanced commands.
                  </p>
                </div>
                <div>
                  <p className="font-display font-bold text-[#082A6B] flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" />
                    Full Dedicated Pages
                  </p>
                  <p className="mt-1.5 text-slate-600 leading-relaxed">
                    Each topic opens its own complete page with tables, commands, and FAQ answers.
                  </p>
                </div>
                <div>
                  <p className="font-display font-bold text-[#082A6B] flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" />
                    Clean Ad Experience
                  </p>
                  <p className="mt-1.5 text-slate-600 leading-relaxed">
                    Fixed-height display slots keep reading steady with zero annoying pop-ups.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Newsletter + 300x250 Ad Unit */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-[#DCE5F2] bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#082A6B]">
                Get Weekly Tech Fix Tips
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Receive simple PC care checklists, update alerts, and practical troubleshooting guides.
              </p>

              {subscribedEmail ? (
                <div className="mt-4 flex items-center gap-2 rounded-md bg-[#F0FDF4] border border-[#16A34A]/30 px-3 py-2.5 text-sm font-medium text-[#15803D]">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>Subscribed as {subscribedEmail}</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-4 space-y-2.5" noValidate>
                  <input
                    type="email"
                    value={inlineEmail}
                    onChange={(e) => setInlineEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-label="Email address"
                    className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
                  />
                  {emailError && <p className="text-xs text-red-700">{emailError}</p>}
                  <button
                    type="submit"
                    className="w-full rounded-md bg-[#082A6B] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0B5FD9] transition-colors cursor-pointer"
                  >
                    Subscribe Free
                  </button>
                </form>
              )}
            </div>

            <AdSlot
              format="rectangle"
              visible={adSlots.masterEnabled && adSlots.rectangle}
            />
          </aside>
        </section>
      </div>
    </div>
  );
}
