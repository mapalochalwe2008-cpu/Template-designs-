import { BENEFITS } from '../data/templates';
import { useReveal } from '../hooks/useReveal';

const DELAY_CLASSES = ['', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3'];

export function BenefitsSection() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      aria-labelledby="benefits-heading"
      className="bg-cream border-y border-hairline py-20 md:py-28"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 md:px-10">
        <div
          className={`max-w-xl pb-12 md:pb-14 reveal ${
            revealed ? 'is-revealed' : ''
          }`}
        >
          <h2
            id="benefits-heading"
            className="font-serif text-[clamp(2.1rem,3.5vw,3.1rem)] leading-[1.08] font-medium text-ink"
          >
            Built to elevate how your business presents itself.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 border-t border-hairline pt-10 md:pt-12">
          {BENEFITS.map((benefit, idx) => (
            <div
              key={benefit.index}
              className={`space-y-3.5 reveal ${DELAY_CLASSES[idx % DELAY_CLASSES.length]} ${
                revealed ? 'is-revealed' : ''
              }`}
            >
              <span className="block text-[12px] text-ink-soft tabular-nums">
                {benefit.index}
              </span>
              <h3 className="font-serif text-[25px] font-medium leading-[1.18] text-ink">
                {benefit.title}
              </h3>
              <p className="text-[14.5px] leading-[1.68] text-ink-muted">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
