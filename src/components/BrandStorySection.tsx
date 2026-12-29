import { MEDIA } from '../data/templates';
import { useReveal } from '../hooks/useReveal';
import { EditorialPicture } from './EditorialPicture';

export function BrandStorySection() {
  const { ref: storyRef, revealed: storyRevealed } = useReveal<HTMLDivElement>();
  const { ref: lookbookRef, revealed: lookbookRevealed } = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-ivory py-20 md:py-28 lg:py-32 scroll-mt-20"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 md:px-10 space-y-20 md:space-y-24">
        {/* Story Split */}
        <div
          ref={storyRef}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start reveal ${
            storyRevealed ? 'is-revealed' : ''
          }`}
        >
          <div className="lg:col-span-5 aspect-[3/4] bg-linen overflow-hidden">
            <EditorialPicture
              asset={MEDIA.atelierPortrait}
              fallbackLabel="NovaTemplates Studio"
              className="object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
            />
          </div>

          <div className="lg:col-span-7 lg:pt-8 lg:pl-6 space-y-7">
            <p className="text-[12px] text-ink-soft tracking-[0.04em]">
              About NovaTemplates
            </p>
            <h2
              id="about-heading"
              className="font-serif text-[clamp(2.2rem,3.9vw,3.4rem)] leading-[1.06] font-medium text-ink"
            >
              Clarity builds credibility before a word is read.
            </h2>

            <div className="space-y-5 text-[15.5px] leading-[1.78] text-ink-muted max-w-[58ch]">
              <p>
                Independent founders lose hours stitching together mismatched decks, ad-hoc invoices, and improvised proposal PDFs. When every client document looks improvised, strong work can appear unfinished.
              </p>
              <p>
                NovaTemplates replaces that patchwork with a single editorial system built directly in Canva. Each layout relies on disciplined margins, legible typography, and neutral foundations you can adapt to your own brand in minutes.
              </p>
              <p className="text-ink">
                Less time formatting routine documents leaves more focus for the clients, products, and ideas that actually build your business.
              </p>
            </div>

            <div className="pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-6 text-[13.5px]">
              <div>
                <p className="text-ink-soft mb-1">Platform</p>
                <p className="text-ink">Editable in Canva + companion guides</p>
              </div>
              <div>
                <p className="text-ink-soft mb-1">Audience</p>
                <p className="text-ink">Founders &amp; studios worldwide</p>
              </div>
              <div>
                <p className="text-ink-soft mb-1">Approach</p>
                <p className="text-ink">Consistent structure over clutter</p>
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric editorial mood & material lookbook */}
        <div
          ref={lookbookRef}
          className={`pt-10 border-t border-hairline space-y-4 reveal reveal-delay-1 ${
            lookbookRevealed ? 'is-revealed' : ''
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
            <figure className="md:col-span-7 space-y-3">
              <div className="aspect-[4/3] bg-linen overflow-hidden">
                <EditorialPicture
                  asset={MEDIA.workspaceObjects}
                  className="object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
                />
              </div>
              <figcaption className="text-[12.5px] text-ink-soft">
                Designed for browser-based editing and clean print export.
              </figcaption>
            </figure>

            <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-6 md:gap-8">
              <figure className="space-y-3">
                <div className="aspect-[16/10] bg-linen overflow-hidden">
                  <EditorialPicture
                    asset={MEDIA.materialSwatches}
                    className="object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="text-[12.5px] text-ink-soft">
                  Neutral foundations adaptable to any brand palette.
                </figcaption>
              </figure>

              <figure className="space-y-3">
                <div className="aspect-[16/10] bg-linen overflow-hidden">
                  <EditorialPicture
                    asset={MEDIA.archivalFolios}
                    className="object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="text-[12.5px] text-ink-soft">
                  Organized across proposals, invoices, decks, and guides.
                </figcaption>
              </figure>
            </div>
          </div>
          <p className="text-[12px] text-ink-soft pt-1">
            Studio photography shown above represents brand direction and materials rather than printed template copies.
          </p>
        </div>
      </div>
    </section>
  );
}
