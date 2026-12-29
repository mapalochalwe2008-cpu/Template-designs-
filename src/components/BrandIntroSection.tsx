import { useReveal } from '../hooks/useReveal';
import { TEMPLATES } from '../data/templates';

export function BrandIntroSection() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      aria-labelledby="intro-heading"
      className="bg-ivory border-b border-hairline py-20 md:py-24"
    >
      <div
        className={`max-w-[1360px] mx-auto px-5 sm:px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end reveal ${
          revealed ? 'is-revealed' : ''
        }`}
      >
        <div className="lg:col-span-8 space-y-4">
          <p className="text-[12px] tracking-[0.14em] uppercase text-ink-soft">
            NovaTemplates Studio
          </p>
          <h2
            id="intro-heading"
            className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.09] font-normal text-ink max-w-3xl"
          >
            Editorial discipline for every document a modern business sends.
          </h2>
        </div>

        <div className="lg:col-span-4 space-y-3 text-[15px] leading-[1.68] text-ink-muted">
          <p>
            A unified library of {TEMPLATES.length} Canva templates and two companion guides—built so independent founders can look established from their first proposal to their quarterly review.
          </p>
        </div>
      </div>
    </section>
  );
}
