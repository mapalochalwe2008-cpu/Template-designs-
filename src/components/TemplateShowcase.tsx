import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight, Check, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  CATEGORY_DESCRIPTIONS,
  TEMPLATES,
  type BusinessTemplate,
  type TemplateCategory,
} from '../data/templates';
import { useReveal } from '../hooks/useReveal';
import { DocumentMockup } from './DocumentMockup';

interface TemplateShowcaseProps {
  activeCategory: 'All' | TemplateCategory;
  onCategoryChange: (category: 'All' | TemplateCategory) => void;
  isPackSaved: boolean;
  onTogglePack: () => void;
  onInspectPack: () => void;
  onSelectTemplate: (template: BusinessTemplate) => void;
}

type ViewMode = 'index' | 'plates';

export function TemplateShowcase({
  activeCategory,
  onCategoryChange,
  isPackSaved,
  onTogglePack,
  onInspectPack,
  onSelectTemplate,
}: TemplateShowcaseProps) {
  const { ref: headerRef, revealed: headerRevealed } = useReveal<HTMLDivElement>();
  const { ref: highlightsRef, revealed: highlightsRevealed } = useReveal<HTMLDivElement>();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('index');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const featuredTemplates = useMemo(
    () => TEMPLATES.filter((t) => t.featured),
    [],
  );

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TEMPLATES.filter((t) => {
      const matchesCategory = activeCategory === 'All' || t.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.shortDesc.toLowerCase().includes(q) ||
        t.number.includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: TEMPLATES.length };
    for (const t of TEMPLATES) {
      counts[t.category] = (counts[t.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % CATEGORIES.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + CATEGORIES.length) % CATEGORIES.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = CATEGORIES.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    onCategoryChange(CATEGORIES[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  const isFiltered = activeCategory !== 'All' || Boolean(searchQuery.trim());

  return (
    <section
      id="templates"
      aria-labelledby="templates-heading"
      className="bg-cream border-y border-hairline py-20 md:py-28 scroll-mt-20"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 md:px-10">
        {/* Heading row */}
        <div
          ref={headerRef}
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-hairline reveal ${
            headerRevealed ? 'is-revealed' : ''
          }`}
        >
          <div className="max-w-2xl">
            <h2
              id="templates-heading"
              className="font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] leading-[1.08] font-medium text-ink"
            >
              Inside the {TEMPLATES.length}-template library
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-ink-muted max-w-[60ch]">
              Every template below is included in the Business Starter Pack and delivered as an editable Canva file. Select any item to inspect its illustrative layout preview and contents.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-5 shrink-0">
            {/* Search input */}
            <div className="relative w-full sm:w-56">
              <Search
                className="w-4 h-4 text-ink-soft absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.5}
              />
              <label htmlFor="template-search" className="sr-only">
                Search all {TEMPLATES.length} templates
              </label>
              <input
                id="template-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape' && searchQuery) {
                    e.stopPropagation();
                    setSearchQuery('');
                  }
                }}
                placeholder="Search templates"
                className="w-full bg-transparent border-b border-border-strong focus:border-ink pl-6 pr-9 py-2.5 min-h-[44px] text-[14px] text-ink placeholder:text-ink-soft focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute -right-1 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-ink-soft hover:text-ink cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.6} />
                </button>
              )}
            </div>

            {/* Index / Plates view toggle (matched 44px height) */}
            <div
              role="group"
              aria-label="Display layout"
              className="inline-flex border border-hairline bg-ivory self-start sm:self-end"
            >
              <button
                type="button"
                onClick={() => setViewMode('index')}
                aria-pressed={viewMode === 'index'}
                className={`px-4 min-h-[44px] text-[12px] tracking-[0.04em] cursor-pointer transition-colors ${
                  viewMode === 'index'
                    ? 'bg-ink text-ivory'
                    : 'text-ink-soft hover:text-ink'
                }`}
              >
                Index
              </button>
              <button
                type="button"
                onClick={() => setViewMode('plates')}
                aria-pressed={viewMode === 'plates'}
                className={`px-4 min-h-[44px] text-[12px] tracking-[0.04em] cursor-pointer transition-colors ${
                  viewMode === 'plates'
                    ? 'bg-ink text-ivory'
                    : 'text-ink-soft hover:text-ink'
                }`}
              >
                All Plates
              </button>
            </div>
          </div>
        </div>

        {/* Highlighted 4 flagship previews when showing the default Index view */}
        {!isFiltered && viewMode === 'index' && (
          <div
            ref={highlightsRef}
            className="pt-10 pb-12 border-b border-hairline"
          >
            <div
              className={`flex flex-wrap items-baseline justify-between gap-2 mb-6 reveal ${
                highlightsRevealed ? 'is-revealed' : ''
              }`}
            >
              <p className="text-[12px] tracking-[0.04em] text-ink-soft">
                Highlighted layouts
              </p>
              <p className="text-[12px] text-ink-soft">
                Illustrative layout previews · Actual files editable in Canva
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7">
              {featuredTemplates.map((template, idx) => {
                const delayClass =
                  idx === 1
                    ? 'reveal-delay-1'
                    : idx === 2
                      ? 'reveal-delay-2'
                      : idx >= 3
                        ? 'reveal-delay-3'
                        : '';
                return (
                  <article
                    key={template.id}
                    className={`group flex flex-col reveal ${delayClass} ${
                      highlightsRevealed ? 'is-revealed' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectTemplate(template)}
                      className="text-left flex flex-col h-full cursor-pointer transition-transform duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
                    >
                      <div className="w-full aspect-[4/3] overflow-hidden border border-hairline">
                        <DocumentMockup template={template} size="compact" />
                      </div>
                      <div className="pt-3.5 flex items-baseline justify-between gap-2">
                        <h3 className="font-serif text-[21px] leading-[1.2] font-medium text-ink group-hover:underline underline-offset-4 decoration-ink/40">
                          {template.title}
                        </h3>
                        <span className="text-[12px] text-ink-soft tabular-nums shrink-0">
                          {template.number}
                        </span>
                      </div>
                      <p className="mt-1 text-[12px] text-ink-soft">
                        {template.category}
                      </p>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Horizontally scrollable accessible category tabs */}
        <div
          role="tablist"
          aria-label="Filter templates by category"
          className="flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar tab-rail-fade pr-8 md:pr-0 border-b border-hairline pt-4"
        >
          {CATEGORIES.map((category, index) => {
            const isActive = activeCategory === category;
            const slug = category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            return (
              <button
                key={category}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`tab-${slug}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls="template-catalog-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => onCategoryChange(category)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`relative pb-3.5 pt-2 min-h-[44px] inline-flex items-center text-[13px] tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink ${
                  isActive
                    ? 'text-ink font-medium'
                    : 'text-ink-soft hover:text-ink'
                }`}
              >
                <span>{category === 'All' ? 'All Templates' : category}</span>
                <span className="ml-1.5 text-[12px] tabular-nums opacity-75">
                  {categoryCounts[category]}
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

        {/* Active category description & filter reset line */}
        {(isFiltered || activeCategory !== 'All') && (
          <div className="pt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-[13px] text-ink-muted">
            <div className="space-y-1 max-w-2xl">
              {activeCategory !== 'All' && (
                <p className="text-[14px] leading-[1.55] text-ink">
                  {CATEGORY_DESCRIPTIONS[activeCategory]}
                </p>
              )}
              <p aria-live="polite" className="tabular-nums text-[12.5px] text-ink-soft">
                Showing {filteredTemplates.length} of {TEMPLATES.length} templates
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                setSearchQuery('');
              }}
              className="underline underline-offset-4 hover:text-ink min-h-[44px] inline-flex items-center cursor-pointer shrink-0"
            >
              Reset filter
            </button>
          </div>
        )}

        {/* Tabpanel */}
        <div
          id="template-catalog-panel"
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
          className="pt-8"
        >
          <div key={`${viewMode}-${activeCategory}`} className="animate-catalog-in">
          {filteredTemplates.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-serif text-[26px] text-ink">No templates match your search.</p>
              <p className="text-[14px] text-ink-muted">
                Try another keyword or clear your filters to view the full collection.
              </p>
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('All');
                  setSearchQuery('');
                }}
                className="mt-2 inline-flex items-center border border-ink px-5 min-h-[44px] text-[13px] tracking-[0.04em] hover:bg-ink hover:text-ivory transition-colors cursor-pointer"
              >
                Show all {TEMPLATES.length} templates
              </button>
            </div>
          ) : viewMode === 'index' ? (
            /* Balanced 2-column typographic index (22 ÷ 2 = 11 clean rows, zero orphans) */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16">
              {filteredTemplates.map((template) => (
                <button
                  key={template.id}
                  type="button"
                  onClick={() => onSelectTemplate(template)}
                  className="group py-5 border-b border-hairline flex items-start justify-between gap-4 text-left hover:bg-ivory/55 px-2 -mx-2 transition-all duration-150 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="text-[12px] text-ink-soft tabular-nums shrink-0 w-6">
                      {template.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-[22px] font-medium leading-[1.18] text-ink group-hover:underline underline-offset-4 decoration-ink/40">
                        {template.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-[1.5] text-ink-soft">
                        {template.category} · {template.dimensions}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-ink-soft group-hover:text-ink shrink-0 mt-1.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </button>
              ))}
            </div>
          ) : (
            /* Balanced 2-column Plates gallery (22 ÷ 2 = 11 clean rows, zero desktop orphans) */
            <div className="space-y-6">
              <p className="text-[12px] text-ink-soft">
                Illustrative layout previews communicating structure and orientation. Actual files are delivered in Canva.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 lg:gap-x-10 gap-y-10 lg:gap-y-12">
                {filteredTemplates.map((template, idx) => {
                  const isOrphanTail =
                    filteredTemplates.length > 1 &&
                    filteredTemplates.length % 2 === 1 &&
                    idx === filteredTemplates.length - 1;
                  return (
                    <article
                      key={template.id}
                      className={`group flex flex-col ${isOrphanTail ? 'sm:col-span-2 sm:max-w-[calc(50%-1.25rem)] sm:mx-auto sm:w-full' : ''}`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectTemplate(template)}
                        className="text-left flex flex-col h-full cursor-pointer transition-transform duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
                      >
                        <div className="w-full aspect-[16/10] overflow-hidden border border-hairline">
                          <DocumentMockup template={template} size="grid" />
                        </div>
                        <div className="pt-4 flex flex-col flex-1">
                          <div className="flex items-center justify-between gap-3 text-[12px] text-ink-soft">
                            <span className="tabular-nums">
                              {template.number} · {template.category}
                            </span>
                            <span className="shrink-0">{template.dimensions}</span>
                          </div>
                          <h3 className="mt-1.5 font-serif text-[25px] font-medium leading-[1.15] text-ink group-hover:underline underline-offset-4 decoration-ink/40">
                            {template.title}
                          </h3>
                          <p className="mt-2 text-[14px] leading-[1.6] text-ink-muted flex-1">
                            {template.shortDesc}
                          </p>
                          <div className="mt-4 pt-3 border-t border-hairline flex items-center justify-between text-[12px] text-ink-soft group-hover:text-ink transition-colors">
                            <span>Inspect layout</span>
                            <ArrowUpRight
                              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              strokeWidth={1.5}
                            />
                          </div>
                        </div>
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
          </div>
        </div>

        {/* Calm closing bundle action row after browsing the catalog */}
        <div className="mt-14 pt-8 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <p className="text-[14.5px] font-medium text-ink">
              Included together in the Business Starter Pack
            </p>
            <p className="text-[13px] text-ink-soft">
              All {TEMPLATES.length} Canva templates plus Quick-Start Guide and Brand Guide. Checkout is not yet active.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onInspectPack}
              className="inline-flex items-center justify-center border border-ink text-ink px-5 min-h-[44px] text-[12.5px] font-medium tracking-[0.04em] hover:bg-linen active:scale-[0.985] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              Full pack overview
            </button>
            <button
              type="button"
              onClick={onTogglePack}
              className="inline-flex items-center justify-center gap-2 bg-ink text-ivory px-6 min-h-[44px] text-[12.5px] font-medium tracking-[0.04em] hover:bg-charcoal active:scale-[0.985] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              {isPackSaved ? (
                <>
                  <Check className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Saved</span>
                </>
              ) : (
                <span>Save Starter Pack</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
