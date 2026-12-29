import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  CATEGORIES,
  STARTER_PACK,
  STARTER_PACK_GALLERY,
  TEMPLATES,
  type TemplateCategory,
} from '../data/templates';
import { useReveal } from '../hooks/useReveal';
import { EditorialPicture } from './EditorialPicture';

const CATEGORY_BREAKDOWN: Array<{ category: TemplateCategory; count: number }> = CATEGORIES.filter(
  (cat): cat is TemplateCategory => cat !== 'All',
).map((category) => ({
  category,
  count: TEMPLATES.filter((t) => t.category === category).length,
}));

interface StarterPackSectionProps {
  isPackSaved: boolean;
  notifyEmail: string | null;
  onTogglePack: () => void;
  onInspectPack: () => void;
  onSelectCategory: (category: TemplateCategory) => void;
  onGoToLaunchNotice: () => void;
}

export function StarterPackSection({
  isPackSaved,
  notifyEmail,
  onTogglePack,
  onInspectPack,
  onSelectCategory,
  onGoToLaunchNotice,
}: StarterPackSectionProps) {
  const { ref, revealed } = useReveal<HTMLElement>();
  const [activePlateIndex, setActivePlateIndex] = useState(0);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const activePlate = STARTER_PACK_GALLERY[activePlateIndex] ?? STARTER_PACK_GALLERY[0];

  const handleThumbKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (e.key === 'ArrowRight') {
      next = (index + 1) % STARTER_PACK_GALLERY.length;
    } else if (e.key === 'ArrowLeft') {
      next = (index - 1 + STARTER_PACK_GALLERY.length) % STARTER_PACK_GALLERY.length;
    } else if (e.key === 'Home') {
      next = 0;
    } else if (e.key === 'End') {
      next = STARTER_PACK_GALLERY.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setActivePlateIndex(next);
    thumbRefs.current[next]?.focus();
  };

  const handleGalleryTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleGalleryTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartX.current;
    const dy = touch.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(dx) < 42 || Math.abs(dx) <= Math.abs(dy)) return;
    if (dx < 0) {
      setActivePlateIndex((prev) => (prev + 1) % STARTER_PACK_GALLERY.length);
    } else {
      setActivePlateIndex(
        (prev) => (prev - 1 + STARTER_PACK_GALLERY.length) % STARTER_PACK_GALLERY.length,
      );
    }
  };

  return (
    <section
      ref={ref}
      id="shop"
      aria-labelledby="shop-heading"
      className="bg-ivory py-20 md:py-28 lg:py-32 scroll-mt-20"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 md:px-10">
        {/* Heading row */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 md:pb-12 border-b border-hairline reveal ${
            revealed ? 'is-revealed' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-[12px] text-ink-soft tracking-[0.04em]">
              {STARTER_PACK.edition}
            </p>
            <h2
              id="shop-heading"
              className="mt-2 font-serif text-[clamp(2.2rem,3.8vw,3.35rem)] leading-[1.06] font-medium text-ink"
            >
              The Business Starter Pack
            </h2>
          </div>
          <p className="text-[13px] text-ink-muted tabular-nums whitespace-nowrap">
            {TEMPLATES.length} Canva templates + 2 companion guides
          </p>
        </div>

        {/* Balanced asymmetric editorial split */}
        <div
          className={`mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start reveal reveal-delay-1 ${
            revealed ? 'is-revealed' : ''
          }`}
        >
          {/* Sticky multi-plate studio gallery preserves 4:3 crop against taller details column */}
          <figure className="lg:col-span-7 flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
            <div
              onTouchStart={handleGalleryTouchStart}
              onTouchEnd={handleGalleryTouchEnd}
              className="relative w-full aspect-[4/3] bg-linen overflow-hidden touch-pan-y"
            >
              <div key={activePlate.id} className="w-full h-full animate-catalog-in">
                <EditorialPicture
                  asset={activePlate.asset}
                  fallbackLabel="Business Starter Pack"
                  className="object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.015]"
                />
              </div>
            </div>

            {/* Thumbnail plate selector (2x2 on very narrow phones, 4-across from 440px+) */}
            <div
              role="group"
              aria-label="Starter Pack studio imagery"
              className="grid grid-cols-2 min-[440px]:grid-cols-4 gap-2.5 sm:gap-3"
            >
              {STARTER_PACK_GALLERY.map((plate, index) => {
                const isActive = index === activePlateIndex;
                return (
                  <button
                    key={plate.id}
                    ref={(el) => {
                      thumbRefs.current[index] = el;
                    }}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActivePlateIndex(index)}
                    onKeyDown={(e) => handleThumbKeyDown(e, index)}
                    className={`group text-left cursor-pointer transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ivory ${
                      isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div
                      className={`aspect-[4/3] overflow-hidden bg-linen border transition-colors duration-200 ${
                        isActive ? 'border-ink' : 'border-hairline group-hover:border-border-strong'
                      }`}
                    >
                      <EditorialPicture
                        asset={plate.asset}
                        className="object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <span
                      className={`mt-1.5 block text-[11px] sm:text-[12px] truncate ${
                        isActive ? 'text-ink font-medium' : 'text-ink-soft'
                      }`}
                    >
                      {plate.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 pt-1 text-[12px] text-ink-soft">
              <span>{activePlate.caption}</span>
              <span className="tabular-nums shrink-0">
                0{activePlateIndex + 1} / 0{STARTER_PACK_GALLERY.length}
              </span>
            </figcaption>
          </figure>

          {/* Bundle overview, category ledger & contiguous actions */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-hairline pb-4">
                <span className="text-[13px] text-ink-soft">
                  Complete bundle
                </span>
                <span className="text-[13px] text-ink font-medium">
                  {STARTER_PACK.priceNote}
                </span>
              </div>

              <p className="text-[17px] leading-[1.58] text-ink font-medium">
                {STARTER_PACK.subtitle}
              </p>

              <p className="text-[15px] leading-[1.7] text-ink-muted">
                {STARTER_PACK.description}
              </p>

              {/* Verified 2×2 key facts grid */}
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-hairline py-5 text-[13.5px]">
                <div>
                  <dt className="text-[11.5px] tracking-[0.04em] text-ink-soft">Templates</dt>
                  <dd className="mt-1 text-ink font-medium tabular-nums">
                    {TEMPLATES.length} layouts
                  </dd>
                </div>
                <div>
                  <dt className="text-[11.5px] tracking-[0.04em] text-ink-soft">Platform</dt>
                  <dd className="mt-1 text-ink font-medium">Editable in Canva</dd>
                </div>
                <div>
                  <dt className="text-[11.5px] tracking-[0.04em] text-ink-soft">Guides</dt>
                  <dd className="mt-1 text-ink font-medium">Quick-Start &amp; Brand</dd>
                </div>
                <div>
                  <dt className="text-[11.5px] tracking-[0.04em] text-ink-soft">Availability</dt>
                  <dd className="mt-1 text-ink font-medium">Pre-launch</dd>
                </div>
              </dl>

              {/* Clickable category breakdown linking straight into the catalog */}
              <div className="space-y-1">
                <p className="text-[12px] tracking-[0.04em] text-ink-soft mb-2">
                  Explore contents by category
                </p>
                <div className="divide-y divide-hairline border-y border-hairline">
                  {CATEGORY_BREAKDOWN.map(({ category, count }) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => onSelectCategory(category)}
                      className="group w-full py-2.5 min-h-[44px] flex items-center justify-between gap-3 text-left text-[14px] text-ink hover:bg-cream/65 px-2 -mx-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                    >
                      <span className="group-hover:underline underline-offset-4 decoration-ink/40 truncate">
                        {category}
                      </span>
                      <span className="flex items-center gap-2 text-[12.5px] text-ink-soft tabular-nums shrink-0">
                        <span>{count}</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-ink-soft group-hover:text-ink transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.5}
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Companion guides summary */}
              <div className="pt-1 space-y-4">
                {STARTER_PACK.companions.map((companion) => (
                  <div
                    key={companion.title}
                    className="border-t border-hairline first:border-t-0 first:pt-0 pt-4 flex items-start justify-between gap-4"
                  >
                    <div>
                      <h3 className="text-[15px] font-medium text-ink">
                        {companion.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-[1.58] text-ink-soft">
                        {companion.detail}
                      </p>
                    </div>
                    <span className="text-[12px] text-ink-soft whitespace-nowrap shrink-0 pt-0.5">
                      {companion.format}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action row */}
            <div className="space-y-3.5 pt-5 border-t border-hairline">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={onTogglePack}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 bg-ink text-ivory px-6 min-h-[46px] text-[13px] font-medium tracking-[0.04em] whitespace-nowrap transition-all duration-200 hover:bg-charcoal active:scale-[0.985] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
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

                <button
                  type="button"
                  onClick={() => onInspectPack()}
                  className="group inline-flex items-center justify-center gap-2 border border-ink text-ink px-6 min-h-[46px] text-[13px] font-medium tracking-[0.04em] whitespace-nowrap transition-all duration-200 hover:bg-linen active:scale-[0.985] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                >
                  <span>Inspect All {TEMPLATES.length}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.6}
                  />
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] leading-[1.55] text-ink-soft">
                <span>
                  {STARTER_PACK.sellingModelNote} Checkout is not yet active—no payment is taken today.
                </span>
                {notifyEmail ? (
                  <span className="text-ink font-medium whitespace-nowrap">
                    Launch notice saved
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={onGoToLaunchNotice}
                    className="text-ink underline underline-offset-4 hover:opacity-75 whitespace-nowrap cursor-pointer min-h-[36px] inline-flex items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                  >
                    Get launch notification
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
