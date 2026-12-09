import personalBrandImage from '../assets/images/hero_editorial_workspace_1794399898402.jpg';

export interface CaseStudyMetric {
  value: string;
  trend: '↑' | '↓';
  label: string;
}

export interface VisualDeliverable {
  id: string;
  type: 'carousel' | 'static' | 'reel_cover' | 'reel_video';
  aspectRatio: '4/5' | '9/16' | '16/9' | '1/1';
  mediaUrl: string;
  caption: string;
  altText: string;
}

export interface ScriptDeliverable {
  id: string;
  title: string;
  platform: string;
  hook: string;
  excerpt: string;
  cta: string;
  pairedMediaUrl?: string;
  isPlaceholder?: boolean;
}

export interface ArticleDeliverable {
  id: string;
  title: string;
  takeaway: string;
  url?: string;
  readingTimeMinutes?: number;
}

export interface CaseStudyNarrative {
  startingPoint: string;
  strategicShift: string;
  whatIBuilt: string[];
  result: string;
}

export interface ProjectEntry {
  id: string;
  number: string;
  slug: string;
  title: string;
  clientName: string;
  subtitle?: string;
  categoryTag: string;
  category: string;
  roles: string[];
  hook: string;
  description: string;
  clientType?: string;
  year?: string;
  aspectRatio: 'wide' | 'portrait' | 'square' | 'editorial';
  image: string;
  externalLink?: {
    type: 'substack' | 'external';
    label: string;
    url?: string;
  };
  metrics: CaseStudyMetric[];
  narrative: CaseStudyNarrative;
  deliverables: {
    bandA_visuals?: VisualDeliverable[];
    bandB_scripts?: ScriptDeliverable[];
    bandC_articles?: ArticleDeliverable[];
  };
  // Legacy compatibility fields
  caseStudy?: {
    context: string;
    strategy: string;
    execution: string[];
    impact: string;
  };
  galleryImages?: string[];
}

export const SELECTED_PROJECTS: ProjectEntry[] = [
  {
    id: 'vee-group',
    number: '01',
    slug: 'vee-group',
    title: 'VEE GROUP',
    clientName: 'Vee Group',
    subtitle: 'Turning complex B2B insights into founder content people save, share, and act on.',
    categoryTag: 'B2B',
    category: '@veegrp • B2B Advisory',
    roles: ['42 Monthly Assets', '~1,982-Company Research', 'Sage + Ruler Voice'],
    hook: 'Built a 42-asset monthly content system backed by research across ~1,982 companies, driving +140% organic reach and direct B2B inbound leads.',
    description:
      'Built a 42-asset monthly content system backed by research across ~1,982 companies, driving +140% organic reach and direct B2B inbound leads.',
    clientType: 'B2B Enterprise',
    year: '2024',
    aspectRatio: 'portrait',
    image: '/assets/aistudio/Vee_Group_100_26441177.png',
    metrics: [
      { value: '+140%', trend: '↑', label: 'Organic Reach' },
      { value: '+52%', trend: '↑', label: 'Save & Share Rate' },
      { value: '3.1x', trend: '↑', label: 'Inbound Inquiries' },
    ],
    narrative: {
      startingPoint:
        'Vee Group knew business scaling and operational audits inside out, but their social presence read like a stiff corporate deck. Busy founders scrolled right past it because the expertise felt distant and overly technical.',
      strategicShift:
        'Repositioned the brand around founder psychology and human behavior. Enforced Sage + Ruler voice guardrails (zero exclamation marks) and built a 42-asset monthly engine backed by research across ~1,982 companies.',
      whatIBuilt: [
        'Scaled production to 42 monthly assets (20 Reels, 7 Carousels, 5 Statics, 10 Stories) grounded in research across ~1,982 companies',
        'Established strict Sage + Ruler voice guardrails (zero exclamation marks) for calm, credible executive authority',
        'Authored "The Success Trap" 70-second founder-psychology funnel script alongside direct-response lead assets',
        'Designed high-contrast educational carousels breaking down CEO bottlenecks, scaling friction, and growth audits',
        'Standardized typography, color hierarchy, and save-worthy takeaway slides across all touchpoints',
      ],
      result:
        'Organic reach grew by 140% while save and share rates jumped by 52%, driving a 3.1x increase in qualified inbound inquiries and direct B2B client acquisitions.',
    },
    deliverables: {
      bandA_visuals: [
        {
          id: 'vg-vis-1',
          type: 'carousel',
          aspectRatio: '4/5',
          mediaUrl: '/assets/optimized/aistudio/8_4837ecfc.jpg',
          caption: 'Business Bottlenecks Carousel',
          altText: 'Vee Group carousel slide on business bottlenecks',
        },
        {
          id: 'vg-vis-2',
          type: 'carousel',
          aspectRatio: '4/5',
          mediaUrl: '/assets/optimized/aistudio/9_84f32c3f.jpg',
          caption: 'Operational Scaling Milestones',
          altText: 'Vee Group carousel slide on operational scaling checkpoints',
        },
        {
          id: 'vg-vis-3',
          type: 'carousel',
          aspectRatio: '4/5',
          mediaUrl: '/assets/optimized/aistudio/10_e6cdcac3.jpg',
          caption: 'Executive Takeaway Slide',
          altText: 'Vee Group executive summary carousel slide',
        },
        {
          id: 'vg-vis-4',
          type: 'carousel',
          aspectRatio: '4/5',
          mediaUrl: '/assets/optimized/aistudio/14_396645cf.jpg',
          caption: 'Founder Decision Flowchart',
          altText: 'Vee Group founder decision tree diagram',
        },
        {
          id: 'vg-vis-5',
          type: 'carousel',
          aspectRatio: '4/5',
          mediaUrl: '/assets/optimized/aistudio/11_91c23caf.jpg',
          caption: 'Leadership Scaling Playbook',
          altText: 'Vee Group scaling leadership framework',
        },
        {
          id: 'vg-vis-6',
          type: 'carousel',
          aspectRatio: '4/5',
          mediaUrl: '/assets/optimized/aistudio/16_2eab8335.jpg',
          caption: 'Performance Breakdown',
          altText: 'Vee Group metric breakdown visual',
        },
        {
          id: 'vg-reel-1',
          type: 'reel_cover',
          aspectRatio: '9/16',
          mediaUrl: '/assets/optimized/aistudio/reel_cover_a3a5ee3f.jpg',
          caption: 'What is Stopping Your Growth?',
          altText: 'Vee Group vertical reel cover on scaling obstacles',
        },
      ],
      bandB_scripts: [
        {
          id: 'vg-script-1',
          title: 'What Is Stopping Your Growth?',
          platform: 'Instagram Reel / Short-Form Video',
          hook: 'Most founders think their bottleneck is marketing. In 90% of the companies we audit, it is actually communication latency.',
          excerpt:
            'When your senior leads spend half their day in alignment meetings, decision speed plummets. Here are the 3 checks to run on your leadership calendar this week.',
          cta: 'Comment AUDIT below and I will send over our 5-minute leadership checklist.',
          pairedMediaUrl: '/assets/optimized/aistudio/reel_cover_a3a5ee3f.jpg',
        },
        {
          id: 'vg-script-2',
          title: '"The Success Trap" (70s Founder-Psychology Funnel Script)',
          platform: 'Instagram Reel / Executive Funnel Video',
          hook: 'Most companies do not stall because they lack leads. They stall because the exact habits that got them to ₹5Cr break down at ₹25Cr.',
          excerpt:
            'Built around Sage + Ruler voice guardrails (zero exclamation marks) and insights from ~1,982 audited companies, this 70-second founder-psychology funnel script spots invisible leadership friction before routing decision-makers to a private review.',
          cta: 'Comment AUDIT to receive the founder bottleneck checklist.',
        },
      ],
      bandC_articles: [
        {
          id: 'vg-art-1',
          title: 'Why Most B2B Content Fails the Intellectual Honesty Test',
          takeaway: 'Enterprise decision-makers do not reject long content. They reject hollow corporate vanity masquerading as thought leadership.',
          url: '#writing/why-most-b2b-content-fails',
          readingTimeMinutes: 4,
        },
      ],
    },
    galleryImages: [
      '/assets/optimized/aistudio/reel_cover_a3a5ee3f.jpg',
      '/assets/optimized/aistudio/ADOBE_964972ba.jpg',
      '/assets/optimized/aistudio/8_4837ecfc.jpg',
      '/assets/optimized/aistudio/9_84f32c3f.jpg',
      '/assets/optimized/aistudio/10_e6cdcac3.jpg',
      '/assets/optimized/aistudio/14_396645cf.jpg',
      '/assets/optimized/aistudio/11_91c23caf.jpg',
      '/assets/optimized/aistudio/16_2eab8335.jpg',
    ],
  },
  {
    id: 'the-trace',
    number: '02',
    slug: 'the-trace',
    title: 'THE TRACE',
    clientName: 'The Trace India',
    subtitle: 'Investigative Storytelling & Editorial Design',
    categoryTag: 'B2C',
    category: 'Editorial Publication',
    roles: ['Editorial Strategy', 'Publication Design', 'Long-Form Writing'],
    hook: 'Built an independent publication dedicated to sustained human rights reportage and cultural memory.',
    description:
      'Built an independent publication dedicated to long-form human rights narratives, cultural memory, and deeply researched essays.',
    clientType: 'Independent Publication / Substack',
    year: '2024 to Present',
    aspectRatio: 'editorial',
    image: '/assets/aistudio/ppp_bd0a7d21.png',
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
    narrative: {
      startingPoint:
        'Mainstream digital media prioritizes breaking-news velocity over context and human dignity. Critical stories involving civil liberties, cultural memory, and policy rarely receive sustained narrative treatment that readers can revisit.',
      strategicShift:
        'Built an episodic, research-backed editorial format that pairs investigative inquiry with accessible narrative pacing. Replaced sensationalist soundbites with scannable essays and documented sources.',
      whatIBuilt: [
        'Established publication identity, editorial voice standards, and visual typography for The Trace India',
        'Structured long-form essays with scannable sections, pull quotes, and contextual takeaways',
        'Developed an organic distribution system across Substack, LinkedIn, and focused reader discussion threads',
        'Curated thematic essay series exploring civic accountability, public memory, and human rights',
      ],
      result:
        'Achieved a 68% average article completion rate with over 6.5 minutes average reading time per issue, growing a dedicated audience of researchers, writers, and policy thinkers.',
    },
    deliverables: {
      bandA_visuals: [
        {
          id: 'trace-vis-1',
          type: 'static',
          aspectRatio: '4/5',
          mediaUrl: '/assets/aistudio/ppp_bd0a7d21.png',
          caption: 'The Trace India Masthead',
          altText: 'The Trace India editorial branding emblem',
        },
        {
          id: 'trace-vis-2',
          type: 'static',
          aspectRatio: '16/9',
          mediaUrl: '/assets/aistudio/Untitled_32bd9e84.png',
          caption: 'Long-Form Essay Layout',
          altText: 'The Trace India long-form essay layout',
        },
      ],
      bandB_scripts: [
        {
          id: 'trace-script-1',
          title: 'Why Public Memory Matters',
          platform: 'Substack Audio Notes / Short-Form Essay Reading',
          hook: 'When an institution erases its digital records, where does the public go to verify history?',
          excerpt:
            'Documentation is not merely record-keeping. It is an active civic defense against collective amnesia. In this issue, we examine three overlooked municipal legal disputes.',
          cta: 'Read the complete investigative report on Substack.',
          isPlaceholder: false,
        },
      ],
      bandC_articles: [
        {
          id: 'trace-art-1',
          title: 'Structuring Human Rights Journalism',
          takeaway: 'Writing investigative reporting to resist short-lived outrage and honor subject dignity.',
          url: 'https://thetraceindia.substack.com/',
          readingTimeMinutes: 7,
        },
      ],
    },
    galleryImages: [
      '/assets/aistudio/ppp_bd0a7d21.png',
      '/assets/aistudio/Untitled_32bd9e84.png',
    ],
  },
  {
    id: 'roman-xii',
    number: '03',
    slug: 'roman-xii',
    title: 'ROMAN XII',
    clientName: 'Roman XII (@romanxii.in • Indian D2C Denim)',
    subtitle: 'Brand Strategy, Launch & High-Retention Content Engine',
    categoryTag: 'B2C',
    category: '@romanxii.in • Fashion Strategy',
    roles: ['100% Organic Growth', 'Styling & Reel Formats', 'Barter Creator Collabs'],
    hook: 'Scaled monthly views by +339% (7.4K → 32K) with ₹0 paid ad spend and 87% non-follower reach through high-retention styling reels.',
    description:
      'Transformed an Indian D2C denim label with ₹0 paid ad spend through a full brand audit, micro-creator barter collaborations (@ft.tishh), and high-retention short-form storytelling that accelerated cold discovery by +398%.',
    clientType: 'Contemporary Fashion Label',
    year: '2024',
    aspectRatio: 'portrait',
    image: '/assets/optimized/aistudio/1_0bdf43b5.jpg',
    metrics: [
      { value: '+339%', trend: '↑', label: 'MoM Views (7.4K → 32K)' },
      { value: '87%', trend: '↑', label: 'Non-Follower (+398% Discovery)' },
      { value: '₹0', trend: '↓', label: 'Paid Ad Spend (100% Organic)' },
    ],
    narrative: {
      startingPoint:
        'Roman XII had strong product quality in heavyweight relaxed and baggy denim lines, yet their digital presence lacked cohesive attitude and relied heavily on existing audiences (7.4K monthly views in July).',
      strategicShift:
        'Treated the brand social feed as an editorial streetwear magazine and created high-retention styling formats built for algorithmic cold discovery with ₹0 paid ad spend. Paired barter creator collaborations (@ft.tishh) with practical wardrobe hooks like "2 Jeans 6 Fits".',
      whatIBuilt: [
        'Conducted a comprehensive audit of brand assets, emblem usage, and competitor streetwear positioning',
        'Ran the "2 Jeans 6 Fits" barter collaboration with @ft.tishh, earning 9,999 views, 6,007 unique viewers, and direct product sales',
        'Authored campaign taglines ("Feel Denim, Live Denim") and designed multi-slide carousels emphasizing cut, drape, and fabric weight',
        'Built repeatable launch templates and hook frameworks that accelerated 30-day awareness from 7.4K views in July to 32K views in August on 100% organic distribution',
      ],
      result:
        'Monthly views surged by +339% (7.4K → 32K) on ₹0 paid ad spend (100% organic), with 87% of August views coming from non-followers (+398% cold discovery). The "2 Jeans 6 Fits" barter collab with @ft.tishh generated 9,999 views, 6,007 unique viewers, and drove direct product sales.',
    },
    deliverables: {
      bandA_visuals: [
        {
          id: 'rxii-vis-res-1',
          type: 'static',
          aspectRatio: '16/9',
          mediaUrl: '/assets/aistudio/roman-xii-organic-reach.jpg',
          caption: '339% Organic Reach Growth: Social media strategy and launch overview showing +339% monthly views and 87% non-follower reach.',
          altText: 'Roman XII 339% organic reach growth case study overview',
        },
        {
          id: 'rxii-vis-res-2',
          type: 'static',
          aspectRatio: '16/9',
          mediaUrl: '/assets/aistudio/roman-xii-awareness-growth.jpg',
          caption: '30-Day Awareness Acceleration: Scaling views from 7.4K in July to 32K in August (+398% cold discovery lift).',
          altText: 'Roman XII 30-day awareness acceleration July vs August analytics',
        },
        {
          id: 'rxii-vis-res-3',
          type: 'static',
          aspectRatio: '16/9',
          mediaUrl: '/assets/aistudio/roman-xii-styling-formats.jpg',
          caption: 'High-Retention Styling Formats: "2 Jeans 6 Fits" micro-creator reel with @ft.tishh reaching 6,007 unique accounts.',
          altText: 'Roman XII high-retention styling format Instagram Insights reaching 6,007 viewers',
        },
        {
          id: 'rxii-vis-1',
          type: 'carousel',
          aspectRatio: '4/5',
          mediaUrl: '/assets/optimized/aistudio/roman-campaign_d9cdf8aa.jpg',
          caption: 'Campaign Launch Visual: "Feel Denim, Live Denim" high-contrast manifesto slide.',
          altText: 'Roman XII campaign slide Feel Denim Live Denim',
        },
        {
          id: 'rxii-vis-2',
          type: 'carousel',
          aspectRatio: '4/5',
          mediaUrl: '/assets/optimized/aistudio/roman-editorial_d3d795b1.jpg',
          caption: 'Editorial Lookbook Layout: Pairing candid garment photography with minimal typographic labeling.',
          altText: 'Roman XII editorial street photography lookbook',
        },
        {
          id: 'rxii-vis-3',
          type: 'carousel',
          aspectRatio: '4/5',
          mediaUrl: '/assets/optimized/aistudio/roman-social_a9ff17a2.jpg',
          caption: 'Social Community Grid: Standardized template balance between garment details and lifestyle.',
          altText: 'Roman XII social media post grid design',
        },
        {
          id: 'rxii-vis-4',
          type: 'carousel',
          aspectRatio: '4/5',
          mediaUrl: '/assets/optimized/aistudio/roman-carousel_b890b2e5.jpg',
          caption: 'Multi-Slide Product Exploration: Highlighting drape, pocket construction, and stitch density.',
          altText: 'Roman XII carousel slide on denim construction',
        },
        {
          id: 'rxii-vis-5',
          type: 'carousel',
          aspectRatio: '4/5',
          mediaUrl: '/assets/optimized/aistudio/roman-5_bd0ba1b1.jpg',
          caption: 'Fit Comparison Slide: Helping shoppers visualize silhouette without sizing friction.',
          altText: 'Roman XII relaxed fit denim guide',
        },
        {
          id: 'rxii-vis-6',
          type: 'carousel',
          aspectRatio: '4/5',
          mediaUrl: '/assets/optimized/aistudio/roman-7_d1890a33.jpg',
          caption: 'Fabric & Material Storytelling: Emphasizing heavy-ounce cotton durability.',
          altText: 'Roman XII heavy cotton denim fabric breakdown',
        },
      ],
      bandB_scripts: [
        {
          id: 'rxii-script-1',
          title: 'Baggy by Choice, Comfort by Design',
          platform: 'Instagram Reel / TikTok Script',
          hook: 'Most streetwear brands sell you an aesthetic that you cannot comfortably sit in for 3 hours.',
          excerpt:
            'We cut our baggy silhouette with an articulated knee and reinforced waistband so you get clean drape without tripping over your cuffs. Real denim for everyday movement.',
          cta: 'Explore the new capsule drop at the link in bio.',
        },
      ],
      bandC_articles: [
        {
          id: 'rxii-art-1',
          title: 'What is Branding in 2026? What I Have Learned Over 2 Years',
          takeaway: 'Why brand distinctiveness and authentic point of view beat algorithmic trends every time.',
          url: '#writing/what-is-branding-in-2026',
          readingTimeMinutes: 6,
        },
      ],
    },
    galleryImages: [
      '/assets/aistudio/roman-xii-organic-reach.jpg',
      '/assets/aistudio/roman-xii-awareness-growth.jpg',
      '/assets/aistudio/roman-xii-styling-formats.jpg',
      '/assets/optimized/aistudio/roman-campaign_d9cdf8aa.jpg',
      '/assets/optimized/aistudio/roman-editorial_d3d795b1.jpg',
      '/assets/optimized/aistudio/roman-social_a9ff17a2.jpg',
      '/assets/optimized/aistudio/roman-5_bd0ba1b1.jpg',
      '/assets/optimized/aistudio/roman-7_d1890a33.jpg',
      '/assets/optimized/aistudio/roman-carousel_b890b2e5.jpg',
      '/assets/optimized/aistudio/roman-cyclops_e983df60.jpg',
      '/assets/optimized/aistudio/roman-6_e352e07a.jpg',
      '/assets/optimized/aistudio/roman-10_dd6a664f.jpg',
    ],
  },
  {
    id: 'shree-girl-economics',
    number: '04',
    slug: 'shree-girl-economics',
    title: 'SHREE — "GIRL ECONOMICS"',
    clientName: 'Shree (@heyy.sirrriiii)',
    subtitle: 'Creator IP Repositioning & Short-Form Strategy',
    categoryTag: 'CREATOR IP REPOSITIONING • SHORT-FORM STRATEGY',
    category: '@heyy.sirrriiii',
    roles: ['1.4M Views Audited (90d)', '940K Accounts Reached', '15-Reel Launch Slate'],
    hook: 'Audited a 1.4M-view viral baseline and architected the "Girl Economics" creator IP, complete with a 4-pillar system, 15-Reel launch slate, and brand-safe monetization blueprint.',
    description:
      'Repositioned a viral creator baseline (1.4M 90-day views across 18 Reels) into a Pan-India female-first IP with 4 pillars, 3 filming setups, and 5 sponsor-ready verticals.',
    clientType: 'Creator IP & Digital Media',
    year: '2026',
    aspectRatio: 'wide',
    image: '',
    metrics: [
      { value: '1.4M', trend: '↑', label: '90d Views (18 Reels)' },
      { value: '940K', trend: '↑', label: 'Accounts Reached' },
      { value: '15 Reels', trend: '↑', label: '4-Pillar Launch Slate' },
    ],
    narrative: {
      startingPoint:
        'Shree generated 1.4M 90-day views across 18 Reels (~77.8K avg) and 940K accounts reached, yet converted only 1,847 followers while skewing 52.7% male and 38.8% Nashik—blocking female D2C brand sponsorships.',
      strategicShift:
        'Architected the "Girl Economics" IP using a "Co-Investigator" peer lens for 17-25 Indian women, pivoting from anti-brand critique to curious commerce awareness with an 80% English / 20% neutral Hinglish Pan-India voice.',
      whatIBuilt: [
        'Audited 1.4M 90-day views, retention gap (940K reach vs. 1,847 followers), and audience-sponsor mismatch',
        'Designed 3 repeatable low-friction filming setups: The Bedroom Floor, The Desk, and The Mirror',
        'Built a 15-Reel launch slate across 4 pillars: Psychology (4), Culture (4), Identity (4), and Mechanics (3)',
        'Mapped 5 brand-safe sponsor verticals (Personal Finance, Transparent D2C, Skill Platforms, Circular Thrift, Utility Tech)',
      ],
      result:
        'Transformed an accidental viral feed into a repeatable, brand-safe creator IP built for female audience retention and native D2C sponsorships.',
    },
    deliverables: {},
  },
  {
    id: 'digital-experiences',
    number: '05',
    slug: 'digital-experiences',
    title: 'DIGITAL EXPERIENCES',
    clientName: 'Digital Products & DTC Brands',
    subtitle: 'Conversion Website & UX Copywriting',
    categoryTag: 'B2B & B2C',
    category: 'Website & UX Copy',
    roles: ['Website Copy', 'UX Microcopy', 'Conversion Writing'],
    hook: 'Wrote landing-page copy and product positioning that cut onboarding form drop-off by 29%.',
    description:
      'Crafted end-to-end website copy, product positioning, and interface microcopy that reduces friction, builds trust, and turns interest into action.',
    clientType: 'Digital Products & Consumer Brands',
    year: '2024 to 2025',
    aspectRatio: 'wide',
    image: '/assets/optimized/website-copy/studio-kairos.jpg',
    metrics: [
      { value: '+38%', trend: '↑', label: 'Conversion Lift' },
      { value: '29%', trend: '↓', label: 'Form Drop-off' },
      { value: '+44%', trend: '↑', label: 'CTA Click Rate' },
    ],
    narrative: {
      startingPoint:
        'Digital products and consumer brands frequently lose high-intent visitors to vague headlines, feature-heavy jargon, and mechanical form states that create friction during onboarding and checkout.',
      strategicShift:
        'Paired clear page hierarchy with human UX microcopy. Guided visitors from a distinct value proposition directly into proof points, while replacing robotic interface labels with plain English.',
      whatIBuilt: [
        'Structured conversion-focused homepage hierarchies that translate complex capabilities into immediate user outcomes',
        'Developed consumer brand product positioning (Nomad Face Mist: "Everyday Hydration for Real Skin")',
        'Redesigned checkout and signup form microcopy using action-first language',
        'Crafted human, solution-oriented 404 empty states and confirmation screens to eliminate dead ends',
      ],
      result:
        'Improved primary call-to-action click rates by 44% and reduced onboarding form drop-off by 29%, delivering a 38% increase in overall funnel conversions.',
    },
    deliverables: {
      bandA_visuals: [
        {
          id: 'dx-studio-kairos',
          type: 'static',
          aspectRatio: '16/9',
          mediaUrl: '/assets/optimized/website-copy/studio-kairos.jpg',
          caption: 'Studio Kairos / Architecture studio homepage concept',
          altText: 'Studio Kairos homepage concept headed Quiet spaces, lasting forms, with timber and limestone architecture.',
        },
        {
          id: 'dx-kinetic',
          type: 'static',
          aspectRatio: '16/9',
          mediaUrl: '/assets/optimized/website-copy/kinetic.jpg',
          caption: 'Kinetic / Project management landing page concept',
          altText: 'Kinetic landing page concept headed Ship work, not updates, with a team workspace shown below.',
        },
        {
          id: 'dx-proto-grid',
          type: 'static',
          aspectRatio: '16/9',
          mediaUrl: '/assets/optimized/website-copy/proto-grid.jpg',
          caption: 'Proto-Grid / Creative studio homepage concept',
          altText: 'Proto-Grid Creative Lab homepage concept headed We make things that stick, with print and studio photographs.',
        },
        {
          id: 'dx-vis-3',
          type: 'static',
          aspectRatio: '4/5',
          mediaUrl: '/assets/optimized/aistudio/Nom_d_Hydrating_Face_Mist_Copyfolio_6724b518.jpg',
          caption: 'Consumer Product Positioning: Real ingredient benefits framed in plain, conversational language.',
          altText: 'Nomad Hydrating Face Mist product copy sheet',
        },
      ],
      bandB_scripts: [
        {
          id: 'dx-script-1',
          title: 'The Real Reason Your Landing Page Bounces',
          platform: 'LinkedIn Insight Post & Video',
          hook: 'Your landing page is not failing because of your color palette. It is failing because your headline explains what you built instead of what your user gets.',
          excerpt:
            'When visitors arrive, they give you 3 seconds. If they cannot identify who this is for and what headache it cures, they hit back. Here is the 3-line rewrite formula we use.',
          cta: 'Check the carousel breakdown for the before and after comparison.',
        },
      ],
      bandC_articles: [
        {
          id: 'dx-art-1',
          title: 'The Fallacy of Frictionless Brand Strategy',
          takeaway: 'Why the relentless pursuit of cognitive ease is hollowing out brand affinity and eroding distinctiveness.',
          url: '#writing/fallacy-of-frictionless-brand-strategy',
          readingTimeMinutes: 5,
        },
      ],
    },
    galleryImages: [
      '/assets/optimized/website-copy/studio-kairos.jpg',
      '/assets/optimized/website-copy/kinetic.jpg',
      '/assets/optimized/website-copy/proto-grid.jpg',
      '/assets/optimized/aistudio/Nom_d_Hydrating_Face_Mist_Copyfolio_6724b518.jpg',
    ],
  },
  {
    id: 'personal-brand-systems',
    number: '06',
    slug: 'personal-brand-systems',
    title: 'PERSONAL BRAND SYSTEMS',
    clientName: 'Founders & Executive Operators',
    subtitle: 'Founder Positioning & Narrative Operating Systems',
    categoryTag: 'B2B',
    category: 'Personal Branding',
    roles: ['Founder Positioning', 'Content Strategy', 'Short-Form Scripts'],
    hook: 'Built interview-driven content systems that turn founder expertise into consistent thought leadership.',
    description:
      'Designed repeatable personal brand and content systems that turn founder expertise into consistent, high-authority thought leadership.',
    clientType: 'Founders & Executives',
    year: '2023 to 2025',
    aspectRatio: 'portrait',
    image: personalBrandImage,
    metrics: [
      { value: '3.5x', trend: '↑', label: 'Audience Growth' },
      { value: '60%', trend: '↓', label: 'Drafting Time' },
      { value: '+75%', trend: '↑', label: 'Consistency' },
    ],
    narrative: {
      startingPoint:
        'Founders and technical operators had deep subject-matter insights but lacked the time and repeatable framework to publish regularly, resulting in sporadic posts that failed to build compounding authority.',
      strategicShift:
        'Created an interview-led personal brand operating system: extracting authentic founder perspectives in short 30-minute conversations and mapping them into 3 distinct content pillars with ready-to-record scripts.',
      whatIBuilt: [
        'Conducted deep-dive voice and positioning interviews to isolate each founder core narrative territory',
        'Mapped audience objections to a 3-pillar content matrix balancing authority, case evidence, and personal philosophy',
        'Authored modular script frameworks for short-form video, LinkedIn essays, and keynote topics',
        'Established a bi-weekly capture workflow requiring under 45 minutes of founder time per week',
      ],
      result:
        'Increased publishing consistency by 75% while cutting founder drafting effort by 60%, generating 3.5x growth in qualified inbound network opportunities within 90 days.',
    },
    deliverables: {
      bandA_visuals: [
        {
          id: 'pbs-vis-1',
          type: 'static',
          aspectRatio: '16/9',
          mediaUrl: personalBrandImage,
          caption: 'Editorial Operating Desk: Studio environment configured for founder audio-video interviews.',
          altText: 'Editorial workspace and audio recording setup',
        },
      ],
      bandB_scripts: [
        {
          id: 'pbs-script-1',
          title: 'The Difference Between Being Known and Being Trusted',
          platform: 'Founder Video / LinkedIn Essay',
          hook: 'Viral reach gets you profile visits. Clear, defensible points of view get you inbound contracts.',
          excerpt:
            'Do not optimize for broad vanity metrics. Optimize for the 200 decision-makers in your sector who actually write checks. When you respect their time, your reputation compounds.',
          cta: 'Read the full framework in the case study.',
        },
      ],
      bandC_articles: [
        {
          id: 'pbs-art-1',
          title: 'What is Branding in 2026? What I Have Learned Over 2 Years',
          takeaway: 'Brand personality, personal branding, and why founder stories must support strategy rather than replace it.',
          url: '#writing/what-is-branding-in-2026',
          readingTimeMinutes: 6,
        },
      ],
    },
    galleryImages: [
      personalBrandImage,
    ],
  },
];
