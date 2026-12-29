import { formatBundlePrice, STORE_CONFIG } from '../config/store';

/**
 * Replaceable Hero Film Configuration
 * Add direct HTTPS URLs for WebM (smaller, faster) and/or MP4 fallback to activate
 * the full-screen looping hero film. Leave empty to display the optimized studio still.
 */
export const HERO_VIDEO_SOURCES: { webm?: string; mp4?: string } = {
  webm: '',
  mp4: '/media/novatemplates-hero-film.mp4',
};
export const HERO_VIDEO_URL = HERO_VIDEO_SOURCES.webm || HERO_VIDEO_SOURCES.mp4 || '';

export interface EditorialAsset {
  jpg: string;
  webp: string;
  width: number;
  height: number;
  alt: string;
}

export const MEDIA = {
  heroStudio: {
    jpg: '/src/assets/images/nt_hero_studio_clean_v2.jpg',
    webp: '/src/assets/images/nt_hero_studio_clean_v2.webp',
    width: 1280,
    height: 720,
    alt: 'Minimalist travertine studio desk in natural morning sunlight beside a tall window, with a smooth unbranded silver laptop, blank cotton paper stack, linen notebook, and brass pen',
  },
  packStillLife: {
    jpg: '/src/assets/images/nt_pack_stilllife_clean_1798419026119.jpg',
    webp: '/src/assets/images/nt_pack_stilllife_clean_1798419026119.webp',
    width: 1200,
    height: 896,
    alt: 'Decorative studio still life of blank cotton paper sheets, sand-colored linen folio, archival envelope with brass clip, and plaster block on travertine',
  },
  materialSwatches: {
    jpg: '/src/assets/images/nt_material_swatches_clean_1798419025702.jpg',
    webp: '/src/assets/images/nt_material_swatches_clean_1798419025702.webp',
    width: 1200,
    height: 896,
    alt: 'Neutral paper swatches in ivory, bone, taupe, and charcoal arranged with Belgian linen and travertine stone',
  },
  workspaceObjects: {
    jpg: '/src/assets/images/nt_workspace_objects_clean_1798419026783.jpg',
    webp: '/src/assets/images/nt_workspace_objects_clean_1798419026783.webp',
    width: 1200,
    height: 896,
    alt: 'Pale oak worktable in natural window light with a closed silver tablet, open blank sketchbook, espresso cup, and mechanical pencil',
  },
  archivalFolios: {
    jpg: '/src/assets/images/nt_archival_folios_clean_1798419027493.jpg',
    webp: '/src/assets/images/nt_archival_folios_clean_1798419027493.webp',
    width: 1200,
    height: 896,
    alt: 'Matte charcoal archival portfolio box beside blank ivory stationery and envelopes tied with linen twine on limestone',
  },
  atelierPortrait: {
    jpg: '/src/assets/images/nt_atelier_portrait_clean_1798419027428.jpg',
    webp: '/src/assets/images/nt_atelier_portrait_clean_1798419027428.webp',
    width: 896,
    height: 1200,
    alt: 'Quiet sunlit design studio corner with a ceramic vessel holding a dried olive branch, unmarked cloth-bound books, linen swatches, and a brass ruler',
  },
} satisfies Record<string, EditorialAsset>;

export type TemplateCategory =
  | 'Brand & Identity'
  | 'Client Experience'
  | 'Sales & Pitch'
  | 'Operations & Finance'
  | 'Marketing & Launch';

export type MockupVariant =
  | 'strategy'
  | 'palette'
  | 'typography'
  | 'social-grid'
  | 'welcome'
  | 'proposal'
  | 'pricing'
  | 'checklist'
  | 'offboarding'
  | 'capabilities'
  | 'pitch'
  | 'case-study'
  | 'discovery'
  | 'invoice'
  | 'quote'
  | 'sow'
  | 'calendar'
  | 'letterhead'
  | 'email'
  | 'media-kit'
  | 'launch'
  | 'review';

export interface BusinessTemplate {
  id: string;
  number: string;
  title: string;
  category: TemplateCategory;
  shortDesc: string;
  longDesc: string;
  format: string;
  dimensions: string;
  orientation: 'portrait' | 'landscape';
  variant: MockupVariant;
  tone: 'ivory' | 'cream' | 'linen' | 'charcoal';
  includes: string[];
  idealFor: string;
  featured?: boolean;
  /** Optional genuine Canva screenshot override; falls back to illustrative layout preview */
  previewImage?: EditorialAsset;
}

export const CATEGORIES: Array<'All' | TemplateCategory> = [
  'All',
  'Brand & Identity',
  'Client Experience',
  'Sales & Pitch',
  'Operations & Finance',
  'Marketing & Launch',
];

export const CATEGORY_DESCRIPTIONS: Record<TemplateCategory, string> = {
  'Brand & Identity':
    'Core positioning, logo usage rules, color and typography references, and launch-ready social grids.',
  'Client Experience':
    'Structured welcome packets, proposals, pricing guides, onboarding checklists, and offboarding folios.',
  'Sales & Pitch':
    'High-contrast decks, proof one-pagers, and discovery briefs built for clear commercial conversations.',
  'Operations & Finance':
    'Aligned invoicing, estimates, project outlines, launch calendars, and formal letterhead.',
  'Marketing & Launch':
    'Coordinated email sequences, media kits, launch worksheets, and quarterly planning decks.',
};

export const STARTER_PACK_GALLERY: Array<{
  id: string;
  label: string;
  caption: string;
  asset: EditorialAsset;
}> = [
  {
    id: 'edition',
    label: 'Studio Edition',
    caption: 'Editorial studio photography illustrating the brand mood. View illustrative template layouts below.',
    asset: MEDIA.packStillLife,
  },
  {
    id: 'palette',
    label: 'Palette & Tone',
    caption: 'Neutral paper and linen direction adaptable to your own colors and typography inside Canva.',
    asset: MEDIA.materialSwatches,
  },
  {
    id: 'workspace',
    label: 'Worktable',
    caption: 'Created for browser-based editing in Canva and clean export for digital sharing or print.',
    asset: MEDIA.workspaceObjects,
  },
  {
    id: 'archive',
    label: 'Collection',
    caption: 'Editorial stationery styling reflecting the complete suite of templates and companion guides.',
    asset: MEDIA.archivalFolios,
  },
];

/**
 * Current catalog count derives directly from TEMPLATES.length so all copy stays accurate.
 * Note: Inventory check confirms 22 template entries currently defined below.
 */
export const TEMPLATES: BusinessTemplate[] = [
  // Brand & Identity (4)
  {
    id: 'brand-strategy-deck',
    number: '01',
    title: 'Brand Strategy Deck',
    category: 'Brand & Identity',
    shortDesc: 'Structure positioning, target audience, pillars, and visual direction in one editable presentation.',
    longDesc:
      'A modular Canva presentation framework built to organize your brand thesis before execution begins. Well suited for founders aligning partners or presenting strategic direction to stakeholders.',
    format: 'Canva Template',
    dimensions: '16:9 widescreen',
    orientation: 'landscape',
    variant: 'strategy',
    tone: 'ivory',
    includes: ['Positioning & purpose layouts', 'Audience insight grid', 'Core messaging pillars'],
    idealFor: 'Founders, brand studios, and independent consultants.',
    featured: true,
  },
  {
    id: 'logo-mark-usage-sheet',
    number: '02',
    title: 'Logo & Mark Usage Sheet',
    category: 'Brand & Identity',
    shortDesc: 'Document primary lockups, clear space, and minimum sizing in a structured layout.',
    longDesc:
      'Share clear visual standards with collaborators, printers, and partners without sending a lengthy manual. Editable in Canva for both light and dark logo variations.',
    format: 'Canva Template',
    dimensions: 'A4 & US Letter',
    orientation: 'portrait',
    variant: 'typography',
    tone: 'cream',
    includes: ['Primary & secondary lockup grid', 'Clear-space & sizing guide', 'Usage dos and don’ts'],
    idealFor: 'Teams sharing brand files with vendors or collaborators.',
  },
  {
    id: 'palette-type-guide',
    number: '03',
    title: 'Color Palette & Typography Guide',
    category: 'Brand & Identity',
    shortDesc: 'Record brand color values and headline-to-body type hierarchies clearly.',
    longDesc:
      'Keep visual materials aligned by storing color codes, contrast notes, and font roles inside one clean editable Canva layout.',
    format: 'Canva Template',
    dimensions: 'A4 & US Letter',
    orientation: 'portrait',
    variant: 'palette',
    tone: 'linen',
    includes: ['Color swatch & proportion guide', 'Headline, body & caption hierarchy', 'Pairing notes'],
    idealFor: 'New businesses establishing consistent visual rules.',
  },
  {
    id: 'social-launch-kit',
    number: '04',
    title: 'Social Profile Launch Kit',
    category: 'Brand & Identity',
    shortDesc: 'Coordinated post and story layouts for an uncluttered brand introduction.',
    longDesc:
      'Editorial announcement frames built on matching grid proportions so your social channels align directly with your decks and client documents.',
    format: 'Canva Template',
    dimensions: '4:5 & 9:16',
    orientation: 'portrait',
    variant: 'social-grid',
    tone: 'ivory',
    includes: ['Announcement carousel frames', 'Editorial statement cards', 'Story cover layouts'],
    idealFor: 'Founders introducing a new business, offer, or collection.',
  },

  // Client Experience (5)
  {
    id: 'client-welcome-guide',
    number: '05',
    title: 'Client Welcome Guide',
    category: 'Client Experience',
    shortDesc: 'Outline project phases, communication hours, and next steps from day one.',
    longDesc:
      'Replace fragmented kickoff emails with a clear Canva welcome packet that orients new clients, sets communication expectations, and maps your working process.',
    format: 'Canva Template',
    dimensions: 'A4 & US Letter',
    orientation: 'portrait',
    variant: 'welcome',
    tone: 'cream',
    includes: ['Process & milestone overview', 'Communication guidelines', 'Kickoff FAQ layout'],
    idealFor: 'Service providers, creative directors, and advisors.',
    featured: true,
  },
  {
    id: 'project-proposal-deck',
    number: '06',
    title: 'Project Proposal Deck',
    category: 'Client Experience',
    shortDesc: 'Present objectives, scope, schedule, and pricing clearly to prospective clients.',
    longDesc:
      'A structured Canva proposal deck designed to guide prospective clients logically from project context through deliverables, timelines, and investment options.',
    format: 'Canva Template',
    dimensions: '16:9 widescreen',
    orientation: 'landscape',
    variant: 'proposal',
    tone: 'ivory',
    includes: ['Project summary & goals', 'Deliverables & scope section', 'Investment comparison layout'],
    idealFor: 'Studios, strategists, architects, and boutique agencies.',
    featured: true,
  },
  {
    id: 'service-pricing-guide',
    number: '07',
    title: 'Service & Pricing Guide',
    category: 'Client Experience',
    shortDesc: 'Share offerings, retainers, and starting investment levels without clutter.',
    longDesc:
      'Respond to qualified inquiries with an organized overview of your services, typical timelines, add-on options, and booking steps.',
    format: 'Canva Template',
    dimensions: 'A4 & US Letter',
    orientation: 'portrait',
    variant: 'pricing',
    tone: 'linen',
    includes: ['Core service overview', 'Retainer & add-on table', 'Booking next steps'],
    idealFor: 'Consultants, photographers, designers, and educators.',
  },
  {
    id: 'client-onboarding-checklist',
    number: '08',
    title: 'Client Onboarding Checklist',
    category: 'Client Experience',
    shortDesc: 'Track client assets, shared access, and kickoff approvals in one structured ledger.',
    longDesc:
      'Keep every kickoff item visible between signed agreement and project start using a straightforward printable and digital Canva checklist.',
    format: 'Canva Template',
    dimensions: 'A4 & US Letter',
    orientation: 'portrait',
    variant: 'checklist',
    tone: 'ivory',
    includes: ['Asset intake list', 'Workspace & access checklist', 'Kickoff sign-off rows'],
    idealFor: 'Solo founders and small client-service teams.',
  },
  {
    id: 'project-offboarding-folio',
    number: '09',
    title: 'Project Offboarding Folio',
    category: 'Client Experience',
    shortDesc: 'Close projects cleanly with final links, archive instructions, and handoff notes.',
    longDesc:
      'Wrap engagements systematically by placing final deliverables, file care guidance, and ongoing support options inside a single editable document.',
    format: 'Canva Template',
    dimensions: 'A4 & US Letter',
    orientation: 'portrait',
    variant: 'offboarding',
    tone: 'cream',
    includes: ['Deliverables directory', 'File care & archive guide', 'Ongoing support note'],
    idealFor: 'Anyone delivering brand assets, strategy, or digital work.',
  },

  // Sales & Pitch (4)
  {
    id: 'studio-capability-deck',
    number: '10',
    title: 'Studio Capability Deck',
    category: 'Sales & Pitch',
    shortDesc: 'Introduce your practice, disciplines, methodology, and selected work concisely.',
    longDesc:
      'A flexible credentials deck prepared in Canva for warm introductions and partnership meetings, keeping photography and key outcomes front and center.',
    format: 'Canva Template',
    dimensions: '16:9 widescreen',
    orientation: 'landscape',
    variant: 'capabilities',
    tone: 'charcoal',
    includes: ['Practice overview & team layout', 'Core services & approach', 'Selected work spreads'],
    idealFor: 'Agencies, studios, and B2B specialists.',
  },
  {
    id: 'investor-pitch-deck',
    number: '11',
    title: 'Investor Pitch Deck',
    category: 'Sales & Pitch',
    shortDesc: 'Frame problem, product, business model, and funding plans with discipline.',
    longDesc:
      'High-contrast editorial slides with clean tables and chart placeholders built to keep investor conversations focused on clarity and evidence.',
    format: 'Canva Template',
    dimensions: '16:9 widescreen',
    orientation: 'landscape',
    variant: 'pitch',
    tone: 'ivory',
    includes: ['Problem & market framing', 'Business model structure', 'Roadmap & capital plan'],
    idealFor: 'Early-stage founders preparing investor conversations.',
  },
  {
    id: 'case-study-one-pager',
    number: '12',
    title: 'Case Study One-Pager',
    category: 'Sales & Pitch',
    shortDesc: 'Summarize client context, approach, and documented results clearly.',
    longDesc:
      'Turn completed projects into focused proof layouts suitable for PDF attachments, sales follow-ups, or portfolio packets.',
    format: 'Canva Template',
    dimensions: 'A4 & US Letter',
    orientation: 'portrait',
    variant: 'case-study',
    tone: 'cream',
    includes: ['Context & objective block', 'Approach highlights', 'Documented outcome summary'],
    idealFor: 'B2B advisors, studios, and technical consultancies.',
  },
  {
    id: 'discovery-call-brief',
    number: '13',
    title: 'Discovery Call Brief',
    category: 'Sales & Pitch',
    shortDesc: 'Organize inquiry notes, goals, and scoping prompts for focused sales calls.',
    longDesc:
      'Walk into prospective client calls prepared and record objectives, timelines, decision makers, and constraints consistently.',
    format: 'Canva Template',
    dimensions: 'A4 & US Letter',
    orientation: 'portrait',
    variant: 'discovery',
    tone: 'linen',
    includes: ['Pre-call snapshot', 'Structured prompt list', 'Post-call follow-up notes'],
    idealFor: 'Founders running discovery and scoping calls directly.',
  },

  // Operations & Finance (5)
  {
    id: 'minimalist-invoice',
    number: '14',
    title: 'Minimalist Invoice Template',
    category: 'Operations & Finance',
    shortDesc: 'Clear line-item billing with payment terms, tax totals, and account details.',
    longDesc:
      'An aligned invoice layout in Canva using legible spacing and clear totals so clients can review and settle balances quickly.',
    format: 'Canva Template',
    dimensions: 'A4 & US Letter',
    orientation: 'portrait',
    variant: 'invoice',
    tone: 'ivory',
    includes: ['Itemized service table', 'Subtotal, tax & due-date block', 'Payment details section'],
    idealFor: 'Freelancers, studios, and independent businesses worldwide.',
    featured: true,
  },
  {
    id: 'estimate-quote-sheet',
    number: '15',
    title: 'Estimate & Quote Sheet',
    category: 'Operations & Finance',
    shortDesc: 'Issue transparent cost breakdowns and validity dates ahead of invoicing.',
    longDesc:
      'Matched structurally to the invoice layout so approved project estimates transition cleanly into billing documentation.',
    format: 'Canva Template',
    dimensions: 'A4 & US Letter',
    orientation: 'portrait',
    variant: 'quote',
    tone: 'cream',
    includes: ['Phase cost breakdown', 'Optional line-item area', 'Validity & approval block'],
    idealFor: 'Consultants, production houses, and contractors.',
  },
  {
    id: 'statement-of-work',
    number: '16',
    title: 'Statement of Work Outline',
    category: 'Operations & Finance',
    shortDesc: 'Draft deliverables, revision limits, and payment milestones before legal review.',
    longDesc:
      'A readable drafting outline that helps organize commercial terms cleanly before submitting to your own legal advisor for formal sign-off.',
    format: 'Canva Template',
    dimensions: 'A4 & US Letter',
    orientation: 'portrait',
    variant: 'sow',
    tone: 'ivory',
    includes: ['Deliverables & revision rounds', 'Milestone schedule', 'Signature area'],
    idealFor: 'Project-based businesses preparing engagement outlines.',
  },
  {
    id: 'content-launch-calendar',
    number: '17',
    title: 'Content & Launch Calendar',
    category: 'Operations & Finance',
    shortDesc: 'Map monthly releases, editorial dates, and channel cadence on one grid.',
    longDesc:
      'Keep upcoming launches and publishing dates visible in a clear landscape Canva planning sheet without cluttered dashboard tools.',
    format: 'Canva Template',
    dimensions: 'Landscape grid',
    orientation: 'landscape',
    variant: 'calendar',
    tone: 'linen',
    includes: ['Monthly calendar grid', 'Channel & format columns', 'Key milestone row'],
    idealFor: 'Marketing leads, solo founders, and content teams.',
  },
  {
    id: 'business-letterhead',
    number: '18',
    title: 'Standard Business Letterhead',
    category: 'Operations & Finance',
    shortDesc: 'Formal correspondence sheet with balanced margins, address header, and sign-off.',
    longDesc:
      'Designed for official letters, executive notes, and recommendations—editable in Canva for PDF export or printing.',
    format: 'Canva Template',
    dimensions: 'A4 & US Letter',
    orientation: 'portrait',
    variant: 'letterhead',
    tone: 'cream',
    includes: ['Primary letterhead page', 'Continuation header layout', 'Signature block'],
    idealFor: 'Established and newly formed businesses.',
  },

  // Marketing & Launch (4)
  {
    id: 'email-welcome-sequence',
    number: '19',
    title: 'Email Welcome Sequence Kit',
    category: 'Marketing & Launch',
    shortDesc: 'Structured outline layouts for welcoming and orienting new subscribers.',
    longDesc:
      'Modular email planning sheets built to introduce your brand point of view, highlight key resources, and invite readers to explore your offering directly.',
    format: 'Canva Template',
    dimensions: 'A4 & US Letter',
    orientation: 'portrait',
    variant: 'email',
    tone: 'ivory',
    includes: ['Welcome opener framework', 'Resource highlight layout', 'Offer introduction prompt'],
    idealFor: 'Digital brands building direct subscriber lists.',
  },
  {
    id: 'editorial-media-kit',
    number: '20',
    title: 'Editorial Media Kit',
    category: 'Marketing & Launch',
    shortDesc: 'Provide press and partners with bio copy, company facts, and media contacts.',
    longDesc:
      'Organize founder biographies, boilerplate descriptions, approved asset references, and press contact information in one editable Canva dossier.',
    format: 'Canva Template',
    dimensions: 'A4 & US Letter',
    orientation: 'portrait',
    variant: 'media-kit',
    tone: 'charcoal',
    includes: ['Short & long boilerplate layouts', 'Key company factsheet', 'Media contact & credits'],
    idealFor: 'Brands preparing for press, podcasts, or collaborations.',
  },
  {
    id: 'product-launch-planner',
    number: '21',
    title: 'Product Launch Planner',
    category: 'Marketing & Launch',
    shortDesc: 'Coordinate pre-launch tasks, asset deadlines, and release-day verification.',
    longDesc:
      'An operational planning worksheet for taking a new product, service, or collection from preparation through announcement and retrospective review.',
    format: 'Canva Template',
    dimensions: 'A4 & US Letter',
    orientation: 'portrait',
    variant: 'launch',
    tone: 'cream',
    includes: ['Reverse timeline worksheet', 'Asset & link checklist', 'Post-launch review notes'],
    idealFor: 'E-commerce founders, creators, and digital studios.',
  },
  {
    id: 'quarterly-strategy-review',
    number: '22',
    title: 'Quarterly Strategy Review',
    category: 'Marketing & Launch',
    shortDesc: 'Review 90-day progress, operational bottlenecks, and next-quarter priorities.',
    longDesc:
      'An executive reflection deck structured for regular quarterly check-ins, helping founders evaluate results honestly and narrow focus.',
    format: 'Canva Template',
    dimensions: '16:9 widescreen',
    orientation: 'landscape',
    variant: 'review',
    tone: 'linen',
    includes: ['90-day outcome overview', 'Capacity & operations review', 'Next-quarter priorities'],
    idealFor: 'Founders and teams committed to regular planning cycles.',
  },
];

export const STARTER_PACK = {
  id: 'business-starter-pack',
  title: 'Business Starter Pack',
  edition: 'Complete Bundle · Built for Canva',
  subtitle: `${TEMPLATES.length} editable Canva business templates, plus a Quick-Start Guide and Brand Guide.`,
  priceNote: formatBundlePrice(),
  sellingModelNote: 'Sold as a complete bundle. Individual templates may be introduced in a later phase.',
  summary:
    'A cohesive suite of core business documents built in Canva to keep every proposal, pitch, invoice, and client guide visually aligned from day one.',
  description:
    'Instead of piecing together mismatched slides and improvised PDFs, edit one unified library directly inside Canva. Update your colors, fonts, copy, and imagery to suit your business—final account-plan compatibility will be confirmed with the released files.',
  companions: [
    {
      title: 'Quick-Start Guide',
      detail: 'Practical setup guidance covering Canva access, font pairing, grid alignment, and exporting files for clients.',
      format: 'PDF Guide',
    },
    {
      title: 'Brand Guide',
      detail: 'A structured framework for documenting your logo usage, color codes, typographic hierarchy, and brand standards.',
      format: STORE_CONFIG.delivery.brandGuideFormat ?? 'Format confirmed at launch',
    },
  ],
  highlights: [
    `${TEMPLATES.length} editable Canva templates spanning identity, client care, sales, operations, and launch`,
    'Quick-Start Guide for straightforward setup in Canva',
    'Brand Guide for recording your palette, fonts, and visual rules',
    'Designed for digital sharing and document export inside Canva',
  ],
};

export const BENEFITS = [
  {
    index: '01',
    title: 'One cohesive system',
    description:
      'Every deck, proposal, invoice, and guide follows a consistent typographic hierarchy and spacing grid across client touchpoints.',
  },
  {
    index: '02',
    title: 'Built directly in Canva',
    description:
      'Customize colors, fonts, text, and photography directly in your browser inside Canva—no specialist desktop design software required.',
  },
  {
    index: '03',
    title: 'Accompanied by guides',
    description:
      'Paired with a Quick-Start Guide and a Brand Guide to help you set up, standardize, and export files consistently.',
  },
  {
    index: '04',
    title: 'Ready for global use',
    description:
      'Created for founders and independent businesses worldwide, with international and widescreen document formats across the collection.',
  },
];

export const FAQS = [
  {
    id: 'faq-platform',
    question: 'What software do I need to edit the templates?',
    answer:
      'All templates are built in Canva and edited in your web browser. Whether any individual assets or fonts require Canva Pro will be verified and listed clearly when the final deliverable files are released. Supporting documentation includes PDF guide material.',
  },
  {
    id: 'faq-included',
    question: 'What is included in the Business Starter Pack?',
    answer:
      `The current Business Starter Pack catalog features ${TEMPLATES.length} editable Canva business templates across brand identity, client experience, sales and pitch decks, operations and finance, and marketing launches—plus a Quick-Start Guide and Brand Guide.`,
  },
  {
    id: 'faq-bundle',
    question: 'Can I purchase individual templates on their own?',
    answer:
      'At launch, the Business Starter Pack is sold strictly as a complete bundle so every document stays visually cohesive across your business. Individual template releases may be introduced in a future phase.',
  },
  {
    id: 'faq-customize',
    question: 'Can I change colors, fonts, logos, and text?',
    answer:
      'Yes. Text boxes, colors, logo placeholders, and image frames are editable inside Canva. The accompanying Brand Guide and Quick-Start Guide support adapting the system to match your own identity.',
  },
  {
    id: 'faq-checkout',
    question: 'How do payments, downloads, and refunds work right now?',
    answer:
      'Online checkout and file downloads are not active yet. You can save the Business Starter Pack to your Selection drawer and request a launch notice to be informed when confirmed pricing, licensing, delivery, and refund terms are published.',
  },
  {
    id: 'faq-usage',
    question: 'How can I use these templates in my business?',
    answer:
      'The templates are designed to help you run your own business—such as preparing proposals, invoices, pitch decks, and welcome packets for your clients. Reselling, sublicensing, or redistributing the blank editable Canva template links is not permitted.',
  },
];

export const POLICIES = {
  licensing:
    'Once released, purchases grant a license to customize the templates for your own business operations and client communications. Reselling, sharing, or redistributing the editable Canva template files or links is not permitted.',
  privacy:
    'No personal data or payment details are transmitted to an external server before launch. Any email entered for launch notification is currently stored only in your own browser storage.',
  terms:
    'Online checkout, pricing, refund terms, and digital delivery workflows are still in preparation and will be published before sales open.',
};
