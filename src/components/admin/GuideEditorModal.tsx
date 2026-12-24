import { FormEvent, useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { AUTHORS, GUIDE_CATEGORIES } from '../../data/guides';
import { ATTACHED_IMAGE_LIBRARY } from '../../data/defaults';
import {
  DifficultyLevel,
  FaqItem,
  Guide,
  GuideCategory,
  GuideStatus,
  GuideStep,
} from '../../types/content';
import { SafeImage } from '../SafeImage';

interface GuideEditorModalProps {
  initialGuide: Guide | null;
  onSave: (guide: Guide) => void;
  onClose: () => void;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 72);
}

function formatToday(): string {
  return new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function GuideEditorModal({ initialGuide, onSave, onClose }: GuideEditorModalProps) {
  const isEditing = Boolean(initialGuide);

  const [title, setTitle] = useState(initialGuide?.title ?? '');
  const [shortTitle, setShortTitle] = useState(initialGuide?.shortTitle ?? '');
  const [slug, setSlug] = useState(initialGuide?.slug ?? '');
  const [slugEdited, setSlugEdited] = useState(Boolean(initialGuide));
  const [category, setCategory] = useState<GuideCategory>(
    initialGuide?.category ?? 'Windows & PC'
  );
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(
    initialGuide?.difficulty ?? 'Beginner'
  );
  const [status, setStatus] = useState<GuideStatus>(initialGuide?.status ?? 'published');
  const [appliesTo, setAppliesTo] = useState(initialGuide?.appliesTo ?? 'Windows 11 / Windows 10');
  const [readTime, setReadTime] = useState(initialGuide?.readTime ?? '7 min read');
  const [authorId, setAuthorId] = useState(initialGuide?.authorId ?? 'tariq-mahmood');
  const [imageUrl, setImageUrl] = useState(
    initialGuide?.imageUrl ?? ATTACHED_IMAGE_LIBRARY[0].url
  );
  const [excerpt, setExcerpt] = useState(initialGuide?.excerpt ?? '');
  const [seoDescription, setSeoDescription] = useState(initialGuide?.seoDescription ?? '');
  const [introText, setIntroText] = useState(
    initialGuide?.introParagraphs.join('\n\n') ?? ''
  );
  const [steps, setSteps] = useState<GuideStep[]>(
    initialGuide?.steps.length
      ? initialGuide.steps
      : [{ title: '', summary: '', details: '', command: '', commandNote: '' }]
  );
  const [faqs, setFaqs] = useState<FaqItem[]>(
    initialGuide?.faqs.length ? initialGuide.faqs : [{ question: '', answer: '' }]
  );
  const [error, setError] = useState('');

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugEdited) setSlug(slugify(val));
    if (!isEditing && shortTitle === '') {
      // leave user control
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Guide title is required.');
      return;
    }
    const cleanSlug = slugify(slug || title);
    if (!cleanSlug) {
      setError('Enter a valid URL slug.');
      return;
    }
    const cleanSteps = steps
      .map((s) => ({
        title: s.title.trim(),
        summary: s.summary.trim(),
        details: s.details.trim(),
        ...(s.command?.trim() ? { command: s.command.trim() } : {}),
        ...(s.commandNote?.trim() ? { commandNote: s.commandNote.trim() } : {}),
      }))
      .filter((s) => s.title && s.details);

    if (cleanSteps.length === 0) {
      setError('Add at least one complete troubleshooting step (title and details).');
      return;
    }

    const cleanFaqs = faqs
      .map((f) => ({ question: f.question.trim(), answer: f.answer.trim() }))
      .filter((f) => f.question && f.answer);

    const today = formatToday();
    const introParagraphs = introText
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const saved: Guide = {
      id: initialGuide?.id ?? `g-custom-${Date.now()}`,
      slug: cleanSlug,
      title: title.trim(),
      shortTitle: shortTitle.trim() || title.trim().slice(0, 28),
      excerpt: excerpt.trim() || introParagraphs[0]?.slice(0, 180) || title.trim(),
      seoDescription:
        seoDescription.trim() || excerpt.trim().slice(0, 158) || title.trim(),
      category,
      difficulty,
      appliesTo: appliesTo.trim() || 'All Devices',
      publishedDate: initialGuide?.publishedDate ?? today,
      updatedDate: today,
      readTime: readTime.trim() || '6 min read',
      authorId,
      imageUrl: imageUrl.trim() || ATTACHED_IMAGE_LIBRARY[0].url,
      imageAlt: initialGuide?.imageAlt || `${title.trim()} troubleshooting guide`,
      featured: initialGuide?.featured ?? false,
      status,
      quickSymptoms: initialGuide?.quickSymptoms.length
        ? initialGuide.quickSymptoms
        : ['Common device error or slowdown', 'Unexpected app or connection glitch'],
      introParagraphs: introParagraphs.length
        ? introParagraphs
        : [excerpt.trim() || 'Follow the calm step-by-step instructions below to resolve this issue safely.'],
      beforeYouStart: initialGuide?.beforeYouStart.length
        ? initialGuide.beforeYouStart
        : ['Save open documents and back up important files before making changes.'],
      steps: cleanSteps,
      errorTable: initialGuide?.errorTable,
      preventionTips: initialGuide?.preventionTips.length
        ? initialGuide.preventionTips
        : ['Keep your operating system and drivers updated regularly.'],
      faqs: cleanFaqs,
    };

    setError('');
    onSave(saved);
  };

  const categories = GUIDE_CATEGORIES.filter((c): c is GuideCategory => c !== 'All');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-title"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#051D4D]/55 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl my-4 rounded-xl border border-[#DCE5F2] bg-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#DCE5F2] bg-[#082A6B] px-6 py-4 text-white">
          <h2 id="editor-title" className="font-display text-lg font-bold">
            {isEditing ? 'Edit Troubleshooting Guide' : 'Create New Guide'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="rounded-md p-1.5 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto" noValidate>
          {error && (
            <p
              role="alert"
              className="rounded-md border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-800"
            >
              {error}
            </p>
          )}

          {/* Core Metadata */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#082A6B] mb-1.5">Guide Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Fix Slow Windows 11 Startup After Update"
                className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#082A6B] mb-1.5">URL Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlugEdited(true);
                  setSlug(e.target.value);
                }}
                placeholder="fix-slow-windows-11-startup"
                className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 font-mono text-xs text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#082A6B] mb-1.5">Short Card Label</label>
              <input
                type="text"
                value={shortTitle}
                onChange={(e) => setShortTitle(e.target.value)}
                placeholder="Windows Startup Fix"
                className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#082A6B] mb-1.5">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as GuideCategory)}
                className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#082A6B] mb-1.5">Publish Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as GuideStatus)}
                className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
              >
                <option value="published">Published (Visible on Site)</option>
                <option value="draft">Draft (Hidden from Public)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#082A6B] mb-1.5">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#082A6B] mb-1.5">Applies To</label>
              <input
                type="text"
                value={appliesTo}
                onChange={(e) => setAppliesTo(e.target.value)}
                className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#082A6B] mb-1.5">Read Time</label>
              <input
                type="text"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                placeholder="7 min read"
                className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#082A6B] mb-1.5">Author</label>
              <select
                value={authorId}
                onChange={(e) => setAuthorId(e.target.value)}
                className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
              >
                {Object.values(AUTHORS).map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.role})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Thumbnail Picker */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 items-center border-t border-[#DCE5F2] pt-5">
            <div className="sm:col-span-8 space-y-2.5">
              <label className="block text-xs font-bold text-[#082A6B]">
                Choose Thumbnail Image (or paste URL)
              </label>
              <select
                value={
                  ATTACHED_IMAGE_LIBRARY.some((i) => i.url === imageUrl) ? imageUrl : ''
                }
                onChange={(e) => {
                  if (e.target.value) setImageUrl(e.target.value);
                }}
                className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2 text-sm text-slate-900"
              >
                <option value="">Custom Image URL</option>
                {ATTACHED_IMAGE_LIBRARY.map((item) => (
                  <option key={item.url} value={item.url}>
                    {item.label}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="/assets/aistudio/image_..."
                className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2 font-mono text-xs text-slate-700"
              />
            </div>
            <div className="sm:col-span-4 aspect-video overflow-hidden rounded-lg border border-[#DCE5F2] bg-[#F4F7FC]">
              <SafeImage src={imageUrl} alt="Preview" className="h-full w-full object-cover" />
            </div>
          </div>

          {/* Excerpt & SEO Description */}
          <div className="grid grid-cols-1 gap-4 border-t border-[#DCE5F2] pt-5">
            <div>
              <label className="block text-xs font-bold text-[#082A6B] mb-1.5">
                Card Excerpt (shown on Home &amp; Guides list)
              </label>
              <textarea
                rows={2}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Brief summary of the problem and solution..."
                className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2 text-sm text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-[#082A6B]">
                  SEO Meta Description (Google Search snippet)
                </label>
                <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                  {seoDescription.length}/160 chars
                </span>
              </div>
              <textarea
                rows={2}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                placeholder="Aim for 120–160 characters for best Google search display..."
                className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2 text-sm text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#082A6B] mb-1.5">
                Introduction Paragraphs (separate with a blank line)
              </label>
              <textarea
                rows={3}
                value={introText}
                onChange={(e) => setIntroText(e.target.value)}
                className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2 text-sm text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Step-by-step editor */}
          <div className="border-t border-[#DCE5F2] pt-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-[#082A6B]">
                Troubleshooting Steps ({steps.length})
              </h3>
              <button
                type="button"
                onClick={() =>
                  setSteps((prev) => [
                    ...prev,
                    { title: '', summary: '', details: '', command: '', commandNote: '' },
                  ])
                }
                className="inline-flex items-center gap-1 rounded-md bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#082A6B] hover:bg-[#DCEAFE] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Step
              </button>
            </div>

            {steps.map((step, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-[#DCE5F2] bg-[#F4F7FC] p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#082A6B]">
                    Step {idx + 1}
                  </span>
                  {steps.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setSteps((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-xs text-red-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={step.title}
                  onChange={(e) =>
                    setSteps((prev) =>
                      prev.map((s, i) => (i === idx ? { ...s, title: e.target.value } : s))
                    )
                  }
                  placeholder="Step title (e.g. Flush DNS Cache)"
                  className="w-full rounded-md border border-[#DCE5F2] bg-white px-3 py-2 text-sm text-slate-900"
                />
                <input
                  type="text"
                  value={step.summary}
                  onChange={(e) =>
                    setSteps((prev) =>
                      prev.map((s, i) => (i === idx ? { ...s, summary: e.target.value } : s))
                    )
                  }
                  placeholder="Short one-line benefit summary"
                  className="w-full rounded-md border border-[#DCE5F2] bg-white px-3 py-2 text-xs text-slate-700"
                />
                <textarea
                  rows={2}
                  value={step.details}
                  onChange={(e) =>
                    setSteps((prev) =>
                      prev.map((s, i) => (i === idx ? { ...s, details: e.target.value } : s))
                    )
                  }
                  placeholder="Clear step-by-step instructions..."
                  className="w-full rounded-md border border-[#DCE5F2] bg-white px-3 py-2 text-sm text-slate-900"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={step.command ?? ''}
                    onChange={(e) =>
                      setSteps((prev) =>
                        prev.map((s, i) => (i === idx ? { ...s, command: e.target.value } : s))
                      )
                    }
                    placeholder="Optional CMD command (e.g. sfc /scannow)"
                    className="w-full rounded-md border border-[#DCE5F2] bg-white px-3 py-2 font-mono text-xs text-slate-800"
                  />
                  <input
                    type="text"
                    value={step.commandNote ?? ''}
                    onChange={(e) =>
                      setSteps((prev) =>
                        prev.map((s, i) => (i === idx ? { ...s, commandNote: e.target.value } : s))
                      )
                    }
                    placeholder="Optional note under command"
                    className="w-full rounded-md border border-[#DCE5F2] bg-white px-3 py-2 text-xs text-slate-700"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* FAQ Editor */}
          <div className="border-t border-[#DCE5F2] pt-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-[#082A6B]">FAQs ({faqs.length})</h3>
              <button
                type="button"
                onClick={() => setFaqs((prev) => [...prev, { question: '', answer: '' }])}
                className="inline-flex items-center gap-1 rounded-md bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#082A6B] hover:bg-[#DCEAFE] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add FAQ
              </button>
            </div>
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-[#DCE5F2] bg-[#F4F7FC] p-3 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) =>
                      setFaqs((prev) =>
                        prev.map((f, i) => (i === idx ? { ...f, question: e.target.value } : f))
                      )
                    }
                    placeholder="Question"
                    className="flex-1 rounded-md border border-[#DCE5F2] bg-white px-3 py-1.5 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setFaqs((prev) => prev.filter((_, i) => i !== idx))}
                    aria-label="Remove FAQ"
                    className="text-red-600 p-1 hover:bg-red-50 rounded cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={faq.answer}
                  onChange={(e) =>
                    setFaqs((prev) =>
                      prev.map((f, i) => (i === idx ? { ...f, answer: e.target.value } : f))
                    )
                  }
                  placeholder="Answer"
                  className="w-full rounded-md border border-[#DCE5F2] bg-white px-3 py-1.5 text-sm"
                />
              </div>
            ))}
          </div>

          {/* Save Bar */}
          <div className="sticky bottom-0 -mx-6 -mb-6 flex items-center justify-end gap-3 border-t border-[#DCE5F2] bg-white px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[#DCE5F2] bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-[#F4F7FC] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-[#082A6B] px-5 py-2 text-sm font-bold text-white hover:bg-[#0B5FD9] cursor-pointer"
            >
              {isEditing ? 'Save Changes' : 'Publish Guide'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
