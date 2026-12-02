export interface CredentialEntry {
  id: string;
  title: string;
  provider: string;
  logoType:
    | 'meta'
    | 'google'
    | 'skillindia'
    | 'hubspot'
    | 'upgrad'
    | 'linkedin'
    | 'chatgpt'
    | 'claude'
    | 'uniathena'
    | 'semrush';
  description?: string;
  documentFilename?: string;
}

export const CURATED_CREDENTIALS: CredentialEntry[] = [
  {
    id: 'meta-ads-blueprint',
    title: 'META ADS & PAID SOCIAL',
    provider: 'Meta Blueprint',
    logoType: 'meta',
    description:
      'Meta Ads Manager campaign structure, pixel tracking, creative testing, and full-funnel ROAS optimization.',
    documentFilename: 'Meta_Blueprint_Media_Buying.pdf',
  },
  {
    id: 'google-digital-certification',
    title: 'GOOGLE DIGITAL CERTIFICATION',
    provider: 'Google',
    logoType: 'google',
    description: 'Digital fundamentals, data-driven optimization, search dynamics, and digital audience growth.',
    documentFilename: 'Google_Digital_Certification.pdf',
  },
  {
    id: 'chatgpt-certified',
    title: 'CHATGPT CERTIFIED',
    provider: 'OpenAI',
    logoType: 'chatgpt',
    description: 'Advanced prompt engineering, retrieval-augmented research, workflow automation, and generative text systems.',
    documentFilename: 'ChatGPT_Certified_Prompt_Engineering.pdf',
  },
  {
    id: 'claude-certified',
    title: 'CLAUDE CERTIFIED',
    provider: 'Anthropic',
    logoType: 'claude',
    description: 'Large language model steering, systemic editorial reasoning, constitutional AI principles, and structured synthesis.',
    documentFilename: 'Claude_Anthropic_Certified.pdf',
  },
  {
    id: 'social-media-i-ii-hubspot',
    title: 'SOCIAL MEDIA CERTIFIED I & II',
    provider: 'HubSpot Academy',
    logoType: 'hubspot',
    description: 'Social media strategy, listening, audience engagement, content amplification, and campaign measurement.',
    documentFilename: 'HubSpot_Social_Media_Certified.pdf',
  },
  {
    id: 'ai-search-semrush',
    title: 'AI SEARCH OPERATING SYSTEM',
    provider: 'Semrush Academy',
    logoType: 'semrush',
    description: 'Generative search algorithms, search engine intelligence, semantic authority, and search visibility.',
    documentFilename: 'Semrush_Academy_AI_Search_Operating_System.pdf',
  },
  {
    id: 'consumer-behavior-upgrad',
    title: 'CONSUMER BEHAVIOUR',
    provider: 'upGrad',
    logoType: 'upgrad',
    description: 'Consumer psychology, behavioral economics, qualitative audience research, and purchase decision heuristics.',
    documentFilename: 'UpGrad_Introduction_to_Consumer_Behavior.pdf',
  },
  {
    id: 'digital-marketing-skill-india',
    title: 'DIGITAL MARKETING',
    provider: 'Skill India & Reliance',
    logoType: 'skillindia',
    description: 'Comprehensive digital marketing strategies, campaign orchestration, and performance metrics.',
    documentFilename: 'Reliance_Foundation_Certificate_Course_Digital_Marketing.pdf',
  },
  {
    id: 'content-marketing-hubspot',
    title: 'CONTENT MARKETING',
    provider: 'HubSpot Academy',
    logoType: 'hubspot',
    description: 'Editorial creation frameworks, content strategy, storytelling systems, and multi-channel publication.',
    documentFilename: 'HubSpot_Content_Marketing_Certified.pdf',
  },
  {
    id: 'strategic-thinking-linkedin',
    title: 'STRATEGIC THINKING',
    provider: 'LinkedIn Learning',
    logoType: 'linkedin',
    description: 'Macro-environmental analysis, strategic framing, problem structuring, and long-term positioning.',
    documentFilename: 'LinkedInLearning_Strategic_Thinking.pdf',
  },
  {
    id: 'brand-strategy-linkedin',
    title: 'BRAND STRATEGY',
    provider: 'LinkedIn Learning',
    logoType: 'linkedin',
    description: 'Brand positioning, core conviction framing, value propositions, and market differentiation.',
    documentFilename: 'LinkedInLearning_Create_a_Brand_Strategy.pdf',
  },
  {
    id: 'inbound-certified-hubspot',
    title: 'INBOUND CERTIFIED',
    provider: 'HubSpot Academy',
    logoType: 'hubspot',
    description: 'Inbound philosophy, customer journey mapping, lead nurturing, and relationship cultivation.',
    documentFilename: 'HubSpot_Inbound_Certified.pdf',
  },
  {
    id: 'administrative-assistance-linkedin',
    title: 'ADMINISTRATIVE ASSISTANCE',
    provider: 'Microsoft & LinkedIn',
    logoType: 'linkedin',
    description: 'Executive workflows, communication governance, organizational systems, and operational excellence.',
    documentFilename: 'LinkedIn_Microsoft_Career_Essentials_Administrative_Assistance.pdf',
  },
  {
    id: 'social-media-uniathena',
    title: 'SOCIAL MEDIA MARKETING',
    provider: 'UniAthena / Cambridge CIQ',
    logoType: 'uniathena',
    description: 'International marketing communications, platform algorithms, and brand engagement.',
    documentFilename: 'UniAthena_Basics_of_Social_Media_Marketing.pdf',
  },
];
