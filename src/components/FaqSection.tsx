import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/templates';
import { useReveal } from '../hooks/useReveal';

export function FaqSection() {
  const { ref, revealed } = useReveal<HTMLElement>();
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <section
      ref={ref}
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-ivory py-20 md:py-28 lg:py-32 scroll-mt-20"
    >
      <div
        className={`max-w-[1360px] mx-auto px-5 sm:px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 reveal ${
          revealed ? 'is-revealed' : ''
        }`}
      >
        <div className="lg:col-span-4 space-y-4">
          <h2
            id="faq-heading"
            className="font-serif text-[clamp(2.1rem,3.5vw,3.1rem)] leading-[1.08] font-medium text-ink"
          >
            Questions before you begin.
          </h2>
          <p className="text-[15px] leading-[1.68] text-ink-muted">
            Key details on Canva editing, companion guides, bundle availability, and licensing for your business.
          </p>
        </div>

        <div className="lg:col-span-8 border-t border-hairline divide-y divide-hairline">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            const triggerId = `${item.id}-trigger`;
            const panelId = `${item.id}-panel`;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-6 min-h-[44px] flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                  >
                    <span className="font-serif text-[22px] sm:text-[24px] md:text-[26px] font-medium leading-[1.22] text-ink group-hover:opacity-75 transition-opacity">
                      {item.question}
                    </span>
                    <span className="shrink-0 w-9 h-9 flex items-center justify-center text-ink-soft group-hover:text-ink transition-colors">
                      <Plus
                        className={`w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isOpen ? 'rotate-45 text-ink' : 'rotate-0'
                        }`}
                        strokeWidth={1.5}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  inert={!isOpen || undefined}
                  data-open={isOpen}
                  className="accordion-grid"
                >
                  <div className="accordion-inner">
                    <p className="pb-6 pr-6 md:pr-14 text-[15px] leading-[1.72] text-ink-muted max-w-[65ch]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
