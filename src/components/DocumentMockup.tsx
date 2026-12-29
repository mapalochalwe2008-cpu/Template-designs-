import { EditorialPicture } from './EditorialPicture';
import type { BusinessTemplate } from '../data/templates';

interface DocumentMockupProps {
  template: BusinessTemplate;
  size?: 'compact' | 'grid' | 'modal';
}

/**
 * Renders a genuine Canva screenshot if template.previewImage is provided, otherwise
 * displays an illustrative structural layout preview scaled cleanly for compact,
 * gallery grid, or modal detail views.
 */
export function DocumentMockup({ template, size = 'grid' }: DocumentMockupProps) {
  if (template.previewImage) {
    return (
      <div className="relative w-full h-full bg-linen overflow-hidden">
        <EditorialPicture
          asset={template.previewImage}
          className="object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  const isDark = template.tone === 'charcoal';
  const isModal = size === 'modal';
  const isCompact = size === 'compact';

  const matBg =
    template.tone === 'charcoal'
      ? 'bg-linen'
      : template.tone === 'linen'
        ? 'bg-stone/70'
        : template.tone === 'cream'
          ? 'bg-cream'
          : 'bg-linen/75';

  const paperClass = isDark
    ? 'bg-charcoal text-ivory border border-ivory/15'
    : 'bg-paper text-ink border border-hairline';

  const lineSoft = isDark ? 'bg-ivory/22' : 'bg-ink/12';
  const lineStrong = isDark ? 'bg-ivory/60' : 'bg-ink/70';
  const accentSoft = isDark ? 'bg-ivory/10' : 'bg-linen';
  const borderSubtle = isDark ? 'border-ivory/20' : 'border-hairline';
  const mutedText = isDark ? 'text-ivory-muted' : 'text-ink-soft';

  const sheetDims =
    template.orientation === 'landscape'
      ? isModal
        ? 'w-[90%] max-w-[440px] aspect-[16/10]'
        : isCompact
          ? 'w-[84%] aspect-[16/10]'
          : 'w-[78%] max-w-[420px] aspect-[16/10]'
      : isModal
        ? 'w-[68%] max-w-[300px] aspect-[3/4]'
        : isCompact
          ? 'w-[62%] aspect-[3/4]'
          : 'w-[54%] max-w-[260px] aspect-[3/4]';

  const titleClass = isModal
    ? 'font-serif text-[26px] sm:text-[30px] leading-[1.06]'
    : isCompact
      ? 'font-serif text-[16px] leading-[1.08]'
      : 'font-serif text-[22px] sm:text-[26px] leading-[1.06]';

  const microClass = isModal
    ? 'text-[10.5px] tracking-[0.09em]'
    : isCompact
      ? 'text-[9.5px] tracking-[0.06em]'
      : 'text-[10px] tracking-[0.08em]';

  const sheetPad = isModal ? 'p-6 sm:p-7' : isCompact ? 'p-3.5' : 'p-5 sm:p-6';

  return (
    <div
      className={`relative w-full h-full ${matBg} flex items-center justify-center overflow-hidden select-none p-4`}
      aria-hidden="true"
    >
      <div
        className={`${sheetDims} ${paperClass} shadow-[0_14px_30px_-16px_rgba(20,19,17,0.22)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:shadow-[0_20px_38px_-18px_rgba(20,19,17,0.28)] flex flex-col justify-between ${sheetPad} overflow-hidden`}
      >
        {/* Top folio header */}
        <div className={`flex items-center justify-between gap-2 ${microClass} uppercase ${mutedText} tabular-nums`}>
          <span>{template.number}</span>
          {!isCompact && (
            <span className="truncate">{template.orientation === 'landscape' ? 'Landscape' : 'Portrait'}</span>
          )}
        </div>

        {/* Distinct architectural specimen per template */}
        {template.variant === 'strategy' && (
          <div className="my-auto grid grid-cols-12 gap-3 items-end">
            <div className="col-span-7 space-y-2.5">
              <div className={titleClass}>
                Brand
                <br />
                Strategy
              </div>
              <div className={`h-px w-10 ${lineStrong}`} />
              <div className="space-y-1.5">
                <div className={`h-[2px] w-full ${lineSoft}`} />
                <div className={`h-[2px] w-4/5 ${lineSoft}`} />
              </div>
            </div>
            <div className={`col-span-5 aspect-[4/5] ${accentSoft} border ${borderSubtle} flex items-end p-2`}>
              {!isCompact && <span className={`${microClass} ${mutedText}`}>Pillars</span>}
            </div>
          </div>
        )}

        {template.variant === 'typography' && (
          <div className="my-auto flex flex-col items-center text-center gap-3">
            <div className={`font-serif leading-none tracking-tight ${isModal ? 'text-[58px]' : 'text-[38px]'}`}>
              Aa
            </div>
            <div className={`w-full h-px ${lineSoft}`} />
            <div className="grid grid-cols-2 gap-2 w-full">
              <div className={`border ${borderSubtle} py-2 ${microClass}`}>Primary</div>
              <div className={`border ${borderSubtle} py-2 ${microClass} ${accentSoft}`}>Clear space</div>
            </div>
          </div>
        )}

        {template.variant === 'palette' && (
          <div className="my-auto space-y-3">
            <div className={titleClass}>Palette &amp; Type</div>
            <div className="grid grid-cols-2 gap-2">
              <div className="aspect-[4/3] bg-ivory border border-hairline" />
              <div className="aspect-[4/3] bg-swatch-sand" />
              <div className="aspect-[4/3] bg-swatch-taupe" />
              <div className="aspect-[4/3] bg-ink" />
            </div>
          </div>
        )}

        {template.variant === 'social-grid' && (
          <div className="my-auto space-y-2.5">
            <div className="grid grid-cols-3 gap-2">
              <div className={`aspect-[4/5] ${accentSoft} border ${borderSubtle}`} />
              <div className="aspect-[4/5] bg-ink flex items-center justify-center text-ivory font-serif italic text-[12px]">
                01
              </div>
              <div className={`aspect-[4/5] ${accentSoft} border ${borderSubtle}`} />
              <div className="aspect-[4/5] bg-swatch-sand" />
              <div className={`aspect-[4/5] ${accentSoft} border ${borderSubtle}`} />
              <div className="aspect-[4/5] bg-charcoal" />
            </div>
            {!isCompact && <div className={`${microClass} ${mutedText}`}>Post &amp; Story Grid</div>}
          </div>
        )}

        {template.variant === 'welcome' && (
          <div className="my-auto space-y-3">
            <div className={titleClass}>
              Welcome
              <br />
              Guide
            </div>
            <div className={`h-px w-10 ${lineStrong}`} />
            <div className="space-y-1.5 pt-1">
              {['Kickoff', 'Process', 'Handoff'].map((step, idx) => (
                <div key={step} className={`flex justify-between items-center gap-2 ${microClass}`}>
                  <span className={mutedText}>{isCompact ? step : `0${idx + 1} ${step}`}</span>
                  <span className={`flex-1 max-w-[3.5rem] h-[2px] ${lineSoft}`} />
                </div>
              ))}
            </div>
          </div>
        )}

        {template.variant === 'proposal' && (
          <div className="my-auto grid grid-cols-12 gap-3.5 items-center">
            <div className="col-span-6 space-y-2.5">
              <div className={titleClass}>
                Project
                <br />
                Proposal
              </div>
              <div className={`h-[2px] w-14 ${lineSoft}`} />
            </div>
            <div className="col-span-6 space-y-2">
              <div className={`aspect-[4/3] ${accentSoft} border ${borderSubtle}`} />
              <div className="grid grid-cols-3 gap-1.5">
                <div className={`h-5 ${accentSoft}`} />
                <div className="h-5 bg-swatch-sand" />
                <div className="h-5 bg-ink" />
              </div>
            </div>
          </div>
        )}

        {template.variant === 'pricing' && (
          <div className="my-auto space-y-3">
            <div className={titleClass}>
              Services &amp;
              <br />
              Pricing
            </div>
            <div className={`border-t ${borderSubtle} pt-2 space-y-2`}>
              {['Core Suite', 'Advisory', 'Retainer'].map((tier, idx) => (
                <div
                  key={tier}
                  className={`flex items-center justify-between ${microClass} pb-1.5 border-b ${borderSubtle}`}
                >
                  <span>{tier}</span>
                  <span className="tabular-nums opacity-70">0{idx + 1}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {template.variant === 'checklist' && (
          <div className="my-auto space-y-3">
            <div className={titleClass}>
              Onboarding
              <br />
              Checklist
            </div>
            <div className="space-y-2 pt-1">
              {[true, true, false, false].map((done, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span
                    className={`w-2.5 h-2.5 border ${
                      done ? 'bg-ink border-ink' : 'border-border-strong'
                    } shrink-0`}
                  />
                  <div className={`h-[2px] flex-1 ${lineSoft}`} />
                </div>
              ))}
            </div>
          </div>
        )}

        {template.variant === 'offboarding' && (
          <div className={`my-auto flex flex-col justify-center space-y-3 border-y py-4 ${borderSubtle}`}>
            <div className={titleClass}>
              Project
              <br />
              Handoff
            </div>
            <div className={`h-[2px] w-full ${lineSoft}`} />
            <div className={`h-[2px] w-2/3 ${lineSoft}`} />
          </div>
        )}

        {template.variant === 'capabilities' && (
          <div className="my-auto grid grid-cols-12 gap-3.5 items-center">
            <div className="col-span-7 space-y-2.5">
              <div className={titleClass}>
                Studio
                <br />
                Capabilities
              </div>
              <div className={`h-px w-10 ${lineStrong}`} />
            </div>
            <div className="col-span-5 space-y-2">
              <div className={`aspect-[4/3] border ${borderSubtle} ${accentSoft}`} />
              <div className={`aspect-[4/3] border ${borderSubtle}`} />
            </div>
          </div>
        )}

        {template.variant === 'pitch' && (
          <div className="my-auto space-y-3">
            <div className="flex items-baseline justify-between">
              <div className={titleClass}>Pitch Deck</div>
            </div>
            <div className={`h-px w-full ${lineSoft}`} />
            <div className={`grid grid-cols-4 gap-2 items-end pt-2 ${isModal ? 'h-20' : 'h-12'}`}>
              <div className={`h-1/3 ${accentSoft}`} />
              <div className="h-1/2 bg-swatch-sand" />
              <div className="h-3/4 bg-swatch-taupe" />
              <div className="h-full bg-ink" />
            </div>
          </div>
        )}

        {template.variant === 'case-study' && (
          <div className="my-auto space-y-3">
            <div className={`w-full aspect-[16/9] ${accentSoft} border ${borderSubtle}`} />
            <div className={titleClass}>Case Study</div>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1.5">
                <div className={`h-[2px] w-full ${lineSoft}`} />
                <div className={`h-[2px] w-4/5 ${lineSoft}`} />
              </div>
              <div className="space-y-1.5">
                <div className={`h-[2px] w-full ${lineSoft}`} />
                <div className={`h-[2px] w-3/4 ${lineSoft}`} />
              </div>
            </div>
          </div>
        )}

        {template.variant === 'discovery' && (
          <div className="my-auto space-y-3">
            <div className={titleClass}>
              Discovery
              <br />
              Brief
            </div>
            <div className="space-y-2.5 pt-1">
              {['Objective', 'Timeline', 'Scope'].map((lbl) => (
                <div key={lbl} className="space-y-1">
                  <div className={`${microClass} ${mutedText}`}>{lbl}</div>
                  <div className={`h-px w-full ${lineSoft}`} />
                </div>
              ))}
            </div>
          </div>
        )}

        {template.variant === 'invoice' && (
          <div className="my-auto space-y-3">
            <div className="flex items-end justify-between gap-2">
              <div className={titleClass}>Invoice</div>
              {!isCompact && <div className={`${microClass} ${mutedText}`}>Summary</div>}
            </div>
            <div className={`border-t ${borderSubtle} pt-2 space-y-2`}>
              {['Line item', 'Tax', 'Terms'].map((label) => (
                <div key={label} className={`flex justify-between items-center gap-3 ${microClass}`}>
                  <span className={mutedText}>{label}</span>
                  <div className={`h-[2px] w-8 ${lineStrong}`} />
                </div>
              ))}
            </div>
            <div className={`border-t ${borderSubtle} pt-2 flex justify-between ${microClass}`}>
              <span>Total</span>
              <span className={mutedText}>Due date</span>
            </div>
          </div>
        )}

        {template.variant === 'quote' && (
          <div className="my-auto space-y-3">
            <div className={titleClass}>Estimate</div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className={`h-2.5 ${accentSoft}`} />
              <div className={`h-2.5 ${accentSoft}`} />
              <div className="h-2.5 bg-ink" />
            </div>
            <div className="space-y-1.5 pt-1">
              <div className={`h-[2px] w-full ${lineSoft}`} />
              <div className={`h-[2px] w-full ${lineSoft}`} />
              <div className={`h-[2px] w-3/4 ${lineSoft}`} />
            </div>
          </div>
        )}

        {template.variant === 'sow' && (
          <div className="my-auto space-y-3">
            <div className={titleClass}>
              Statement
              <br />
              of Work
            </div>
            <div className="space-y-2 pt-1">
              <div className={`h-[2px] w-1/3 ${lineStrong}`} />
              <div className={`h-[2px] w-full ${lineSoft}`} />
              <div className={`h-[2px] w-11/12 ${lineSoft}`} />
              <div className={`h-[2px] w-2/5 ${lineStrong} mt-2`} />
              <div className={`h-[2px] w-full ${lineSoft}`} />
            </div>
          </div>
        )}

        {template.variant === 'calendar' && (
          <div className="my-auto space-y-3">
            <div className={titleClass}>Launch Calendar</div>
            <div className="grid grid-cols-7 gap-1.5">
              {Array.from({ length: 14 }).map((_, i) => (
                <div
                  key={i}
                  className={`aspect-square border ${borderSubtle} ${
                    i === 3 || i === 9 ? 'bg-ink' : i === 6 ? 'bg-swatch-sand' : accentSoft
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {template.variant === 'letterhead' && (
          <div className="my-auto flex flex-col justify-between gap-4 py-2">
            <div className="space-y-1.5 text-center">
              <div className={`font-serif tracking-[0.12em] uppercase ${isModal ? 'text-[14px]' : 'text-[10.5px]'}`}>
                Sender Header
              </div>
              <div className={`h-px w-10 mx-auto ${lineSoft}`} />
            </div>
            <div className="space-y-2">
              <div className={`h-[2px] w-full ${lineSoft}`} />
              <div className={`h-[2px] w-full ${lineSoft}`} />
              <div className={`h-[2px] w-4/5 ${lineSoft}`} />
            </div>
            <div className={`font-serif italic ${mutedText} ${isModal ? 'text-[14px]' : 'text-[11px]'}`}>
              Signature block
            </div>
          </div>
        )}

        {template.variant === 'email' && (
          <div className="my-auto space-y-3">
            <div className={`border-b ${borderSubtle} pb-1.5 ${microClass} ${mutedText}`}>
              Welcome Sequence
            </div>
            <div className={titleClass}>
              A clear
              <br />
              introduction
            </div>
            <div className="space-y-1.5 pt-1">
              <div className={`h-[2px] w-full ${lineSoft}`} />
              <div className={`h-[2px] w-10/12 ${lineSoft}`} />
              <div className={`h-[2px] w-3/4 ${lineSoft}`} />
            </div>
          </div>
        )}

        {template.variant === 'media-kit' && (
          <div className="my-auto space-y-3">
            <div className={titleClass}>
              Editorial
              <br />
              Media Kit
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className={`aspect-[4/3] border ${borderSubtle} ${accentSoft}`} />
              <div className={`aspect-[4/3] border ${borderSubtle}`} />
            </div>
          </div>
        )}

        {template.variant === 'launch' && (
          <div className="my-auto space-y-3">
            <div className={titleClass}>
              Launch
              <br />
              Planner
            </div>
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {['Prep', 'Launch', 'Review'].map((phase, i) => (
                <div key={phase} className={`border ${borderSubtle} p-1.5 space-y-1.5`}>
                  <div className={`${microClass} ${mutedText} truncate`}>{phase}</div>
                  <div className={`h-[2px] w-full ${i === 1 ? lineStrong : lineSoft}`} />
                </div>
              ))}
            </div>
          </div>
        )}

        {template.variant === 'review' && (
          <div className="my-auto grid grid-cols-12 gap-3 items-center">
            <div className="col-span-5 space-y-1.5">
              <div className={titleClass}>
                Quarterly
                <br />
                Review
              </div>
            </div>
            <div className="col-span-7 grid grid-cols-2 gap-2">
              <div className={`border ${borderSubtle} p-2.5 ${accentSoft}`}>
                <div className={`${microClass} ${mutedText}`}>Outcomes</div>
                <div className={`h-[2px] w-full mt-2 ${lineSoft}`} />
              </div>
              <div className={`border ${borderSubtle} p-2.5`}>
                <div className={`${microClass} ${mutedText}`}>Priorities</div>
                <div className={`h-[2px] w-full mt-2 ${lineSoft}`} />
              </div>
            </div>
          </div>
        )}

        {/* Bottom baseline */}
        <div className={`flex items-center justify-between gap-2 border-t ${borderSubtle} pt-2 ${microClass} ${mutedText}`}>
          <span className="truncate">{isCompact ? 'Illustrative' : template.category}</span>
          <span className="shrink-0">Canva</span>
        </div>
      </div>
    </div>
  );
}
