import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  isPackSaved: boolean;
  activeSection: string;
  onOpenSelection: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'about', label: 'About' },
  { id: 'faq', label: 'FAQs' },
];

export function Header({
  isPackSaved,
  activeSection,
  onOpenSelection,
  onNavigate,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const navigatedRef = useRef(false);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
      rafId = 0;
    };
    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };
    updateScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Lock body scroll, trap focus, and support Escape & outside click when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    navigatedRef.current = false;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const toggleEl = toggleButtonRef.current;

    const getFocusable = () => {
      if (!mobileMenuRef.current) return [];
      const links = Array.from(
        mobileMenuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      return toggleEl ? [toggleEl, ...links] : links;
    };

    // Move focus to the first nav link when opened
    const firstLink = mobileMenuRef.current?.querySelector<HTMLElement>('a[href]');
    firstLink?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        return;
      }
      if (e.key === 'Tab') {
        const focusable = getFocusable();
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !headerRef.current?.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !headerRef.current?.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const handlePointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      if (!navigatedRef.current) {
        toggleEl?.focus();
      }
    };
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    if (mobileOpen) {
      navigatedRef.current = true;
    }
    setMobileOpen(false);
    onNavigate(id);
  };

  const overHero = !scrolled && !mobileOpen;

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        overHero
          ? 'bg-transparent text-ivory'
          : 'bg-ivory text-ink border-b border-hairline'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 min-[375px]:px-5 sm:px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-2 min-[375px]:gap-4 sm:gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#home"
          aria-label="NovaTemplates home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-serif text-[16px] min-[375px]:text-[18px] sm:text-[21px] lg:text-[23px] font-medium tracking-[0.11em] sm:tracking-[0.14em] whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
        >
          NOVATEMPLATES
        </a>

        {/* Zone 2: Minimal navigation links with animated underline indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-[13px] tracking-[0.04em]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`group relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current ${
                  overHero
                    ? isActive
                      ? 'text-ivory font-medium'
                      : 'text-ivory-soft hover:text-ivory'
                    : isActive
                      ? 'text-ink font-medium'
                      : 'text-ink-soft hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 bottom-1 h-px bg-current transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Bundle Selection trigger + mobile toggle */}
        <div className="flex items-center gap-1.5 min-[375px]:gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSelection}
            aria-label={`Open selection drawer, ${isPackSaved ? '1 bundle saved' : 'empty'}`}
            className={`px-3 sm:px-4 min-h-[44px] md:min-h-[40px] text-[12px] tracking-[0.04em] sm:tracking-[0.05em] whitespace-nowrap shrink-0 border transition-all duration-200 active:scale-[0.985] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current ${
              overHero
                ? 'border-ivory/65 text-ivory hover:bg-ivory hover:text-ink'
                : 'border-ink text-ink hover:bg-ink hover:text-ivory'
            }`}
          >
            {isPackSaved ? 'Saved' : 'Selection'}
            <span className="tabular-nums ml-1 sm:ml-1.5">({isPackSaved ? 1 : 0})</span>
          </button>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            className="md:hidden w-11 h-11 flex items-center justify-center -mr-2 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current"
          >
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Whisper-thin reading progress rule when scrolled */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-ink/35 transition-opacity duration-300 ${
          scrolled && !mobileOpen ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Mobile slide-down menu */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-x-0 top-16 bottom-0 bg-obsidian/45 md:hidden animate-backdrop-in"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <nav
            ref={mobileMenuRef}
            id="mobile-nav-panel"
            aria-label="Mobile navigation"
            className="relative md:hidden bg-ivory text-ink border-b border-hairline px-6 py-4 flex flex-col animate-nav-in"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`font-serif text-[26px] leading-tight py-3.5 border-b border-hairline last:border-b-0 flex items-center justify-between focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ivory ${
                    isActive ? 'text-ink' : 'text-ink-muted'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-[12px] font-sans tracking-[0.04em] text-ink-soft">Current</span>}
                </a>
              );
            })}
          </nav>
        </>
      )}
    </header>
  );
}
