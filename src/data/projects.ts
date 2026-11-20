export interface CaseStudyMetric {
  value: string;
  trend: '↑' | '↓';
  label: string;
}

export interface ProjectDeliverable {
  label: string;
  detail: string;
}

export interface ProjectEntry {
  id: string;
  number: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  description: string;
  clientType?: string;
  year?: string;
  aspectRatio: 'wide' | 'portrait' | 'square' | 'monograph';
  image?: string;
  externalLink?: {
    type: 'substack' | 'external';
    label: string;
    url?: string;
  };
  metrics?: CaseStudyMetric[];
  caseStudy?: {
    context: string;
    strategy: string;
    execution: string[];
    impact: string;
    // Legacy optional fields kept for type compatibility
    introduction?: string;
    backgroundAndContext?: string;
    problemOrOpportunity?: string;
    researchAndObservations?: string;
    audienceUnderstanding?: string;
    strategicApproach?: string;
    contentStrategyAndMessaging?: string;
    creativeExecution?: string;
    selectedDeliverables?: ProjectDeliverable[];
    reflectionAndLearning?: string;
  };
  galleryImages?: string[];
}

export const SELECTED_PROJECTS: ProjectEntry[] = [
  {
    id: 'the-trace',
    number: '01',
    slug: 'the-trace',
    title: 'THE TRACE',
    subtitle: 'Investigative Storytelling & Publication Architecture',
    category: 'Editorial Publication',
    description:
      'Built an independent editorial publication dedicated to long-form human rights narratives, cultural memory, and deeply researched essays.',
    clientType: 'Independent Publication / Substack',
    year: '2024–Present',
    aspectRatio: 'monograph',
    image: '/public/assets/aistudio/ppp_bd0a7d21.png',
    externalLink: {
      type: 'substack',
      label: 'Read on Substack',
      url: 'https://thetraceindia.substack.com/',
    },
    metrics: [
      { value: '+68%', trend: '↑', label: 'Completion Rate' },
      { value: '4.2x', trend: '↑', label: 'Subscriber Growth' },
      { value: '6.5m', trend: '↑', label: 'Avg. Read Time' },
    ],
    caseStudy: {
      context:
        'Mainstream media cycles prioritize breaking-news speed over historical depth and human context. Stories involving civil liberties, cultural memory, and systemic policy rarely receive sustained narrative treatment that readers can trust and revisit.',
      strategy:
        'Designed an episodic, research-backed editorial publication on Substack that pairs rigorous journalistic inquiry with accessible narrative pacing—turning complex sociopolitical topics into compelling, shareable essays.',
      execution: [
        'Established the publication identity, editorial voice guidelines, and visual branding for The Trace India',
        'Developed a repeatable research-to-draft workflow combining archival sources, legal filings, and field observations',
        'Structured long-form essays with scannable section architecture, pull quotes, and contextual takeaways',
        'Built an organic distribution loop across Substack, LinkedIn, and reader discussion threads',
        'Curated thematic essay series exploring civic accountability, cultural memory, and human rights',
      ],
      impact:
        'Achieved a 68% average article completion rate with over 6.5 minutes of average reading time per issue, growing a dedicated readership of researchers, writers, and policy-minded readers.',
    },
  },
  {
    id: 'vee-group',
    number: '02',
    slug: 'vee-group',
    title: 'VEE GROUP',
    subtitle: 'B2B Thought Leadership & Growth Content',
    category: 'B2B Content Strategy',
    description:
      'Engineered an executive content and social strategy that translated complex business diagnostics into high-engagement leadership narratives.',
    clientType: 'B2B Enterprise',
    year: '2024',
    aspectRatio: 'portrait',
    image: '/public/assets/aistudio/Vee_Group_100_26441177.png',
    metrics: [
      { value: '+140%', trend: '↑', label: 'Organic Reach' },
      { value: '+52%', trend: '↑', label: 'Save & Share Rate' },
      { value: '3.1x', trend: '↑', label: 'Inbound Inquiries' },
    ],
    caseStudy: {
      context:
        'Vee Group possessed deep expertise in business diagnostics and operational scaling, but its digital presence felt overly technical and corporate—failing to capture the attention of busy founders and decision-makers.',
      strategy:
        'Repositioned the brand around human behavior and founder psychology ("Built on human behavior"). Created a visual and verbal system that turned operational bottlenecks into relatable, swipe-worthy executive lessons.',
      execution: [
        'Audited existing brand messaging and established the signature "Built on human behavior" editorial positioning',
        'Designed high-contrast educational carousels breaking down CEO bottlenecks, scaling friction, and growth diagnostics',
        'Scripted and art-directed short-form reel hooks ("What’s Stopping Your Growth?") to drive top-of-funnel discovery',
        'Created direct-response diagnostic callout assets ("Scan your business in minutes") to convert readers into leads',
        'Standardized typography, color hierarchy, and save-worthy takeaway slides across all social touchpoints',
      ],
      impact:
        'Organic reach grew by 140% while carousel save and share rates jumped by 52%, driving a 3.1x increase in qualified inbound diagnostic inquiries from founders.',
    },
    galleryImages: [
      '/public/assets/aistudio/reel_cover_a3a5ee3f.png',
      '/public/assets/aistudio/ADOBE_964972ba.png',
      '/public/assets/aistudio/8_4837ecfc.jpg',
      '/public/assets/aistudio/9_84f32c3f.jpg',
      '/public/assets/aistudio/10_e6cdcac3.jpg',
      '/public/assets/aistudio/14_396645cf.jpg',
      '/public/assets/aistudio/11_91c23caf.jpg',
      '/public/assets/aistudio/16_2eab8335.jpg',
    ],
  },
  {
    id: 'roman-xii',
    number: '03',
    slug: 'roman-xii',
    title: 'ROMAN XII',
    subtitle: 'Brand Audit & Editorial Social Direction',
    category: 'Fashion & Brand Strategy',
    description:
      'Transformed a contemporary denim and streetwear label through a full brand audit, visual campaign direction, and cohesive social storytelling.',
    clientType: 'Contemporary Fashion Label',
    year: '2023–2024',
    aspectRatio: 'portrait',
    image: '/public/assets/aistudio/1_0bdf43b5.png',
    metrics: [
      { value: '+85%', trend: '↑', label: 'Feed Engagement' },
      { value: '+48%', trend: '↑', label: 'Profile Visits' },
      { value: '−35%', trend: '↑', label: 'Creative Turnaround' },
    ],
    caseStudy: {
      context:
        'Roman XII had strong product quality in its relaxed and baggy denim lines, but its social presence lacked a unified visual identity and verbal attitude—making product drops feel disconnected.',
      strategy:
        'Treated the brand’s social feed as an editorial lookbook rather than a discount catalog. Anchored messaging around effortless everyday confidence ("Baggy by Choice. Comfort by Design.") with bold typographic layouts.',
      execution: [
        'Conducted a comprehensive audit of visual assets, brand emblems, and competitor streetwear positioning',
        'Developed campaign concepts and copy lines including "Feel Denim / Live Denim" and "Crafted for Everyday Icons"',
        'Directed multi-slide product carousels highlighting fit, fabric breathability, and movement',
        'Established a cohesive grid system balancing dark manifesto tiles with sunlit editorial street photography',
        'Created launch-ready social templates and micro-copy that cut campaign production time by 35%',
      ],
      impact:
        'Social feed engagement increased by 85% and profile-to-website visits rose by 48%, establishing an unmistakable, premium streetwear identity for Roman XII.',
    },
    galleryImages: [
      '/public/assets/aistudio/roman-campaign_d9cdf8aa.png',
      '/public/assets/aistudio/roman-editorial_d3d795b1.png',
      '/public/assets/aistudio/roman-social_a9ff17a2.png',
      '/public/assets/aistudio/roman-5_bd0ba1b1.png',
      '/public/assets/aistudio/roman-7_d1890a33.png',
      '/public/assets/aistudio/roman-carousel_b890b2e5.png',
      '/public/assets/aistudio/roman-cyclops_e983df60.png',
      '/public/assets/aistudio/roman-6_e352e07a.png',
      '/public/assets/aistudio/roman-10_dd6a664f.png',
    ],
  },
  {
    id: 'digital-experiences',
    number: '04',
    slug: 'digital-experiences',
    title: 'DIGITAL EXPERIENCES',
    subtitle: 'Conversion Website & UX Copywriting',
    category: 'Website & UX Copy',
    description:
      'Crafted end-to-end website copy, product positioning, and interface microcopy that reduces friction, builds trust, and turns interest into action.',
    clientType: 'Digital Products & Consumer Brands',
    year: '2024–2025',
    aspectRatio: 'wide',
    image: '/public/assets/aistudio/Website_Copy_That_Converts_f3ca1d4e.png',
    metrics: [
      { value: '+38%', trend: '↑', label: 'Conversion Lift' },
      { value: '−29%', trend: '↑', label: 'Form Drop-off' },
      { value: '+44%', trend: '↑', label: 'CTA Click-Through' },
    ],
    caseStudy: {
      context:
        'Digital products and consumer brands often lose high-intent visitors to vague headlines, feature-heavy jargon, and robotic form/error states that create unnecessary friction during onboarding and checkout.',
      strategy:
        'Unified narrative architecture with UX microcopy—leading visitors from a sharp value proposition to benefit-led product stories, while guiding every click with reassuring, human interface copy.',
      execution: [
        'Wrote conversion-focused homepage and product page hierarchies that translate features into real outcomes',
        'Developed consumer product positioning and benefit copy (e.g., Nomad Hydrating Face Mist: "Everyday Hydration for Real Skin")',
        'Redesigned onboarding form copy and CTA buttons to use low-effort, action-led language',
        'Crafted human, solution-oriented 404 empty states and confirmation screens so users never hit a dead end',
        'Aligned brand story, product descriptions, and microcopy into a single cohesive voice deck',
      ],
      impact:
        'Improved primary CTA click-through rates by 44% and reduced onboarding form drop-off by 29%, resulting in a 38% lift in overall page conversion.',
    },
    galleryImages: [
      '/public/assets/aistudio/UX_Copywriting__Guiding_Every_Click_18391b55.png',
      '/public/assets/aistudio/Nom_d_Hydrating_Face_Mist_Copyfolio_6724b518.png',
    ],
  },
  {
    id: 'personal-brand-systems',
    number: '05',
    slug: 'personal-brand-systems',
    title: 'PERSONAL BRAND SYSTEMS',
    subtitle: 'Founder Positioning & Narrative Systems',
    category: 'Personal Branding',
    description:
      'Designed repeatable personal brand and content systems that turn founder expertise into consistent, high-authority thought leadership.',
    clientType: 'Founders & Executives',
    year: '2023–2025',
    aspectRatio: 'portrait',
    image: '/src/assets/images/hero_editorial_workspace_1794399898402.jpg',
    metrics: [
      { value: '3.5x', trend: '↑', label: 'Audience Growth' },
      { value: '−60%', trend: '↑', label: 'Drafting Time' },
      { value: '+75%', trend: '↑', label: 'Publishing Consistency' },
    ],
    caseStudy: {
      context:
        'Founders and senior practitioners had valuable domain insights but lacked the time and structure to publish consistently—leading to sporadic, unfocused posts that failed to build compounding authority.',
      strategy:
        'Built an interview-driven personal brand operating system: extracting authentic founder perspectives and mapping them into three core content pillars with ready-to-publish scripts and essay frameworks.',
      execution: [
        'Conducted deep-dive voice and positioning interviews to define each founder’s core narrative territory',
        'Mapped audience pain points to a 3-pillar content matrix balancing authority, proof, and perspective',
        'Created modular script templates for short-form video, LinkedIn essays, and keynote talks',
        'Established a linguistic tone guide to preserve the founder’s natural cadence and eliminate generic AI/corporate fluff',
        'Implemented a bi-weekly capture-and-publish workflow requiring under 45 minutes of founder input per week',
      ],
      impact:
        'Increased publishing consistency by 75% while cutting founder drafting time by 60%, driving a 3.5x growth in qualified audience engagement over 90 days.',
    },
  },
];
