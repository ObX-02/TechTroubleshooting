import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Link2,
  Terminal,
} from 'lucide-react';
import { AdSlotSettings, Guide, PageRoute } from '../types/content';
import { getAuthorById } from '../data/guides';
import { SafeImage } from './SafeImage';
import { AdSlot } from './AdSlot';

interface GuideDetailPageProps {
  guide: Guide;
  allGuides: Guide[];
  isBookmarked: boolean;
  onToggleBookmark: (guideId: string) => void;
  completedSteps: number[];
  onToggleStep: (guideId: string, stepIndex: number) => void;
  onResetSteps: (guideId: string) => void;
  onNavigate: (route: PageRoute) => void;
  adSlots: AdSlotSettings;
}

export function GuideDetailPage({
  guide,
  allGuides,
  isBookmarked,
  onToggleBookmark,
  completedSteps,
  onToggleStep,
  onResetSteps,
  onNavigate,
  adSlots,
}: GuideDetailPageProps) {
  const [copiedCommandIdx, setCopiedCommandIdx] = useState<number | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const author = getAuthorById(guide.authorId);
  const others = allGuides.filter((g) => g.id !== guide.id);
  const sameCat = others.filter((g) => g.category === guide.category);
  const rest = others.filter((g) => g.category !== guide.category);
  const related = [...sameCat, ...rest].slice(0, 3);
  const currentIndex = allGuides.findIndex((g) => g.id === guide.id);
  const prevGuide = currentIndex > 0 ? allGuides[currentIndex - 1] : null;
  const nextGuide =
    currentIndex >= 0 && currentIndex < allGuides.length - 1
      ? allGuides[currentIndex + 1]
      : null;
  const progressPct = Math.round((completedSteps.length / Math.max(guide.steps.length, 1)) * 100);

  const handleCopyCommand = async (cmd: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCommandIdx(idx);
      setTimeout(() => setCopiedCommandIdx(null), 2000);
    } catch {
      setCopiedCommandIdx(null);
    }
  };

  const handleCopyPageLink = async () => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}#/guide/${guide.slug}`;
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      setLinkCopied(false);
    }
  };

  return (
    <article className="bg-white">
      {/* Standalone Full-Page Header Banner */}
      <div className="bg-[#F4F7FC] border-b border-[#DCE5F2]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Breadcrumbs + Actions */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home' })}
                className="font-semibold text-[#0B5FD9] hover:underline cursor-pointer"
              >
                Home
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'guides', category: guide.category })}
                className="font-semibold text-[#0B5FD9] hover:underline cursor-pointer"
              >
                {guide.category}
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-slate-500 truncate max-w-[200px] sm:max-w-xs">
                {guide.shortTitle}
              </span>
            </nav>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onToggleBookmark(guide.id)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isBookmarked
                    ? 'border-[#082A6B] bg-[#082A6B] text-[#FACC15]'
                    : 'border-[#DCE5F2] bg-white text-[#082A6B] hover:border-[#0B5FD9]'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-[#FACC15]' : ''}`} />
                {isBookmarked ? 'Saved' : 'Save Guide'}
              </button>
              <button
                type="button"
                onClick={handleCopyPageLink}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE5F2] bg-white px-3 py-1.5 text-xs font-semibold text-[#082A6B] hover:border-[#0B5FD9] transition-colors cursor-pointer"
              >
                {linkCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5" />
                    Share Link
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="font-bold text-[#0B5FD9]">{guide.category}</span>
                <span aria-hidden="true">·</span>
                <span>{guide.difficulty}</span>
                <span aria-hidden="true">·</span>
                <span>{guide.readTime}</span>
                <span aria-hidden="true">·</span>
                <span>Updated {guide.updatedDate}</span>
              </div>

              <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.15] text-[#082A6B]">
                {guide.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
                {guide.excerpt}
              </p>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-600 pt-5 border-t border-[#DCE5F2]">
                <span>
                  <strong className="text-[#082A6B]">Applies to:</strong> {guide.appliesTo}
                </span>
                <span>
                  <strong className="text-[#082A6B]">Author:</strong> {author.name} ({author.credentials})
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#DCE5F2] bg-white shadow-md">
                <SafeImage
                  src={guide.imageUrl}
                  alt={guide.imageAlt}
                  loading="eager"
                  fallbackTitle={guide.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <AdSlot
          format="leaderboard"
          visible={adSlots.masterEnabled && adSlots.leaderboard}
          className="mb-10"
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left Column: Complete Detailed Instructions */}
          <div className="lg:col-span-8 space-y-10">
            {/* Common Symptoms Overview */}
            <section className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-6">
              <h2 className="font-display text-lg font-bold text-[#082A6B]">
                Signs This Guide Solves Your Problem
              </h2>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                {guide.quickSymptoms.map((symptom, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A] mt-0.5 shrink-0" />
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Intro prose */}
            <section className="space-y-4 text-[16px] leading-[1.8] text-slate-700 max-w-prose">
              {guide.introParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </section>

            {/* Before You Start */}
            <section className="rounded-xl border border-[#FACC15] bg-[#FEF9C3]/55 p-6">
              <h2 className="font-display text-base font-bold text-[#082A6B]">
                Before You Start
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#082A6B]">
                {guide.beforeYouStart.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold mt-0.5">0{idx + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Step-by-step interactive troubleshooting checklist */}
            <section id="steps" className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 pb-3 border-b border-[#DCE5F2]">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#082A6B]">
                    Step-by-Step Fix Instructions
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Check off each step as you try it—your progress saves automatically.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-[#082A6B] tabular-nums">
                    {completedSteps.length}/{guide.steps.length} done ({progressPct}%)
                  </span>
                  {completedSteps.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onResetSteps(guide.id)}
                      className="text-xs font-semibold text-[#0B5FD9] hover:underline cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-[#EAF2FF]">
                <div
                  className="h-full bg-[#16A34A] transition-all duration-200"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {guide.steps.map((step, idx) => {
                const isDone = completedSteps.includes(idx);
                return (
                  <div key={idx} id={`step-${idx + 1}`} className="scroll-mt-24 space-y-6">
                    <div
                      className={`rounded-xl border p-6 transition-colors ${
                        isDone
                          ? 'border-[#16A34A]/50 bg-[#F0FDF4]/60'
                          : 'border-[#DCE5F2] bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md font-mono text-sm font-bold tabular-nums ${
                              isDone
                                ? 'bg-[#16A34A] text-white'
                                : 'bg-[#082A6B] text-[#FACC15]'
                            }`}
                          >
                            {isDone ? <Check className="h-4 w-4" /> : idx + 1}
                          </span>
                          <div>
                            <h3 className="font-display text-lg sm:text-xl font-bold text-[#082A6B]">
                              {step.title}
                            </h3>
                            <p className="mt-1 text-sm font-medium text-[#0B5FD9]">
                              {step.summary}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleStep(guide.id, idx)}
                          className={`rounded-md border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            isDone
                              ? 'border-[#16A34A] bg-[#16A34A] text-white'
                              : 'border-[#DCE5F2] bg-[#F4F7FC] text-[#082A6B] hover:border-[#0B5FD9]'
                          }`}
                        >
                          {isDone ? 'Completed' : 'Mark Done'}
                        </button>
                      </div>

                      <p className="mt-4 text-[15.5px] leading-[1.75] text-slate-700">
                        {step.details}
                      </p>

                      {step.command && (
                        <div className="mt-4 overflow-hidden rounded-lg border border-[#082A6B]/20 bg-[#051D4D] text-white">
                          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs text-blue-100">
                            <span className="inline-flex items-center gap-1.5 font-medium">
                              <Terminal className="h-3.5 w-3.5 text-[#FACC15]" />
                              Command Prompt / Terminal
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyCommand(step.command!, idx)}
                              className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold text-[#FACC15] hover:bg-white/10 transition-colors cursor-pointer"
                            >
                              {copiedCommandIdx === idx ? (
                                <>
                                  <Check className="h-3.5 w-3.5" />
                                  Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  Copy
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="overflow-x-auto px-4 py-3 font-mono text-sm text-[#FDE047]">
                            <code>{step.command}</code>
                          </pre>
                          {step.commandNote && (
                            <p className="border-t border-white/10 px-4 py-2 text-xs text-blue-100/80">
                              {step.commandNote}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Place AdSense in-article slot smoothly after Step 2 */}
                    {idx === 1 && (
                      <AdSlot
                        format="in-article"
                        visible={adSlots.masterEnabled && adSlots.inArticle}
                      />
                    )}
                  </div>
                );
              })}
            </section>

            {/* Optional Error Codes Reference Table */}
            {guide.errorTable && (
              <section id="error-codes" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-[#082A6B] mb-3">
                  {guide.errorTable.caption}
                </h2>
                <div className="overflow-x-auto rounded-xl border border-[#DCE5F2]">
                  <table className="min-w-full divide-y divide-[#DCE5F2] text-left text-sm">
                    <thead className="bg-[#082A6B] text-white">
                      <tr>
                        {guide.errorTable.headers.map((header) => (
                          <th
                            key={header}
                            className="px-4 py-3 font-display text-xs font-bold whitespace-nowrap"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE5F2] bg-white">
                      {guide.errorTable.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="even:bg-[#F4F7FC]/60">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3.5 text-slate-700 ${
                                cIdx === 0 ? 'font-mono text-xs font-semibold text-[#082A6B]' : ''
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Prevention Tips */}
            <section className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-6">
              <h2 className="font-display text-xl font-bold text-[#082A6B]">
                Tips to Prevent This Problem From Coming Back
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm sm:text-[15px] text-slate-700">
                {guide.preventionTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A] mt-1 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* FAQs */}
            <section id="faqs" className="scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-[#082A6B]">
                Frequently Asked Questions
              </h2>
              <div className="mt-4 divide-y divide-[#DCE5F2] rounded-xl border border-[#DCE5F2] bg-white overflow-hidden">
                {guide.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-[#082A6B] hover:bg-[#F4F7FC] transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#0B5FD9] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="px-5 pb-5 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Author Box */}
            <section className="rounded-xl border border-[#DCE5F2] bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0B5FD9]">
                Written &amp; Reviewed By
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#082A6B]">{author.name}</h3>
              <p className="text-xs text-slate-500">
                {author.role} · {author.credentials}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{author.bio}</p>
            </section>

            {/* Previous / Next Full-Page Guide Pagination */}
            <nav
              aria-label="Guide pagination"
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#DCE5F2]"
            >
              {prevGuide ? (
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'guide', slug: prevGuide.slug })}
                  className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-5 text-left hover:border-[#0B5FD9] hover:bg-white transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5FD9]">
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Previous Guide
                  </span>
                  <p className="mt-1.5 font-display text-sm font-bold text-[#082A6B]">
                    {prevGuide.title}
                  </p>
                </button>
              ) : (
                <div />
              )}

              {nextGuide && (
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'guide', slug: nextGuide.slug })}
                  className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-5 text-left sm:text-right hover:border-[#0B5FD9] hover:bg-white transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5FD9]">
                    Next Guide
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <p className="mt-1.5 font-display text-sm font-bold text-[#082A6B]">
                    {nextGuide.title}
                  </p>
                </button>
              )}
            </nav>
          </div>

          {/* Right Sticky Sidebar: Quick Jump TOC + 300x250 Ad Slot */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-5">
              <h3 className="font-display text-sm font-bold text-[#082A6B]">
                On This Page
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm">
                {guide.steps.map((step, idx) => (
                  <li key={idx}>
                    <a
                      href={`#step-${idx + 1}`}
                      className="flex items-start gap-2 text-slate-700 hover:text-[#0B5FD9] transition-colors leading-snug"
                    >
                      <span className="font-mono text-xs font-bold text-[#082A6B] mt-0.5 tabular-nums">
                        {idx + 1}.
                      </span>
                      <span>{step.title}</span>
                    </a>
                  </li>
                ))}
                {guide.errorTable && (
                  <li>
                    <a
                      href="#error-codes"
                      className="text-slate-700 hover:text-[#0B5FD9] font-medium"
                    >
                      Common Error Codes Table
                    </a>
                  </li>
                )}
                <li>
                  <a href="#faqs" className="text-slate-700 hover:text-[#0B5FD9] font-medium">
                    Frequently Asked Questions
                  </a>
                </li>
              </ul>
            </div>

            <AdSlot
              format="rectangle"
              visible={adSlots.masterEnabled && adSlots.rectangle}
            />

            <div className="rounded-xl border border-[#DCE5F2] bg-white p-5 text-xs leading-relaxed text-slate-600">
              <p className="font-display font-bold text-[#082A6B]">Need a Different Fix?</p>
              <p className="mt-1.5">
                Jump back to our interactive Fix Finder to match your exact device and symptom.
              </p>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'finder' })}
                className="mt-3 inline-flex items-center gap-1.5 font-bold text-[#0B5FD9] hover:underline cursor-pointer"
              >
                Open Fix Finder
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </aside>
        </div>

        {/* Related Guides Row */}
        <section className="mt-16 pt-12 border-t border-[#DCE5F2]">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#082A6B]">
              More Troubleshooting Guides
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'guides' })}
              className="text-sm font-semibold text-[#0B5FD9] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              View All {allGuides.length} Guides
            </button>
          </div>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {related.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE5F2] bg-white hover:border-[#0B5FD9] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'guide', slug: item.slug })}
                  className="aspect-video w-full overflow-hidden bg-[#F4F7FC] cursor-pointer"
                >
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    fallbackTitle={item.shortTitle}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-xs text-slate-500">
                    <span className="font-semibold text-[#0B5FD9]">{item.category}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{item.readTime}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'guide', slug: item.slug })}
                    className="mt-2 text-left cursor-pointer"
                  >
                    <h3 className="font-display text-base font-bold leading-snug text-[#082A6B] group-hover:text-[#0B5FD9] transition-colors">
                      {item.title}
                    </h3>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'guide', slug: item.slug })}
                    className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#082A6B] hover:text-[#0B5FD9] cursor-pointer"
                  >
                    Read More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
