import { useState, type FormEvent } from 'react';
import { useReveal } from '../hooks/useReveal';
import { validateEmail } from '../utils/validation';

interface NewsletterSectionProps {
  notifyEmail: string | null;
  onSaveNotifyEmail: (email: string) => void;
  onClearNotifyEmail: () => void;
}

export function NewsletterSection({
  notifyEmail,
  onSaveNotifyEmail,
  onClearNotifyEmail,
}: NewsletterSectionProps) {
  const { ref, revealed } = useReveal<HTMLElement>();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateEmail(email);
    if (!result.valid) {
      setError(result.error);
      return;
    }
    setError('');
    onSaveNotifyEmail(result.cleaned);
    setEmail('');
  };

  return (
    <section
      ref={ref}
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="bg-cream border-t border-hairline py-20 md:py-24 scroll-mt-20"
    >
      <div
        className={`max-w-[1360px] mx-auto px-5 sm:px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end reveal ${
          revealed ? 'is-revealed' : ''
        }`}
      >
        <div className="lg:col-span-6 space-y-4">
          <p className="text-[12px] tracking-[0.14em] uppercase text-ink-soft">
            Launch Dispatch
          </p>
          <h2
            id="newsletter-heading"
            className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] font-medium text-ink"
          >
            Be first to know when checkout opens.
          </h2>
          <p className="text-[15px] leading-[1.68] text-ink-muted max-w-lg">
            Receive a single notice when the Business Starter Pack opens with confirmed pricing, licensing, and delivery details. No frequent campaigns.
          </p>
        </div>

        <div className="lg:col-span-6 lg:max-w-lg lg:ml-auto w-full">
          {notifyEmail ? (
            <div
              aria-live="polite"
              className="border-t border-hairline pt-5 flex flex-wrap items-center justify-between gap-4"
            >
              <p className="text-[14.5px] text-ink break-all">
                Saved for launch: <span className="font-medium">{notifyEmail}</span>
              </p>
              <button
                type="button"
                onClick={onClearNotifyEmail}
                className="inline-flex items-center min-h-[44px] text-[12.5px] text-ink-soft underline underline-offset-4 hover:text-ink cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
              >
                Remove email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="launch-email" className="sr-only">
                  Email address for launch notification
                </label>
                <input
                  id="launch-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="name@example.com"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'launch-email-error' : 'launch-email-hint'}
                  className="flex-1 min-w-0 bg-paper border border-border-strong focus:border-ink px-4 min-h-[48px] text-[14.5px] text-ink placeholder:text-ink-soft focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="bg-ink text-ivory px-7 min-h-[48px] text-[13px] font-medium tracking-[0.05em] whitespace-nowrap hover:bg-charcoal active:scale-[0.985] transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                >
                  Notify me
                </button>
              </div>
              {error && (
                <p id="launch-email-error" role="alert" className="text-[12.5px] text-error">
                  {error}
                </p>
              )}
              <p id="launch-email-hint" className="text-[12px] text-ink-soft">
                Checkout is not yet open. Emails entered here are stored only in this browser until our mailing list launches.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
