import { useEffect, useRef, useState } from 'react';
import { Check, Trash2, X } from 'lucide-react';
import { getSupportMailto, STORE_CONFIG } from '../config/store';
import { POLICIES, TEMPLATES } from '../data/templates';
import { useFocusTrap } from '../hooks/useFocusTrap';

export type PolicyTopic = 'licensing' | 'privacy' | 'terms';

interface PolicyModalProps {
  topic: PolicyTopic | null;
  hasLocalData: boolean;
  onClearLocalData: () => void;
  onClose: () => void;
}

const TITLES: Record<PolicyTopic, string> = {
  licensing: 'Licensing Overview',
  privacy: 'Privacy Notice',
  terms: 'Store & Download Terms',
};

interface PolicyRow {
  label: string;
  body: string;
}

function getPolicyRows(topic: PolicyTopic): PolicyRow[] {
  const { business, delivery, policies } = STORE_CONFIG;

  if (topic === 'licensing') {
    return [
      {
        label: 'Permitted use',
        body: 'Customize the templates inside Canva for your own business operations, proposals, presentations, and client communications.',
      },
      {
        label: 'Restrictions',
        body: 'Reselling, sublicensing, or redistributing the blank editable Canva template files or share links is not permitted.',
      },
      {
        label: 'Bundle scope',
        body: `Applies to the complete Business Starter Pack (${TEMPLATES.length} templates plus Quick-Start Guide and Brand Guide).`,
      },
      {
        label: 'Formal terms',
        body: policies.lastUpdated
          ? `Full license agreement last updated ${policies.lastUpdated}.`
          : 'Complete licensing terms will be published before sales open.',
      },
    ];
  }

  if (topic === 'privacy') {
    return [
      {
        label: 'Local browser storage',
        body: 'Saving the Starter Pack or entering an email for launch notification stores that preference only in your browser localStorage.',
      },
      {
        label: 'External transmission',
        body:
          STORE_CONFIG.newsletter.mode === 'connected'
            ? 'Launch notification emails are submitted to our mailing list provider strictly to send launch updates.'
            : 'No personal data or payment details are transmitted to an external server before launch.',
      },
      {
        label: 'Your control',
        body: 'You can clear your saved selection and launch email at any time using the button below or directly inside this page.',
      },
      {
        label: 'Contact',
        body: business.supportEmail
          ? `Privacy inquiries: ${business.supportEmail}`
          : 'A dedicated support and privacy contact address will be published before launch.',
      },
    ];
  }

  return [
    {
      label: 'Release status',
      body: STORE_CONFIG.checkoutEnabled
        ? 'Checkout is live. Digital fulfillment details appear on your order confirmation.'
        : 'Online checkout and digital downloads are not active yet. No payment is collected today.',
    },
    {
      label: 'Pricing & delivery',
      body: delivery.fulfillmentMethod
        ? `Delivered via ${delivery.fulfillmentMethod}.`
        : 'Confirmed pricing, currency, taxes, and delivery workflows will be published before sales open.',
    },
    {
      label: 'Refunds & support',
      body:
        policies.refundWindowDays !== null
          ? `Refund window: ${policies.refundWindowDays} days from purchase, subject to final digital-goods terms.`
          : 'Refund and support terms will be finalized and published before checkout opens.',
    },
    {
      label: 'Operator',
      body: business.legalName
        ? [business.legalName, business.country].filter(Boolean).join(' · ')
        : 'Legal entity and operating details will be published prior to launch.',
    },
  ];
}

export function PolicyModal({
  topic,
  hasLocalData,
  onClearLocalData,
  onClose,
}: PolicyModalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [cleared, setCleared] = useState(false);

  useFocusTrap(ref, Boolean(topic), onClose);

  useEffect(() => {
    setCleared(false);
  }, [topic]);

  if (!topic) return null;

  const rows = getPolicyRows(topic);
  const supportMailto = getSupportMailto();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-obsidian/60 animate-backdrop-in"
      />
      <div
        ref={ref}
        className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto overscroll-contain bg-ivory text-ink border border-hairline p-6 sm:p-8 space-y-6 animate-modal-in"
      >
        <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
          <h2
            id="policy-modal-heading"
            className="font-serif text-[28px] sm:text-[32px] font-medium leading-tight"
          >
            {TITLES[topic]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy notice"
            className="w-10 h-10 -mr-2 -mt-1 flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <p className="text-[14.5px] leading-[1.68] text-ink-muted">
          {POLICIES[topic]}
        </p>

        <dl className="divide-y divide-hairline border-y border-hairline">
          {rows.map((row) => (
            <div
              key={row.label}
              className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 text-[13.5px]"
            >
              <dt className="sm:col-span-4 text-ink font-medium">{row.label}</dt>
              <dd className="sm:col-span-8 text-ink-muted leading-[1.6]">{row.body}</dd>
            </div>
          ))}
        </dl>

        {topic === 'privacy' && (hasLocalData || cleared) && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {cleared ? (
              <p
                aria-live="polite"
                className="inline-flex items-center gap-2 text-[13px] text-ink"
              >
                <Check className="w-4 h-4" strokeWidth={1.75} />
                <span>Saved selection and email cleared from this browser.</span>
              </p>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClearLocalData();
                  setCleared(true);
                }}
                className="inline-flex items-center gap-2 min-h-[44px] text-[13px] text-ink-soft hover:text-ink underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
              >
                <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Clear saved browser data</span>
              </button>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="border border-ink px-5 min-h-[44px] text-[13px] tracking-[0.04em] hover:bg-ink hover:text-ivory active:scale-[0.985] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
          >
            Close
          </button>

          {supportMailto && STORE_CONFIG.business.supportEmail && (
            <a
              href={supportMailto}
              className="text-[13px] text-ink-muted hover:text-ink underline underline-offset-4 min-h-[44px] inline-flex items-center"
            >
              {STORE_CONFIG.business.supportEmail}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
