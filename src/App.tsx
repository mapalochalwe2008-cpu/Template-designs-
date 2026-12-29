import { useCallback, useEffect, useState } from 'react';
import {
  HERO_VIDEO_URL,
  TEMPLATES,
  type BusinessTemplate,
  type TemplateCategory,
} from './data/templates';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Header } from './components/Header';
import { HeroFilm } from './components/HeroFilm';
import { BrandIntroSection } from './components/BrandIntroSection';
import { StarterPackSection } from './components/StarterPackSection';
import { TemplateShowcase } from './components/TemplateShowcase';
import { BrandStorySection } from './components/BrandStorySection';
import { BenefitsSection } from './components/BenefitsSection';
import { FaqSection } from './components/FaqSection';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';
import { TemplateModal } from './components/TemplateModal';
import { SelectionDrawer } from './components/SelectionDrawer';
import { PolicyModal, type PolicyTopic } from './components/PolicyModal';

const STORAGE_KEYS = {
  packSaved: 'novatemplates_pack_saved',
  notifyEmail: 'novatemplates_notify_email',
};

const DEFAULT_TITLE = 'NovaTemplates — Canva Business Templates & Editorial Guides';

const SECTION_IDS = ['home', 'shop', 'templates', 'about', 'faq', 'newsletter'];

function getInitialActiveSection(): string {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace(/^#/, '');
  if (hash === 'templates') return 'shop';
  if (hash === 'home' || hash === 'shop' || hash === 'about' || hash === 'faq') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [activeSection, setActiveSection] = useState(getInitialActiveSection);
  const [isPackSaved, setIsPackSaved] = useLocalStorage<boolean>(STORAGE_KEYS.packSaved, false);
  const [notifyEmail, setNotifyEmail] = useLocalStorage<string | null>(STORAGE_KEYS.notifyEmail, null);

  const [selectedTemplate, setSelectedTemplate] = useState<BusinessTemplate | null>(null);
  const [catalogCategory, setCatalogCategory] = useState<'All' | TemplateCategory>('All');
  const [isPackModalOpen, setIsPackModalOpen] = useState(false);
  const [packFocusGuide, setPackFocusGuide] = useState<'Quick-Start Guide' | 'Brand Guide' | null>(null);
  const [isSelectionOpen, setIsSelectionOpen] = useState(false);
  const [policyTopic, setPolicyTopic] = useState<PolicyTopic | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const clearHash = useCallback(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  // Configure canonical & og:url dynamically to match the active host
  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  // Keep browser tab title informative when inspecting templates or the full pack
  useEffect(() => {
    if (selectedTemplate) {
      document.title = `${selectedTemplate.title} — NovaTemplates`;
    } else if (isPackModalOpen) {
      document.title = 'Business Starter Pack — NovaTemplates';
    } else {
      document.title = DEFAULT_TITLE;
    }
  }, [selectedTemplate, isPackModalOpen]);

  // Support deep links (#pack, #template/<id>, and section hashes) on load and hashchange
  useEffect(() => {
    const applyHash = (initialLoad: boolean) => {
      const rawHash = window.location.hash.replace(/^#/, '');
      if (!rawHash) return;

      if (rawHash === 'pack') {
        setSelectedTemplate(null);
        setPackFocusGuide(null);
        setIsPackModalOpen(true);
        setActiveSection('shop');
        return;
      }

      if (rawHash.startsWith('template/')) {
        const templateId = rawHash.slice('template/'.length);
        const match = TEMPLATES.find((t) => t.id === templateId);
        if (match) {
          setIsPackModalOpen(false);
          setPackFocusGuide(null);
          setSelectedTemplate(match);
          setActiveSection('shop');
        }
        return;
      }

      if (SECTION_IDS.includes(rawHash)) {
        setActiveSection(rawHash === 'templates' ? 'shop' : rawHash);
        if (initialLoad) {
          window.requestAnimationFrame(() => {
            document.getElementById(rawHash)?.scrollIntoView({ behavior: 'auto', block: 'start' });
          });
        }
      }
    };

    applyHash(true);
    const onHashChange = () => applyHash(false);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Track active navigation section while scrolling — includes #templates mapped to "shop"
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = visible[0]?.target.id;
        if (topId && topId !== 'newsletter') {
          setActiveSection(topId === 'templates' ? 'shop' : topId);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.05, 0.25, 0.5] },
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const scrollToSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId === 'templates' ? 'shop' : sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  }, []);

  const handleSelectCategoryFromPack = useCallback(
    (category: TemplateCategory) => {
      setCatalogCategory(category);
      scrollToSection('templates');
    },
    [scrollToSection],
  );

  const scrollToTop = useCallback(() => {
    setActiveSection('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    clearHash();
  }, [clearHash]);

  const handleTogglePack = useCallback(() => {
    setIsPackSaved((prev) => {
      const next = !prev;
      setToastMessage(next ? 'Business Starter Pack saved.' : 'Removed from selection.');
      return next;
    });
  }, [setIsPackSaved]);

  const handleSaveNotifyEmail = useCallback(
    (email: string) => {
      setNotifyEmail(email);
      setToastMessage('Email saved locally for launch notification.');
    },
    [setNotifyEmail],
  );

  const handleClearNotifyEmail = useCallback(() => {
    setNotifyEmail(null);
    setToastMessage('Saved email removed.');
  }, [setNotifyEmail]);

  const openPackModal = useCallback((guide?: 'Quick-Start Guide' | 'Brand Guide') => {
    const validGuide =
      guide === 'Quick-Start Guide' || guide === 'Brand Guide' ? guide : null;
    setSelectedTemplate(null);
    setPackFocusGuide(validGuide);
    setIsPackModalOpen(true);
    window.history.replaceState(null, '', '#pack');
  }, []);

  const openTemplateModal = useCallback((template: BusinessTemplate) => {
    setIsPackModalOpen(false);
    setPackFocusGuide(null);
    setSelectedTemplate(template);
    window.history.replaceState(null, '', `#template/${template.id}`);
  }, []);

  const closeTemplateModal = useCallback(() => {
    setSelectedTemplate(null);
    setIsPackModalOpen(false);
    setPackFocusGuide(null);
    const currentHash = window.location.hash.replace(/^#/, '');
    if (currentHash === 'pack' || currentHash.startsWith('template/')) {
      clearHash();
    }
  }, [clearHash]);

  const hasOverlayOpen =
    Boolean(selectedTemplate) || isPackModalOpen || isSelectionOpen || Boolean(policyTopic);

  return (
    <div className="min-h-screen bg-ivory text-ink flex flex-col">
      <div
        inert={hasOverlayOpen || undefined}
        aria-hidden={hasOverlayOpen || undefined}
        className="flex flex-col flex-1"
      >
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <Header
          isPackSaved={isPackSaved}
          activeSection={activeSection}
          onOpenSelection={() => setIsSelectionOpen(true)}
          onNavigate={scrollToSection}
        />

        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <HeroFilm
            videoUrl={HERO_VIDEO_URL}
            onShopClick={() => scrollToSection('shop')}
            onExploreTemplates={() => scrollToSection('templates')}
          />

          <BrandIntroSection />

          <StarterPackSection
            isPackSaved={isPackSaved}
            notifyEmail={notifyEmail}
            onTogglePack={handleTogglePack}
            onInspectPack={() => openPackModal()}
            onSelectCategory={handleSelectCategoryFromPack}
            onGoToLaunchNotice={() => scrollToSection('newsletter')}
          />

          <TemplateShowcase
            activeCategory={catalogCategory}
            onCategoryChange={setCatalogCategory}
            isPackSaved={isPackSaved}
            onTogglePack={handleTogglePack}
            onInspectPack={() => openPackModal()}
            onSelectTemplate={openTemplateModal}
          />

          <BrandStorySection />

          <BenefitsSection />

          <FaqSection />

          <NewsletterSection
            notifyEmail={notifyEmail}
            onSaveNotifyEmail={handleSaveNotifyEmail}
            onClearNotifyEmail={handleClearNotifyEmail}
          />
        </main>

        <Footer
          onNavigate={scrollToSection}
          onScrollTop={scrollToTop}
          onOpenSelection={() => setIsSelectionOpen(true)}
          onInspectPack={openPackModal}
          onOpenPolicy={(topic) => setPolicyTopic(topic)}
          notifyEmail={notifyEmail}
        />
      </div>

      <TemplateModal
        template={selectedTemplate}
        isPackModalOpen={isPackModalOpen}
        focusGuide={packFocusGuide}
        isPackSaved={isPackSaved}
        onClose={closeTemplateModal}
        onSelectTemplate={openTemplateModal}
        onTogglePack={handleTogglePack}
      />

      <SelectionDrawer
        isOpen={isSelectionOpen}
        isPackSaved={isPackSaved}
        onClose={() => setIsSelectionOpen(false)}
        onRemovePack={() => setIsPackSaved(false)}
        onInspectPack={() => openPackModal()}
        onGoToLaunchNotice={() => scrollToSection('newsletter')}
        notifyEmail={notifyEmail}
      />

      <PolicyModal
        topic={policyTopic}
        hasLocalData={Boolean(isPackSaved || notifyEmail)}
        onClearLocalData={() => {
          setIsPackSaved(false);
          setNotifyEmail(null);
          setToastMessage('Saved browser data cleared.');
        }}
        onClose={() => setPolicyTopic(null)}
      />

      {/* Viewport-safe ephemeral confirmation banner (hidden when an overlay shows inline feedback) */}
      {toastMessage && !hasOverlayOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] inset-x-4 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 z-[60] bg-ink text-ivory px-5 py-3 text-[13px] tracking-[0.02em] text-center sm:max-w-md shadow-md"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
