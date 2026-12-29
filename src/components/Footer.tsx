import { ArrowUp } from 'lucide-react';
import { getSupportMailto, STORE_CONFIG } from '../config/store';
import { TEMPLATES } from '../data/templates';
import type { PolicyTopic } from './PolicyModal';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onScrollTop: () => void;
  onOpenSelection: () => void;
  onInspectPack: (guide?: 'Quick-Start Guide' | 'Brand Guide') => void;
  onOpenPolicy: (topic: PolicyTopic) => void;
  notifyEmail: string | null;
}

export function Footer({
  onNavigate,
  onScrollTop,
  onOpenSelection,
  onInspectPack,
  onOpenPolicy,
  notifyEmail,
}: FooterProps) {
  const supportMailto = getSupportMailto();
  const legalName = STORE_CONFIG.business.legalName ?? 'NovaTemplates';

  return (
    <footer className="bg-ink text-ivory">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 md:px-10 pt-16 sm:pt-20 md:pt-24 pb-10 sm:pb-12">
        {/* Campaign Echo Header Row */}
        <div className="pb-12 sm:pb-14 border-b border-ivory/15 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-ivory/50" aria-hidden="true" />
              <span className="text-[12px] tracking-[0.14em] uppercase text-ivory-muted">
                Canva Business Systems
              </span>
            </div>
            <p className="font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-normal text-ivory">
              Make room for your next big idea.
            </p>
          </div>

          <button
            type="button"
            onClick={onScrollTop}
            aria-label="Back to top"
            className="group self-start md:self-end inline-flex items-center gap-2 min-h-[44px] px-4 border border-ivory/35 text-[12px] tracking-[0.06em] uppercase text-ivory-soft hover:text-ivory hover:border-ivory active:scale-[0.985] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            <span>Back to top</span>
            <ArrowUp
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </button>
        </div>

        {/* Main Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 md:gap-12 py-12 sm:py-16 border-b border-ivory/15">
          {/* Brand Summary */}
          <div className="sm:col-span-2 md:col-span-5 space-y-4">
            <a
              href="#home"
              aria-label="NovaTemplates home"
              onClick={(e) => {
                e.preventDefault();
                onScrollTop();
              }}
              className="inline-block font-serif text-[26px] tracking-[0.14em] text-ivory focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              NOVATEMPLATES
            </a>
            <p className="text-[14.5px] leading-[1.68] text-ivory-muted max-w-sm">
              Editable Canva business templates and companion guides built for modern founders and studios worldwide.
            </p>
            {supportMailto && STORE_CONFIG.business.supportEmail && (
              <a
                href={supportMailto}
                className="inline-flex items-center min-h-[40px] text-[13.5px] text-ivory-soft hover:text-ivory hover:underline underline-offset-4 transition-colors"
              >
                {STORE_CONFIG.business.supportEmail}
              </a>
            )}
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation" className="md:col-span-2 space-y-3">
            <h3 className="text-[12px] font-medium tracking-[0.08em] uppercase text-ivory-muted">
              Navigate
            </h3>
            <ul className="space-y-0.5 text-[14px] text-ivory-soft">
              {[
                { id: 'home', label: 'Home' },
                { id: 'shop', label: 'Shop' },
                { id: 'templates', label: `${TEMPLATES.length} Templates` },
                { id: 'about', label: 'About' },
                { id: 'faq', label: 'FAQs' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      if (link.id === 'home') {
                        onScrollTop();
                      } else {
                        onNavigate(link.id);
                      }
                    }}
                    className="inline-flex items-center min-h-[44px] md:min-h-[38px] hover:text-ivory hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Collection (each item routes cleanly to its target) */}
          <nav aria-label="Collection links" className="md:col-span-2 space-y-3">
            <h3 className="text-[12px] font-medium tracking-[0.08em] uppercase text-ivory-muted">
              Collection
            </h3>
            <ul className="space-y-0.5 text-[14px] text-ivory-soft">
              <li>
                <button
                  type="button"
                  onClick={() => onInspectPack()}
                  className="inline-flex items-center min-h-[44px] md:min-h-[38px] hover:text-ivory hover:underline underline-offset-4 transition-colors cursor-pointer text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                >
                  Business Starter Pack
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onInspectPack('Quick-Start Guide')}
                  className="inline-flex items-center min-h-[44px] md:min-h-[38px] hover:text-ivory hover:underline underline-offset-4 transition-colors cursor-pointer text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                >
                  Quick-Start Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onInspectPack('Brand Guide')}
                  className="inline-flex items-center min-h-[44px] md:min-h-[38px] hover:text-ivory hover:underline underline-offset-4 transition-colors cursor-pointer text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                >
                  Brand Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSelection}
                  className="inline-flex items-center min-h-[44px] md:min-h-[38px] hover:text-ivory hover:underline underline-offset-4 transition-colors cursor-pointer text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                >
                  Saved Selection
                </button>
              </li>
            </ul>
          </nav>

          {/* Release Status (points to single Launch Dispatch form above) */}
          <div className="sm:col-span-2 md:col-span-3 space-y-3.5">
            <h3 className="text-[12px] font-medium tracking-[0.08em] uppercase text-ivory-muted">
              Release Status
            </h3>
            <p className="text-[13.5px] leading-[1.62] text-ivory-muted">
              {STORE_CONFIG.checkoutEnabled
                ? 'Orders and digital downloads are open for the Business Starter Pack.'
                : 'Checkout and digital downloads are not active yet. Pricing, licensing, and delivery details will be confirmed at launch.'}
            </p>
            {notifyEmail ? (
              <p
                aria-live="polite"
                className="text-[13px] text-ivory border-t border-ivory/20 pt-3.5 break-all"
              >
                Launch notice saved: <span className="font-medium">{notifyEmail}</span>
              </p>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('newsletter')}
                className="inline-flex items-center min-h-[44px] md:min-h-[38px] text-[13px] text-ivory border-b border-ivory/50 hover:border-ivory transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                Join launch notification
              </button>
            )}
          </div>
        </div>

        {/* Bottom Legal Baseline */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[12.5px] text-ivory-muted">
          <p>© {new Date().getFullYear()} {legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <button
              type="button"
              onClick={() => onOpenPolicy('licensing')}
              className="inline-flex items-center min-h-[44px] md:min-h-[36px] hover:text-ivory hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              Licensing
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="inline-flex items-center min-h-[44px] md:min-h-[36px] hover:text-ivory hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('terms')}
              className="inline-flex items-center min-h-[44px] md:min-h-[36px] hover:text-ivory hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
