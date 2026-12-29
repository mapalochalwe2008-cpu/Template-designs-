import { useEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Link2,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  STARTER_PACK,
  TEMPLATES,
  type BusinessTemplate,
  type TemplateCategory,
} from '../data/templates';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { DocumentMockup } from './DocumentMockup';

interface TemplateModalProps {
  template: BusinessTemplate | null;
  isPackModalOpen: boolean;
  focusGuide?: 'Quick-Start Guide' | 'Brand Guide' | null;
  isPackSaved: boolean;
  onClose: () => void;
  onSelectTemplate: (template: BusinessTemplate) => void;
  onTogglePack: () => void;
}

export function TemplateModal({
  template,
  isPackModalOpen,
  focusGuide = null,
  isPackSaved,
  onClose,
  onSelectTemplate,
  onTogglePack,
}: TemplateModalProps) {
  const isOpen = Boolean(template) || isPackModalOpen;
  const dialogRef = useRef<HTMLDivElement>(null);
  const guidesRef = useRef<HTMLDivElement>(null);
  const swipeStartX = useRef<number | null>(null);
  const swipeStartY = useRef<number | null>(null);
  const [previewZoomed, setPreviewZoomed] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [packCategory, setPackCategory] = useState<'All' | TemplateCategory>('All');

  useFocusTrap(dialogRef, isOpen, onClose);

  // Reset modal-local transient controls and scroll position when switching templates or reopening
  useEffect(() => {
    setPreviewZoomed(false);
    setLinkCopied(false);
    if (dialogRef.current) {
      dialogRef.current.scrollTop = 0;
    }
  }, [template?.id, isPackModalOpen]);

  useEffect(() => {
    if (!isPackModalOpen) {
      setPackCategory('All');
    }
  }, [isPackModalOpen]);

  // Clear copied feedback automatically after a brief moment
  useEffect(() => {
    if (!linkCopied) return;
    const timer = window.setTimeout(() => setLinkCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [linkCopied]);

  // Scroll smoothly to companion guides when triggered from Footer guide links
  useEffect(() => {
    if (!isPackModalOpen || template || !focusGuide) return;
    const timer = window.setTimeout(() => {
      guidesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [isPackModalOpen, template, focusGuide]);

  // Arrow-key traversal between templates while viewing a single template
  useEffect(() => {
    if (!template) return;
    const handleArrows = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        const idx = TEMPLATES.findIndex((t) => t.id === template.id);
        onSelectTemplate(TEMPLATES[(idx + 1) % TEMPLATES.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = TEMPLATES.findIndex((t) => t.id === template.id);
        onSelectTemplate(TEMPLATES[(idx - 1 + TEMPLATES.length) % TEMPLATES.length]);
      }
    };
    window.addEventListener('keydown', handleArrows);
    return () => window.removeEventListener('keydown', handleArrows);
  }, [template, onSelectTemplate]);

  const relatedTemplates = useMemo(() => {
    if (!template) return [];
    return TEMPLATES.filter(
      (t) => t.category === template.category && t.id !== template.id,
    );
  }, [template]);

  const packFilteredTemplates = useMemo(() => {
    if (packCategory === 'All') return TEMPLATES;
    return TEMPLATES.filter((t) => t.category === packCategory);
  }, [packCategory]);

  const packCategoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: TEMPLATES.length };
    for (const t of TEMPLATES) {
      counts[t.category] = (counts[t.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const handleCopyLink = async () => {
    if (typeof window === 'undefined') return;
    const hash = template ? `#template/${template.id}` : '#pack';
    const url = `${window.location.origin}${window.location.pathname}${window.location.search}${hash}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setLinkCopied(true);
      }
    } catch {
      // Clipboard blocked in sandboxed iframe — fail quietly without alert
    }
  };

  const handleStageTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    swipeStartX.current = touch.clientX;
    swipeStartY.current = touch.clientY;
  };

  const handleStageTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!template || swipeStartX.current === null || swipeStartY.current === null) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - swipeStartX.current;
    const dy = touch.clientY - swipeStartY.current;
    swipeStartX.current = null;
    swipeStartY.current = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy)) return;
    const idx = TEMPLATES.findIndex((t) => t.id === template.id);
    if (dx < 0) {
      onSelectTemplate(TEMPLATES[(idx + 1) % TEMPLATES.length]);
    } else {
      onSelectTemplate(TEMPLATES[(idx - 1 + TEMPLATES.length) % TEMPLATES.length]);
    }
  };

  if (!isOpen) return null;

  const currentIdx = template ? TEMPLATES.findIndex((t) => t.id === template.id) : -1;
  const prevTemplate =
    currentIdx >= 0 ? TEMPLATES[(currentIdx - 1 + TEMPLATES.length) % TEMPLATES.length] : null;
  const nextTemplate =
    currentIdx >= 0 ? TEMPLATES[(currentIdx + 1) % TEMPLATES.length] : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-obsidian/60 animate-backdrop-in"
      />

      <div
        ref={dialogRef}
        className="relative z-10 w-full max-w-5xl max-h-[92vh] bg-ivory text-ink border border-hairline overflow-y-auto overscroll-contain animate-modal-in"
      >
        {/* Sticky modal header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-3 bg-ivory border-b border-hairline">
          <p className="text-[12px] text-ink-soft tabular-nums truncate">
            {template
              ? `Template ${template.number} of ${TEMPLATES.length} · ${template.category}`
              : `Business Starter Pack · ${TEMPLATES.length} Templates + 2 Companion Guides`}
          </p>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleCopyLink}
              aria-label={linkCopied ? 'Link copied' : 'Copy direct link'}
              className="inline-flex items-center gap-1.5 px-3 min-h-[40px] text-[12px] text-ink-soft hover:text-ink transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
            >
              {linkCopied ? (
                <>
                  <Check className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span className="hidden sm:inline">Copy link</span>
                </>
              )}
            </button>
            <span className="sr-only" aria-live="polite">
              {linkCopied ? 'Direct link copied to clipboard.' : ''}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="w-10 h-10 -mr-2 flex items-center justify-center text-ink-muted hover:text-ink transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Single Template Detail Preview */}
        {template && (
          <div key={template.id} className="grid grid-cols-1 md:grid-cols-12 animate-catalog-in">
            {/* Left specimen stage */}
            <div className="md:col-span-6 aspect-[4/3] md:aspect-auto md:min-h-[480px] border-b md:border-b-0 md:border-r border-hairline flex flex-col bg-linen/40">
              <div
                onTouchStart={handleStageTouchStart}
                onTouchEnd={handleStageTouchEnd}
                className="flex-1 min-h-0 overflow-hidden relative touch-pan-y"
              >
                <div
                  className={`w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center ${
                    previewZoomed ? 'scale-[1.14]' : 'scale-100'
                  }`}
                >
                  <DocumentMockup template={template} size="modal" />
                </div>
              </div>

              <div className="px-5 py-2.5 bg-cream border-t border-hairline flex items-center justify-between gap-3">
                <p className="text-[11.5px] text-ink-soft leading-snug">
                  Illustrative layout preview · Actual file editable in Canva
                </p>
                <button
                  type="button"
                  aria-pressed={previewZoomed}
                  onClick={() => setPreviewZoomed((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-[11.5px] text-ink-muted hover:text-ink min-h-[32px] px-2 -mr-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                >
                  {previewZoomed ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Fit</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Focus</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right editorial product details */}
            <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div>
                  <h2
                    id="modal-heading"
                    className="font-serif text-[32px] md:text-[38px] font-medium leading-[1.06] text-ink"
                  >
                    {template.title}
                  </h2>
                  <p className="mt-2.5 text-[14.5px] leading-[1.68] text-ink-muted">
                    {template.longDesc}
                  </p>
                </div>

                {/* Verified 2×2 specification grid */}
                <dl className="grid grid-cols-2 gap-x-6 gap-y-3.5 border-y border-hairline py-4 text-[13px]">
                  <div>
                    <dt className="text-[11px] tracking-[0.04em] text-ink-soft">Format</dt>
                    <dd className="mt-0.5 text-ink font-medium">{template.format}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.04em] text-ink-soft">Dimensions</dt>
                    <dd className="mt-0.5 text-ink font-medium">{template.dimensions}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.04em] text-ink-soft">Category</dt>
                    <dd className="mt-0.5 text-ink">{template.category}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.04em] text-ink-soft">Sold as</dt>
                    <dd className="mt-0.5 text-ink">Complete bundle</dd>
                  </div>
                </dl>

                <div>
                  <h3 className="text-[12px] font-medium tracking-[0.04em] text-ink-soft mb-2.5">
                    Included sections
                  </h3>
                  <ul className="space-y-2 text-[14px] text-ink">
                    {template.includes.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <span className="mt-2.5 w-2 h-px bg-ink shrink-0" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="pt-3 border-t border-hairline text-[13.5px] text-ink-muted">
                  <span className="text-ink font-medium">Well suited for:</span>{' '}
                  {template.idealFor}
                </p>

                {/* Related items in same category */}
                {relatedTemplates.length > 0 && (
                  <div className="pt-3 border-t border-hairline">
                    <h3 className="text-[12px] font-medium tracking-[0.04em] text-ink-soft mb-2">
                      More in {template.category}
                    </h3>
                    <div className="divide-y divide-hairline">
                      {relatedTemplates.slice(0, 3).map((sibling) => (
                        <button
                          key={sibling.id}
                          type="button"
                          onClick={() => onSelectTemplate(sibling)}
                          className="group w-full py-2 min-h-[40px] flex items-center justify-between gap-3 text-left text-[13px] text-ink hover:bg-cream px-2 -mx-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                        >
                          <span className="flex items-baseline gap-2.5 min-w-0">
                            <span className="text-[11.5px] text-ink-soft tabular-nums shrink-0">
                              {sibling.number}
                            </span>
                            <span className="truncate group-hover:underline underline-offset-4 decoration-ink/40">
                              {sibling.title}
                            </span>
                          </span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 text-ink-soft group-hover:text-ink shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={1.5}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-4 pt-4 border-t border-hairline">
                <button
                  type="button"
                  onClick={onTogglePack}
                  className="hidden md:inline-flex w-full items-center justify-center gap-2 bg-ink text-ivory px-5 min-h-[46px] text-[13px] font-medium tracking-[0.04em] hover:bg-charcoal active:scale-[0.985] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                >
                  {isPackSaved ? (
                    <>
                      <Check className="w-4 h-4" strokeWidth={1.75} />
                      <span>Full Starter Pack Saved</span>
                    </>
                  ) : (
                    <span>Save Full Starter Pack</span>
                  )}
                </button>

                <p className="text-[12px] leading-[1.5] text-ink-soft">
                  Sold only inside the complete Business Starter Pack bundle—this button saves all {TEMPLATES.length} templates together. Payments and downloads are not yet active.
                </p>

                {/* Prev / Next editorial navigation with template titles */}
                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-hairline text-[12.5px] text-ink-muted">
                  {prevTemplate ? (
                    <button
                      type="button"
                      onClick={() => onSelectTemplate(prevTemplate)}
                      className="inline-flex items-center gap-2 min-h-[44px] pr-2 text-left hover:text-ink transition-colors cursor-pointer min-w-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                      <span className="truncate">
                        <span className="tabular-nums mr-1.5 text-ink-soft">{prevTemplate.number}</span>
                        <span className="hidden sm:inline">{prevTemplate.title}</span>
                        <span className="sm:hidden">Prev</span>
                      </span>
                    </button>
                  ) : (
                    <span />
                  )}
                  {nextTemplate && (
                    <button
                      type="button"
                      onClick={() => onSelectTemplate(nextTemplate)}
                      className="inline-flex items-center justify-end gap-2 min-h-[44px] pl-2 text-right hover:text-ink transition-colors cursor-pointer min-w-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                    >
                      <span className="truncate">
                        <span className="tabular-nums mr-1.5 text-ink-soft">{nextTemplate.number}</span>
                        <span className="hidden sm:inline">{nextTemplate.title}</span>
                        <span className="sm:hidden">Next</span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Compact mobile-only sticky save bar inside single-template detail view */}
            <div className="md:hidden sticky bottom-0 z-20 col-span-1 bg-ivory/95 backdrop-blur-xs border-t border-hairline px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-3">
              <span className="text-[12px] text-ink-soft tabular-nums shrink-0">
                {template.number} / {TEMPLATES.length}
              </span>
              <button
                type="button"
                onClick={onTogglePack}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-ink text-ivory px-4 min-h-[44px] text-[12.5px] font-medium tracking-[0.04em] hover:bg-charcoal active:scale-[0.985] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                {isPackSaved ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={1.75} />
                    <span>Full Starter Pack Saved</span>
                  </>
                ) : (
                  <span>Save Full Starter Pack</span>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Full Business Starter Pack Overview */}
        {!template && isPackModalOpen && (
          <div className="p-6 md:p-9 space-y-8 animate-catalog-in">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-3">
                <p className="text-[12px] tracking-[0.04em] text-ink-soft">
                  {STARTER_PACK.edition}
                </p>
                <h2
                  id="modal-heading"
                  className="font-serif text-[34px] md:text-[42px] font-medium leading-[1.06] text-ink"
                >
                  {STARTER_PACK.title}
                </h2>
                <p className="text-[15.5px] leading-[1.65] text-ink-muted">
                  {STARTER_PACK.summary}
                </p>
              </div>
              <p className="text-[13px] font-medium text-ink whitespace-nowrap shrink-0">
                {STARTER_PACK.priceNote}
              </p>
            </div>

            {/* Companion guides */}
            <div
              ref={guidesRef}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 border-y border-hairline py-6"
            >
              {STARTER_PACK.companions.map((c) => {
                const isHighlighted = focusGuide === c.title;
                return (
                  <div
                    key={c.title}
                    className={`space-y-1.5 transition-colors ${
                      isHighlighted ? 'bg-cream border border-ink p-4 -m-2 sm:p-5' : ''
                    }`}
                  >
                    <p className="text-[12px] text-ink-soft">{c.format}</p>
                    <h3 className="font-serif text-[24px] font-medium text-ink">{c.title}</h3>
                    <p className="text-[14px] leading-[1.6] text-ink-muted">{c.detail}</p>
                  </div>
                );
              })}
            </div>

            {/* Filterable catalog inside the full-pack sheet */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[12px] font-medium tracking-[0.04em] text-ink-soft">
                  All {TEMPLATES.length} Included Canva Templates
                </h3>
                <p className="text-[12px] text-ink-soft tabular-nums">
                  Showing {packFilteredTemplates.length} of {TEMPLATES.length}
                </p>
              </div>

              <div
                role="group"
                aria-label="Filter included templates by category"
                className="flex items-center gap-5 overflow-x-auto no-scrollbar tab-rail-fade pr-6 md:pr-0 border-b border-hairline"
              >
                {CATEGORIES.map((category) => {
                  const isActive = packCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setPackCategory(category)}
                      className={`relative pb-3 pt-2 min-h-[42px] inline-flex items-center text-[12.5px] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink ${
                        isActive ? 'text-ink font-medium' : 'text-ink-soft hover:text-ink'
                      }`}
                    >
                      <span>{category === 'All' ? 'All' : category}</span>
                      <span className="ml-1 text-[11.5px] tabular-nums opacity-75">
                        {packCategoryCounts[category]}
                      </span>
                      <span
                        className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-ink transition-transform duration-200 origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div
                key={packCategory}
                className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 animate-catalog-in"
              >
                {packFilteredTemplates.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onSelectTemplate(t)}
                    className="group flex items-center justify-between gap-4 py-3 min-h-[44px] border-b border-hairline text-left hover:bg-cream px-2 -mx-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                  >
                    <span className="flex items-baseline gap-3 min-w-0">
                      <span className="text-[12px] text-ink-soft tabular-nums shrink-0 w-5">
                        {t.number}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[15px] text-ink truncate group-hover:underline underline-offset-4 decoration-ink/40">
                          {t.title}
                        </span>
                        <span className="block text-[11.5px] text-ink-soft truncate">
                          {t.category} · {t.dimensions}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-ink-soft group-hover:text-ink shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
              <p className="text-[12.5px] text-ink-soft max-w-md">
                {STARTER_PACK.sellingModelNote} Checkout is not yet open.
              </p>
              <button
                type="button"
                onClick={onTogglePack}
                className="inline-flex items-center justify-center gap-2 bg-ink text-ivory px-6 min-h-[46px] text-[13px] font-medium tracking-[0.04em] hover:bg-charcoal active:scale-[0.985] transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                {isPackSaved ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={1.75} />
                    <span>Saved</span>
                  </>
                ) : (
                  <span>Save Starter Pack</span>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
