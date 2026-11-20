import { CaseStudy } from '../types/index.ts';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'aura-os',
    slug: 'aura-spatial-acoustic-os',
    title: 'Aura // Spatial Acoustic Interface & Ambient OS',
    headline: 'Synthesizing tactile hardware ergonomics with an ambient spatial operating system for acoustic engineers.',
    client: 'Aura Sound Technologies, Zurich',
    year: '2025',
    discipline: 'Spatial Systems',
    readingTimeMinutes: 7,
    heroImage: '/src/assets/images/casestudy_spatial_audio_1794399898751.jpg',
    heroImageAlt: 'Tactile physical dials and high-contrast ambient micro-display of the Aura spatial computing console',
    summary: 'A 9-month human factors research and product architecture initiative designing a hybrid physical-spatial audio workstation. Tackling visual cognitive overload through haptic rotational micro-detents and ambient heads-up telemetry.',
    challenge: 'Acoustic mixing engineers spend 8+ hours manipulating complex 3D Dolby Atmos soundfields across dense 2D software screens, suffering severe auditory fatigue and visual context switching. Existing digital audio workstations (DAWs) rely on nested skeuomorphic plugin windows that obscure spatial sound coordinates.',
    solutionOverview: 'We architected a unified interaction paradigm: a machined aluminum physical controller paired with a minimal spatial HUD. Engineers can orient, elevate, and sculpt 64 concurrent sound objects through muscle memory without glancing away from the central studio monitor.',
    designThinkingStages: [
      {
        stageNumber: '01',
        stageName: 'Ethnographic Inquiry & Auditory Cognitive Mapping',
        objective: 'Observe acoustic engineers in live mastering sessions to identify tactile friction and visual attention breaks.',
        divergentApproaches: [
          'Approach A: 100% gesture-based spatial hand tracking via depth cameras',
          'Approach B: Multi-touch iPad auxiliary control surface with glass sliders',
          'Approach C: Hybrid machined tactile dials with magnetic haptic feedback and glanceable OLED telemetry'
        ],
        findingsAndFailures: 'Initial gesture tracking prototypes caused acute "gorilla arm" fatigue within 12 minutes. Glass multi-touch required constant eye confirmation, breaking acoustic focus. Physical tactile detents offered 0ms muscle feedback.',
        pivotDecision: 'Eliminated virtual gesture controls entirely. Committed to a hybrid physical console featuring 3 multi-axis encoders and an ultra-low latency ambient canvas.',
        deliverableSnippet: 'Auditory cognitive load analysis report (42 participant hours), ergonomic tactile matrix, and physical reach envelope schematics.',
        metrics: [
          { label: 'Observed Sessions', value: '42 hrs', context: 'Live studio mastering observations in Zurich & Berlin' },
          { label: 'Gaze Diversion', value: '-68%', context: 'Reduction in head turns toward auxiliary screens' },
          { label: 'Spatial Accuracy', value: '0.5°', context: 'Angular sound object placement precision' }
        ]
      },
      {
        stageNumber: '02',
        stageName: 'Problem Framing & Cognitive Boundary Modeling',
        objective: 'Frame how tactile feedback can replace visual confirmation without sacrificing spatial sound precision.',
        divergentApproaches: [
          'Linear parameter lists with numeric decibel stepping',
          'Spherical polar coordinate projection mapping with haptic resistance',
          'Hierarchical audio bus grouping with motorized faders'
        ],
        findingsAndFailures: 'Polar coordinates were conceptually sound but difficult for engineers accustomed to Cartesian left/right panning.',
        pivotDecision: 'Developed a dual-representation system: Cartesian coarse positioning on horizontal planes with automatic polar conversion for elevation and room dispersion.',
        deliverableSnippet: 'Interaction grammar specification defining 4 primary haptic states (neutral, detent, boundary stop, elastic springback).',
        metrics: [
          { label: 'Formative Tests', value: '18 runs', context: 'Rapid low-fidelity 3D foam and rotary encoder mockups' },
          { label: 'Cognitive Friction', value: '-41%', context: 'Reported mental effort in NASA-TLX workload evaluations' },
          { label: 'Encoding Precision', value: '1024 ppr', context: 'Optical encoder pulses per mechanical revolution' }
        ]
      },
      {
        stageNumber: '03',
        stageName: 'Low-Fidelity Prototyping & Iterative Usability Labs',
        objective: 'Stress-test 3 physical form factors alongside an electron-based software companion under tight production deadlines.',
        divergentApproaches: [
          'Prototype 1: Horizontal desktop deck with 8 motorized faders',
          'Prototype 2: Vertical console wing with touch ribbon strips',
          'Prototype 3: Compact weighted aluminum monolith with 3 assignable rotary detent knobs'
        ],
        findingsAndFailures: 'Motorized faders were noisy, introducing acoustic clicks that disrupted critical monitoring during low-volume mastering.',
        pivotDecision: 'Standardized on silent magnetic-bearing rotary encoders with programmable eddy-current haptic dampening.',
        deliverableSnippet: 'Working Arduino & Python test rig controlling Ableton Live and Pro Tools spatial panning via custom MIDI/OSC bridge.',
        metrics: [
          { label: 'Acoustic Noise', value: '<18 dB', context: 'Silent operation during ultra-sensitive microphone calibration' },
          { label: 'Latency', value: '1.8 ms', context: 'Physical knob actuation to spatial audio engine response' },
          { label: 'Pilot Retention', value: '100%', context: 'All 6 pilot engineers requested to retain unit post-trial' }
        ]
      },
      {
        stageNumber: '04',
        stageName: 'Design Systematics & High-Fidelity Telemetry',
        objective: 'Design an ultra-legible, monochrome OLED visual language readable from 1.5 meters under low studio illumination.',
        divergentApproaches: [
          'Full-color bitmap graphical spectrum analyzers',
          'High-contrast 1-bit vector vector scope with numeric decibel readout',
          'Skeuomorphic analog VU needles with simulated phosphor decay'
        ],
        findingsAndFailures: 'Color displays created peripheral distraction in darkened mastering suites. Skeuomorphic needles lacked spatial coordinate clarity.',
        pivotDecision: 'Adopted a strict high-contrast monochrome design system with custom condensed typographic numerals and 60fps micro-vector telemetry.',
        deliverableSnippet: 'Design system token library: 8 typography scales, 4 elevation levels, SVG vector glyphs, and embedded C++ rendering shaders.',
        metrics: [
          { label: 'Pixel Density', value: '326 ppi', context: 'Micro-OLED display embedded between rotary dials' },
          { label: 'Frame Pacing', value: '60 fps', context: 'Hardware-accelerated telemetry with zero frame drops' },
          { label: 'Dark Room Glare', value: '0 nits min', context: 'True black OLED background prevents visual glare' }
        ]
      },
      {
        stageNumber: '05',
        stageName: 'Production Delivery & Human-Factors Validation',
        objective: 'Validate production units in commercial acoustic environments and document long-term ergonomic efficacy.',
        divergentApproaches: [
          'Batch manufacturing with CNC aluminum casing',
          'Injection molded plastic enclosure with soft-touch coating',
          'Cast zinc chassis with bead-blasted ceramic finish'
        ],
        findingsAndFailures: 'Plastic enclosures lacked thermal stability and moved across desk surfaces under rapid one-handed dial rotation.',
        pivotDecision: 'Engineered solid 1.2kg milled aluminum chassis with custom high-friction silicone elastomer footpads.',
        deliverableSnippet: 'Comprehensive engineering handoff: STEP CAD models, firmware interaction timing diagrams, and QA verification checklist.',
        metrics: [
          { label: 'Task Speed', value: '+47%', context: 'Speed increase in multi-channel Dolby Atmos panning tasks' },
          { label: 'Auditory Fatigue', value: '-35%', context: 'Self-reported fatigue score after 8-hour mixing shifts' },
          { label: 'Production Units', value: '500+', context: 'Deployed to premier European sound studios in Year 1' }
        ]
      }
    ],
    evolution: {
      initialTitle: 'Iteration 1: Skeuomorphic Touch Interface (Failed)',
      initialDescription: 'An iPad companion app featuring virtual dials and 3D spatial grids. Users had to look back and forth between screens, causing fatigue and inaccurate panning.',
      initialDefects: [
        'No tactile muscle memory confirmation',
        'Required continuous visual gaze monitoring',
        'Unintended touch triggers while resting palms on desk',
        'Severe acoustic latency over Wi-Fi bridge'
      ],
      refinedTitle: 'Iteration 4: Milled Tactile Console + Ambient HUD (Shipped)',
      refinedDescription: 'Machined aluminum chassis with optical magnetic encoders, 1.8ms direct USB-C latency, and zero-distraction monochrome micro-OLED telemetry.',
      refinedBenefits: [
        'Instantaneous blind muscle memory navigation',
        'Physical magnetic detents communicate exact angle stops',
        'Zero-glare high-contrast display legible from peripheral vision',
        'Sub-2ms deterministic latency via embedded RTOS'
      ]
    },
    artifacts: [
      {
        id: 'aura-art-1',
        title: 'Tactile Reach Envelope & Studio Geometry Study',
        phase: 'Discovery',
        description: 'Biomechanical measurement of arm extension, wrist pronation, and desktop clearance across 24 professional mastering consoles.',
        type: 'sketch',
        keyTakeaway: 'The optimal interaction zone is within a 350mm radius from the engineer keyboard baseline.'
      },
      {
        id: 'aura-art-2',
        title: 'Rotary Detent & Magnetic Curve Specification',
        phase: 'Prototyping',
        description: 'Mathematical definition of tactile resistance curves across continuous, 24-step, and center-zero springback modes.',
        type: 'data-model',
        keyTakeaway: 'Variable magnetic resistance allows a single physical dial to represent both unbounded pan and bounded gain.'
      },
      {
        id: 'aura-art-3',
        title: 'Micro-OLED High-Contrast UI Component Tokens',
        phase: 'Delivery',
        description: '1-bit monochrome vector components optimized for crisp legibility on 128x64 pixel OLED panels.',
        type: 'spec',
        keyTakeaway: 'Omitting anti-aliasing on low-resolution monochrome displays yields 30% higher perceived sharpness.'
      }
    ],
    outcomes: [
      { metric: '+47%', label: 'Workflow Velocity', context: 'Measured across 64-channel spatial soundfield placement trials' },
      { metric: '0 ms', label: 'Tactile Latency', context: 'Direct physical feedback eliminates visual verification lag' },
      { metric: '100%', label: 'Adoption Rate', context: 'All participating pilot studios converted to permanent daily usage' }
    ],
    clientQuote: {
      quote: 'Verlaine’s methodology stripped away our assumptions about digital touchscreens. By grounding the design in physical muscle memory and restrained typography, Aura transformed from a cumbersome gadget into an indispensable studio instrument.',
      author: 'Dr. Marcel Hitz',
      title: 'VP of Hardware Architecture, Aura Sound Technologies'
    },
    tags: ['Spatial Computing', 'Hardware Ergonomics', 'Haptic Engineering', 'Design Systems']
  },
  {
    id: 'strata-finance',
    slug: 'strata-institutional-capital-platform',
    title: 'Strata // Institutional Capital Allocation & Risk Engine',
    headline: 'Condensing 140+ nested financial models into high-density, zero-latency decision workspaces for capital allocators.',
    client: 'Strata Global Partners, London & New York',
    year: '2024',
    discipline: 'Fintech & Data Systems',
    readingTimeMinutes: 9,
    heroImage: '/src/assets/images/casestudy_strata_finance_1794399898984.jpg',
    heroImageAlt: 'Minimalist editorial view of high-density institutional financial data visualization sheets alongside a sleek dark glass tablet',
    summary: 'A complete ground-up restructuring of an institutional investment terminal managing $18B in sovereign fund capital. Replaced fractured legacy desktop spreadsheets with a cohesive typographic data ecosystem operating at 60fps.',
    challenge: 'Portfolio managers were navigating between 6 separate legacy desktop tools, manual Excel macros, and Bloomberg feeds to model multi-asset portfolio rebalancing. Latency and data misalignment introduced costly decision delays during high-volatility market windows.',
    solutionOverview: 'We designed Strata as a high-density, keyboard-first financial canvas. Combining Swiss typographic discipline, strict tabular numeric alignment, and predictive scenario modeling, allocators can stress-test portfolio shocks in seconds.',
    designThinkingStages: [
      {
        stageNumber: '01',
        stageName: 'Contextual Inquiries on Active Trading Desks',
        objective: 'Shadow portfolio managers during live market openings to document cognitive bottlenecks in trade reconciliation.',
        divergentApproaches: [
          'Approach A: Conversational AI prompt interface for portfolio queries',
          'Approach B: High-density modular dashboard with customizable multi-monitor tiling',
          'Approach C: Mobile-first responsive tablet summary view'
        ],
        findingsAndFailures: 'Conversational prompts lacked deterministic trust; traders required immediate visibility of formulas and underlying asset weights. Mobile tablets were insufficient for multi-variable portfolio matrices.',
        pivotDecision: 'Focused entirely on ultra-dense desktop and dual-monitor multi-window orchestration with absolute tabular alignment.',
        deliverableSnippet: 'Decision journey map documenting 11 distinct micro-phases in sovereign wealth mandate allocation.',
        metrics: [
          { label: 'Trading Desks', value: '14 desks', context: 'London, Zurich, and Singapore desks observed' },
          { label: 'Tab Switches', value: '180 / hr', context: 'Average context switching observed in legacy setup' },
          { label: 'Discrepancy Rate', value: '4.2%', context: 'Error rate caused by copy-pasting between fragmented spreadsheets' }
        ]
      },
      {
        stageNumber: '02',
        stageName: 'Information Architecture & Tabular Hierarchy',
        objective: 'Define a single unified data schema capable of rendering 100,000 live cell updates without UI jank.',
        divergentApproaches: [
          'Dense standard HTML tables with infinite scroll virtualization',
          'Canvas-rendered WebGL data matrix with custom typography renderer',
          'Multi-level accordion tree view with lazy sub-tier expansion'
        ],
        findingsAndFailures: 'HTML DOM nodes degraded at 2,000 rows. Traditional virtual scrolling struggled with bi-directional spreadsheet keyboard navigation.',
        pivotDecision: 'Engineered a specialized virtual DOM matrix leveraging monospaced tabular numerals and differential DOM patching.',
        deliverableSnippet: 'Design system typography scale specifying JetBrains Mono metrics, baseline alignment grids, and semantic heat-map tints.',
        metrics: [
          { label: 'Row Throughput', value: '100k+', context: 'Concurrent securities tracked in live memory' },
          { label: 'Scroll Framerate', value: '60 fps', context: 'Silky smooth navigation across 500-column sheets' },
          { label: 'Memory Footprint', value: '<85 MB', context: 'Optimized memory usage compared to 1.2GB legacy client' }
        ]
      },
      {
        stageNumber: '03',
        stageName: 'Iterative Rapid Wireframing & Scenario Builders',
        objective: 'Iteratively prototype the "What-If" stress testing engine, allowing traders to simulate currency shocks.',
        divergentApproaches: [
          'Modal dialog wizard with multi-step inputs',
          'Split-screen side drawer with live preview diffing',
          'Integrated inline sandbox row overlays with undo/redo scrubbers'
        ],
        findingsAndFailures: 'Modal wizards blocked the underlying portfolio view, preventing comparative analysis. Traders lost mental orientation.',
        pivotDecision: 'Implemented an inline branch comparison mode where simulated portfolios appear as a ghost comparison baseline directly under real assets.',
        deliverableSnippet: 'Interactive Figma & React sandbox testing 12 historical macroeconomic crisis scenarios.',
        metrics: [
          { label: 'Simulation Time', value: '1.2s', context: 'Time to compute full $10B portfolio rebalance shock' },
          { label: 'Confidence Score', value: '96/100', context: 'Trader confidence in simulation fidelity' },
          { label: 'Time to Order', value: '-62%', context: 'Acceleration from hypothesis to order placement' }
        ]
      },
      {
        stageNumber: '04',
        stageName: 'Cognitive Stress Usability Validation',
        objective: 'Conduct simulated market crash drills to evaluate decision accuracy under extreme cognitive pressure.',
        divergentApproaches: [
          'Flashing red urgency alerts and audible alarms',
          'Quiet editorial typography with clear delta chips and severity rankings',
          'Color-coded heat maps with heavy saturation'
        ],
        findingsAndFailures: 'Flashing red UI induced panic and degraded mathematical reasoning. Heavy saturation caused eye strain after 30 minutes.',
        pivotDecision: 'Banished flashing alerts. Adopted subdued graphite palettes with surgical cinnabar accents reserved strictly for catastrophic breaches.',
        deliverableSnippet: 'Stress protocol handbook and visual ergonomics standard for high-frequency institutional terminals.',
        metrics: [
          { label: 'Simulated Drills', value: '28 drills', context: 'Conducted with veteran senior fund managers' },
          { label: 'Error Reductions', value: '-84%', context: 'Miscalculated allocation errors dropped dramatically' },
          { label: 'Clarity Rating', value: '4.9 / 5', context: 'Usability rating across institutional risk teams' }
        ]
      },
      {
        stageNumber: '05',
        stageName: 'Enterprise Rollout & Continuous Telemetry',
        objective: 'Deploy to $18B institutional fund teams and measure operational speedup across 12 months.',
        divergentApproaches: [
          'All-in-one cutover replacement',
          'Phased side-by-side migration with automated discrepancy audit',
          'Department-by-department trial'
        ],
        findingsAndFailures: 'All-in-one cutovers posed unacceptable regulatory compliance risks.',
        pivotDecision: 'Executed a 90-day shadow mode where Strata validated every trade alongside the legacy terminal.',
        deliverableSnippet: 'Production design system package, interactive keyboard shortcut overlay, and documentation guide.',
        metrics: [
          { label: 'Daily Volume', value: '$450M+', context: 'Capital successfully cleared through new interface daily' },
          { label: 'Onboarding Time', value: '2 days', context: 'Reduced from 3 weeks required on legacy system' },
          { label: 'System Uptime', value: '99.99%', context: 'Operational reliability maintained throughout rollout' }
        ]
      }
    ],
    evolution: {
      initialTitle: 'Iteration 1: Legacy Fragmented Spreadsheets',
      initialDescription: 'Disjointed Excel sheets with manual macro links, unvalidated formula cells, and conflicting versions emailed across trading desks.',
      initialDefects: [
        'Prone to silent copy-paste calculation corruptions',
        'No centralized audit trail for regulatory compliance',
        '4-minute latency to compute aggregate exposure risks',
        'Severe visual clutter with 15 conflicting font sizes'
      ],
      refinedTitle: 'Iteration 5: Strata Unified High-Density Workspace',
      refinedDescription: 'Strict Swiss typographical hierarchy, tabular monospaced numbers, sub-second stress testing, and integrated regulatory audit logs.',
      refinedBenefits: [
        'Single source of truth with immutable change ledger',
        'Instantaneous scenario modeling with visual ghost diffs',
        'High typographic legibility engineered for 12-hour workdays',
        'Keyboard-driven commands for sub-second trade execution'
      ]
    },
    artifacts: [
      {
        id: 'strata-art-1',
        title: 'Macro Exposure Matrix & Tabular Baseline Spec',
        phase: 'Systems',
        description: 'Complete layout rules for 500-column institutional financial tables with sticky headers, freeze columns, and 1px hairline dividers.',
        type: 'wireframe',
        keyTakeaway: 'Strict tabular numerals prevent number wandering across columnar scans.'
      },
      {
        id: 'strata-art-2',
        title: 'Scenario Simulation Ghost Diff Interaction Model',
        phase: 'Prototyping',
        description: 'Visual specification for comparing real vs hypothetical asset allocations using dashed typography and muted cinnabar deltas.',
        type: 'prototype',
        keyTakeaway: 'Showing proposed deltas directly inline reduces mental memory load by 70%.'
      },
      {
        id: 'strata-art-3',
        title: 'High-Density Ergonomic Color Contrast System',
        phase: 'Delivery',
        description: 'A 10-tier neutral slate palette maintaining 7:1 WCAG AAA contrast ratio across ambient light shifts.',
        type: 'spec',
        keyTakeaway: 'Using low-saturation background tints reduces ocular strain during high-stress market hours.'
      }
    ],
    outcomes: [
      { metric: '-62%', label: 'Allocation Turnaround', context: 'Time required from thesis formation to trade execution' },
      { metric: '-84%', label: 'Human Calculation Errors', context: 'Verified in sovereign wealth fund annual audit' },
      { metric: '$18B', label: 'Assets Under Governance', context: 'Institutional capital managed through the platform' }
    ],
    clientQuote: {
      quote: 'Verlaine treated financial data not as decoration, but as high-stakes architectural engineering. The clarity of the layout and the rigor of their iterative testing gave our partners unconditional confidence in market moments where seconds mean millions.',
      author: 'Alistair Vance-Croft',
      title: 'Managing General Partner, Strata Global'
    },
    tags: ['Fintech Systems', 'High-Density Data', 'Design Systems', 'Data Architecture']
  },
  {
    id: 'chronos-archive',
    slug: 'chronos-contemporary-ephemera-museum',
    title: 'Chronos // Museum of Contemporary Ephemera & Archival Preservation',
    headline: 'Preserving volatile digital culture through tactile web typography, non-linear curation, and semantic ephemera indexing.',
    client: 'Fondation d’Art Moderne & Archives Numériques, Basel',
    year: '2024',
    discipline: 'Archival & Editorial',
    readingTimeMinutes: 6,
    heroImage: '/src/assets/images/casestudy_museum_archive_1794399899590.jpg',
    heroImageAlt: 'Editorial monograph spread of a contemporary digital artifact museum archive showing tactile typographic book layout',
    summary: 'A digital monograph and living archive documenting early internet ephemera, demoscene artifacts, and extinct software formats. Built on principles of Swiss typography, archival preservation standards, and responsive reading serenity.',
    challenge: 'Digital artifacts (early interactive fiction, floppy disk operating systems, BBS logs) are decomposing at unprecedented rates. Traditional museum databases present them as sterile, text-heavy catalog cards that fail to convey the tactile culture and historical context of their creation.',
    solutionOverview: 'We created an editorial digital sanctuary. Visitors experience artifacts through curated historical monographs, interactive emulation sandboxes, and deep provenance timelines that elevate software code to cultural heritage.',
    designThinkingStages: [
      {
        stageNumber: '01',
        stageName: 'Archival Provenance & Curator Interviews',
        objective: 'Interview 16 digital archivists and conservators to define provenance metadata standards for transient digital art.',
        divergentApproaches: [
          'Standard Dublin Core archival database tabular search',
          '3D virtual museum gallery walkthrough',
          'Curated editorial monograph with deep typographic annotations'
        ],
        findingsAndFailures: '3D virtual galleries proved gimmicky and inaccessible on mobile devices. Standard databases felt cold and unapproachable to the general public.',
        pivotDecision: 'Developed a hybrid editorial publication where every exhibition is read like an art monograph, supported by rich interactive artifacts.',
        deliverableSnippet: 'Provenance taxonomy classifying media decay, software dependencies, and cultural significance indices.',
        metrics: [
          { label: 'Archivists Interviewed', value: '16 experts', context: 'Basel, Amsterdam, and Library of Congress curators' },
          { label: 'Artifacts Cataloged', value: '4,200+', context: 'Early web artworks, shareware, and magnetic media' },
          { label: 'Decay Risk Identified', value: '73%', context: 'Media formats facing imminent bit rot' }
        ]
      },
      {
        stageNumber: '02',
        stageName: 'Tactile Typographic Exploration & Grid Systems',
        objective: 'Establish a visual grammar that honors Swiss modernist print traditions while embracing dynamic web fluidity.',
        divergentApproaches: [
          'Strict brutalist typewriter monospace styling',
          'High-contrast luxury serif display paired with clean geometric sans',
          'Retro 8-bit pixel fonts and nostalgic retro skeuomorphism'
        ],
        findingsAndFailures: 'Nostalgic retro pixel fonts infantilized serious cultural artifacts, reducing history to novelty.',
        pivotDecision: 'Paired monumental editorial serif headlines with archival monospace catalog metadata, achieving solemn cultural authority.',
        deliverableSnippet: 'Typographic system guidelines with 12-column Swiss proportional grid and asymmetrical margin treatments.',
        metrics: [
          { label: 'Readability Index', value: '98%', context: 'Flesch reading ease across long-form curatorial essays' },
          { label: 'Grid Fidelity', value: '12 cols', context: 'Proportional layout adapting seamlessly across breakpoints' },
          { label: 'Web Font Weight', value: '<48 KB', context: 'Sub-setted variable fonts for instantaneous page paint' }
        ]
      },
      {
        stageNumber: '03',
        stageName: 'Interactive Preservation Sandbox & Emulation',
        objective: 'Embed zero-install WebAssembly emulators into editorial essays so readers can interact with living software artifacts.',
        divergentApproaches: [
          'Embedded video captures of old software',
          'Static screenshot galleries with technical specifications',
          'In-browser WASM micro-emulators running original binary code'
        ],
        findingsAndFailures: 'Video captures failed to convey the interactive joy and tactile friction of early software mechanics.',
        pivotDecision: 'Engineered an on-demand WASM sandbox that boots antique operating systems in under 800ms upon user intent.',
        deliverableSnippet: 'Sandboxed iframe runner with responsive keyboard re-mapping and retro display phosphor shaders.',
        metrics: [
          { label: 'Emulator Boot', value: '650 ms', context: 'Cold start boot time for vintage Macintosh & MS-DOS software' },
          { label: 'Dwell Time', value: '9m 40s', context: 'Average visitor engagement per curatorial exhibit' },
          { label: 'Interaction Rate', value: '82%', context: 'Visitors who actively ran interactive software exhibits' }
        ]
      },
      {
        stageNumber: '04',
        stageName: 'Archival Search & Semantic Lineage Mapping',
        objective: 'Design non-linear discovery paths connecting contemporary digital tools back to their historical ancestors.',
        divergentApproaches: [
          'Chronological flat timeline slider',
          'Interactive force-directed genealogical node graph',
          'Curated thematic journeys with lateral cross-references'
        ],
        findingsAndFailures: 'Node graphs quickly degenerated into hairball visualizations that overwhelmed casual readers.',
        pivotDecision: 'Created "Lineage Threads": clean horizontal typographic chains tracing concepts (e.g., Hypertext -> HyperCard -> WorldWideWeb).',
        deliverableSnippet: 'Interactive lineage explorer with smooth slide-over contextual dossiers.',
        metrics: [
          { label: 'Lineage Paths', value: '48 threads', context: 'Curated historical design evolution storylines' },
          { label: 'Exploration Depth', value: '4.6 pages', context: 'Average exhibit paths traversed per session' },
          { label: 'Zero Results Rate', value: '0.2%', context: 'Search relevance optimizations' }
        ]
      },
      {
        stageNumber: '05',
        stageName: 'Exhibition Launch & International Archival Acclaim',
        objective: 'Launch the public archive and establish open-source metadata standards for institutional preservation.',
        divergentApproaches: [
          'Subscription-only academic access',
          'Open-access public archive with downloadable archival preservation packs',
          'Physical gallery installation companion only'
        ],
        findingsAndFailures: 'Gating cultural heritage behind paywalls conflicted with democratic preservation values.',
        pivotDecision: 'Released the entire archive as an open-access public cultural trust under Creative Commons licenses.',
        deliverableSnippet: 'Open-source web archive boilerplate and digital curation handbook for university libraries.',
        metrics: [
          { label: 'Global Readers', value: '380k+', context: 'Unique visits in the first 6 months post-launch' },
          { label: 'Museum Citations', value: '24', context: 'Referenced by institutions including MoMA and Tate Modern' },
          { label: 'Lighthouse Score', value: '100/100', context: 'Performance, Accessibility, and Best Practices' }
        ]
      }
    ],
    evolution: {
      initialTitle: 'Iteration 1: Flat Database Record View',
      initialDescription: 'A standard library search index displaying raw metadata rows, tiny thumbnails, and technical error logs.',
      initialDefects: [
        'Sterile and uninviting to non-specialist visitors',
        'Lacked historical narrative and emotional gravity',
        'Could not execute original interactive software',
        'Unusable on mobile touch devices'
      ],
      refinedTitle: 'Iteration 4: Living Editorial Monograph & Living Sandbox',
      refinedDescription: 'Museum-grade typography, responsive reading layout, on-demand browser emulation, and rich curatorial storytelling.',
      refinedBenefits: [
        'Immersive long-form reading experience akin to an art book',
        'Hands-on interactive interaction with living digital heritage',
        'Seamless responsive reading across desktop, tablet, and mobile',
        'Instantaneous load times with lazy asset hydration'
      ]
    },
    artifacts: [
      {
        id: 'chronos-art-1',
        title: 'Swiss Archival Typographic Scale & Modular Grid',
        phase: 'Design',
        description: 'Proportional type scale establishing relationship between monumental serif headers, editorial commentary, and monospaced catalog entries.',
        type: 'spec',
        keyTakeaway: 'Strict baseline rhythms create an undeniable sense of permanence and scholarly authority.'
      },
      {
        id: 'chronos-art-2',
        title: 'Provenance Dossier Sliding Drawer Architecture',
        phase: 'Prototyping',
        description: 'Lateral drawer UX allowing readers to inspect raw binary hashes and curatorial field notes without losing reading position.',
        type: 'wireframe',
        keyTakeaway: 'Preserving reading state during metadata inspection keeps visitors immersed in the narrative.'
      },
      {
        id: 'chronos-art-3',
        title: 'Zero-Install WebAssembly Emulation Container',
        phase: 'Delivery',
        description: 'Technical sandboxing architecture allowing safe in-browser execution of legacy machine code with custom CRT phosphor filters.',
        type: 'prototype',
        keyTakeaway: 'Tactile interaction with historic software generates 4x greater emotional retention than static imagery.'
      }
    ],
    outcomes: [
      { metric: '380k+', label: 'Global Readers', context: 'Engaged with preserved digital culture in Year 1' },
      { metric: '9m 40s', label: 'Average Session Dwell', context: 'Reflects deep editorial reading and software exploration' },
      { metric: '100', label: 'Lighthouse Performance', context: 'Blazing fast load times despite rich interactive emulators' }
    ],
    clientQuote: {
      quote: 'Verlaine gave digital history the dignity of physical sculpture. They proved that a digital archive does not need to look like an inventory database—it can be as evocative, thoughtful, and enduring as a classic monograph.',
      author: 'Prof. Simon Keller',
      title: 'Chief Curator, Fondation d’Art Moderne & Archives Numériques'
    },
    tags: ['Archival Systems', 'Editorial Typography', 'Museum UX', 'Cultural Preservation']
  }
];
