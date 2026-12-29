import { useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Trash2, X } from 'lucide-react';
import {
  CATEGORIES,
  MEDIA,
  STARTER_PACK,
  TEMPLATES,
  type TemplateCategory,
} from '../data/templates';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { EditorialPicture } from './EditorialPicture';

const CATEGORY_COUNTS: Array<{ category: TemplateCategory; count: number }> = CATEGORIES.filter(
  (cat): cat is TemplateCategory => cat !== 'All',
).map((category) => ({
  category,
  count: TEMPLATES.filter((t) => t.category === category).length,
}));

interface SelectionDrawerProps {
  isOpen: boolean;
  isPackSaved: boolean;
  onClose: () => void;
  onRemovePack: () => void;
  onInspectPack: () => void;
  onGoToLaunchNotice: () => void;
  notifyEmail: string | null;
}

export function SelectionDrawer({
  isOpen,
  isPackSaved,
  onClose,
  onRemovePack,
  onInspectPack,
  onGoToLaunchNotice,
  notifyEmail,
}: SelectionDrawerProps) {
  const drawerRef = useRef<HTMLElement>(null);
  const [showBreakdown, setShowBreakdown] = useState(true);

  useFocusTrap(drawerRef, isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="selection-drawer-heading"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-obsidian/60 animate-backdrop-in"
      />

      <aside
        ref={drawerRef}
        className="relative z-10 w-full max-w-md h-[100dvh] bg-ivory text-ink border-l border-hairline flex flex-col animate-drawer-in"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-hairline flex items-center justify-between">
          <div>
            <h2
              id="selection-drawer-heading"
              className="font-serif text-[28px] font-medium leading-none"
            >
              Your Selection
            </h2>
            <p className="mt-1.5 text-[12px] text-ink-soft tabular-nums">
              {isPackSaved ? '1 complete bundle saved' : 'No bundle saved yet'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close selection drawer"
            className="w-11 h-11 -mr-2 flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Bundle content */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-7">
          {!isPackSaved ? (
            <div className="h-full flex flex-col items-start justify-center space-y-4">
              <p className="font-serif text-[26px] font-medium leading-snug text-ink">
                Your selection is currently empty.
              </p>
              <p className="text-[14.5px] leading-[1.65] text-ink-muted">
                The Business Starter Pack is prepared as a complete bundle of {TEMPLATES.length} editable Canva templates with a Quick-Start Guide and Brand Guide. Save it here to keep track of your interest before checkout opens.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onInspectPack();
                }}
                className="mt-2 border border-ink px-5 min-h-[44px] text-[13px] tracking-[0.04em] hover:bg-ink hover:text-ivory active:scale-[0.985] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                Inspect Starter Pack
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Saved bundle card with studio plate */}
              <div className="pb-6 border-b border-hairline flex items-start gap-4">
                <div className="w-24 aspect-[4/3] bg-linen overflow-hidden border border-hairline shrink-0">
                  <EditorialPicture asset={MEDIA.packStillLife} className="object-center" />
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <p className="text-[11.5px] text-ink-soft">Complete Bundle · Canva</p>
                  <h3 className="font-serif text-[23px] font-medium leading-[1.15] text-ink">
                    {STARTER_PACK.title}
                  </h3>
                  <p className="text-[13px] leading-[1.5] text-ink-muted tabular-nums">
                    {TEMPLATES.length} templates + 2 companion guides
                  </p>
                  <p className="pt-0.5 text-[12px] text-ink font-medium">
                    {STARTER_PACK.priceNote}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onRemovePack}
                  aria-label="Remove Business Starter Pack from selection"
                  className="w-10 h-10 -mr-2 -mt-1 flex items-center justify-center text-ink-soft hover:text-ink transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                >
                  <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              {/* Expandable verified contents summary */}
              <div className="border-b border-hairline pb-4">
                <button
                  type="button"
                  aria-expanded={showBreakdown}
                  onClick={() => setShowBreakdown((prev) => !prev)}
                  className="w-full min-h-[44px] flex items-center justify-between text-left text-[13px] font-medium text-ink cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                >
                  <span>What&apos;s inside</span>
                  {showBreakdown ? (
                    <ChevronUp className="w-4 h-4 text-ink-soft" strokeWidth={1.5} />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-ink-soft" strokeWidth={1.5} />
                  )}
                </button>

                {showBreakdown && (
                  <div className="mt-2 space-y-4 animate-catalog-in">
                    <ul className="space-y-1.5 text-[13px]">
                      {CATEGORY_COUNTS.map(({ category, count }) => (
                        <li
                          key={category}
                          className="flex items-center justify-between gap-3 text-ink-muted"
                        >
                          <span>{category}</span>
                          <span className="tabular-nums text-ink-soft">{count}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 border-t border-hairline space-y-2 text-[12.5px]">
                      {STARTER_PACK.companions.map((guide) => (
                        <div
                          key={guide.title}
                          className="flex items-baseline justify-between gap-3"
                        >
                          <span className="text-ink">{guide.title}</span>
                          <span className="text-ink-soft text-right shrink-0">{guide.format}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onInspectPack();
                }}
                className="text-[13px] text-ink underline underline-offset-4 hover:opacity-75 cursor-pointer min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                Review all {TEMPLATES.length} included templates
              </button>
            </div>
          )}
        </div>

        {/* Honest pre-launch footer pointing to the single Launch Dispatch form */}
        <div className="border-t border-hairline bg-cream px-6 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-4">
          <div className="space-y-1.5">
            <p className="text-[13px] font-medium text-ink">
              Checkout opens at launch
            </p>
            <p className="text-[12.5px] leading-[1.58] text-ink-muted">
              Payments and digital downloads are not active yet. No charge is made today.
            </p>
          </div>

          {notifyEmail ? (
            <p aria-live="polite" className="text-[13px] text-ink border-t border-hairline pt-3.5 break-all">
              Launch notice saved: <span className="font-medium">{notifyEmail}</span>
            </p>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose();
                onGoToLaunchNotice();
              }}
              className="w-full bg-ink text-ivory px-5 min-h-[46px] text-[13px] font-medium tracking-[0.04em] hover:bg-charcoal active:scale-[0.985] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              Get launch notification
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
