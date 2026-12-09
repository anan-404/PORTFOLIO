export type ProofNote = { phrase: string; label: string };

export type VoicePlatform = 'LinkedIn' | 'Instagram' | 'Facebook' | 'Pinterest' | 'Substack' | 'Website';

interface VoiceCaseStudy {
  id: string;
  title: string;
  scope: string;
  status: 'Under NDA' | 'Confidential';
  voice: string;
  formats: readonly string[];
  platforms: readonly VoicePlatform[];
  archetype: string;
  targetAudience: string;
  summary: string;
  startingPoint: string;
  discovery: string;
  approach: string;
  examples: readonly { label: string; problem: string; before: string; after: string; change: string; notes: readonly ProofNote[] }[];
  outcome: string;
}

// Private portfolio draft. Review each case and excerpt for clearance before publishing.
export const voiceCaseStudies = [
  {
    id: 'b2b-saas-founder',
    title: 'B2B SaaS Founder',
    scope: 'Founder posts and essays',
    status: 'Under NDA',
    voice: 'Plainspoken operator with a long view',
    formats: ['Posts', 'Essays', 'Brand voice guide'],
    platforms: ['LinkedIn', 'Instagram', 'Website', 'Substack'],
    archetype: 'The Sage + The Visionary',
    targetAudience: 'SaaS founders, product teams, and software buyers.',
    summary: 'Product-call observations became sharp LinkedIn posts and longer Substack essays.',
    startingPoint: 'In product calls, he had strong opinions. On LinkedIn, those opinions disappeared into polite posts about alignment, scale, and whatever the rest of the industry was saying.',
    discovery: 'I worked from short voice notes after calls and the language he used with engineers. He made his best points when he was explaining a decision, especially one he disagreed with.',
    approach: 'LinkedIn got the immediate operator take: one decision and why it mattered. Substack gave him room to follow an argument about where the industry was headed.',
    examples: [
      {
        label: 'LinkedIn · Product roadmaps',
        problem: 'The posts avoided saying what a founder actually had to choose.',
        before: 'We listen closely to top customers and build their feedback into our roadmap.',
        after: 'Telling one loud customer no risks this quarter. Building what they asked for quietly mortgages the next three years of the product.',
        notes: [
          { phrase: 'Telling one loud customer no', label: 'Name the decision' },
          { phrase: 'quietly mortgages the next three years of the product', label: 'Show what it costs' },
        ],
        change: 'Put the choice out in the open: protect this quarter or protect the product.',
      },
      {
        label: 'LinkedIn · Feature requests',
        problem: 'The draft made more charts sound like the answer.',
        before: 'We\'re adding more charts so teams can see everything in one place.',
        after: 'Customers ask for dashboards because charts look like control. The better product gives them the one number that settles the decision and leaves the rest out.',
        notes: [
          { phrase: 'charts look like control', label: 'Say why they asked' },
          { phrase: 'the one number that settles the decision', label: 'Give them the useful number' },
        ],
        change: 'Made the decision the point of the post. A buyer can see what the founder would leave out and why.',
      },
      {
        label: 'Substack · Essay opening',
        problem: 'The pitch counted time saved at one desk and ignored the work it passed to another.',
        before: 'Our software saves users time by making routine tasks faster.',
        after: 'We still judge software by the minutes it saves one person, ignoring the hour the next person spends checking the work. Software only gets faster when the handoff needs less verification.',
        notes: [
          { phrase: 'the next person spends checking the work', label: 'Count the hidden work' },
          { phrase: 'the handoff needs less verification', label: 'Measure the whole handoff' },
        ],
        change: 'Followed the work to the next person. Now readers can ask whether the whole team got faster.',
      },
    ],
    outcome: 'I put his product judgment on the record. His inbox shifted from cold pitches to conversations with buyers, peers, and investors about his ideas.',
  },
  {
    id: 'edtech-founder',
    title: 'EdTech Founder',
    scope: 'Personal brand & creative direction',
    status: 'Under NDA',
    voice: 'Teacher who makes the hard part click',
    formats: ['Posts', 'Visual direction', 'Voice guide'],
    platforms: ['LinkedIn', 'Instagram', 'Facebook', 'Website'],
    archetype: 'The Magician',
    targetAudience: 'Teachers, parents, and people who build online courses.',
    summary: 'Learner stories replaced generic education trends on the founder and company feeds.',
    startingPoint: 'Both feeds leaned on broad predictions and glossy AI artwork. The posts said plenty about the future of education, but gave educators little to respond to.',
    discovery: 'I listened for the analogies the founder used without prompting and the moments he kept coming back to when he talked about students.',
    approach: 'Pair a plain visual with a first-person observation about a real learning problem. For example, look at what happens halfway through a course, when a motivated learner starts falling behind.',
    examples: [
      {
        label: 'LinkedIn · Why learners stop',
        problem: 'Saying students needed to stay motivated gave teachers nothing to try.',
        before: 'Keeping learners engaged starts with building strong study habits.',
        after: 'Look at the first assignment students have to do alone. If that\'s where submissions drop, try showing them how to start it.',
        notes: [
          { phrase: 'the first assignment students have to do alone', label: 'Find the place they stall' },
          { phrase: 'showing them how to start it', label: 'Give the teacher a next step' },
        ],
        change: 'Swapped advice about motivation for one place a teacher can look and one change they can try.',
      },
      {
        label: 'Instagram · Learning visual',
        problem: 'The visual was about the future of learning. The caption didn\'t show what happens in an actual class.',
        before: 'Five reasons the future of learning is here.',
        after: 'You finish the lesson. You open the assignment. You have no idea what to type first. That\'s the bit I\'d teach again.',
        notes: [
          { phrase: 'You have no idea what to type first', label: 'Name the awkward moment' },
          { phrase: 'the bit I\'d teach again', label: 'Show how the founder responds' },
        ],
        change: 'Put a familiar screen and a real learning snag in the same frame. The founder sounds like someone who\'s taught the lesson.',
      },
      {
        label: 'Website · How a lesson works',
        problem: 'The page said the lessons were practical without showing what a learner would do.',
        before: 'We make learning practical with real-world examples.',
        after: 'First, I\'ll work through an example with you. Then you\'ll try a new one on your own and see where you get stuck.',
        notes: [
          { phrase: 'I\'ll work through an example with you', label: 'Show what happens first' },
          { phrase: 'try a new one on your own', label: 'Say what the learner does' },
        ],
        change: 'Described what happens in the lesson so a parent or learner can picture it before signing up.',
      },
    ],
    outcome: 'I turned a quiet LinkedIn feed into a place where educators, parents, and operators shared what they were seeing with learners.',
  },
  {
    id: 'real-estate-founder',
    title: 'Real Estate Founder',
    scope: 'Founder voice & content system',
    status: 'Under NDA',
    voice: 'Calm, observant, protective of the buyer',
    formats: ['Posts', 'Content plan', 'Voice guide'],
    platforms: ['LinkedIn', 'Instagram', 'Facebook', 'Website'],
    archetype: 'The Grounded Advisor',
    targetAudience: 'Homebuyers comparing flats and figuring out what they can afford.',
    summary: 'Built a voice around the advice he already gave buyers away from the sales floor.',
    startingPoint: 'The founder had a word-of-mouth business but barely wrote online. The loud hooks and manufactured urgency he saw elsewhere in real estate were exactly what he wanted to avoid.',
    discovery: 'His voice was clearest in what he noticed during a site visit and what he warned buyers about when there was no sale to make.',
    approach: 'A short weekly conversation fed three recurring topics: what buyers miss on site visits, what a local market change means in practice, and what he learned from deals he took or walked away from.',
    examples: [
      {
        label: 'LinkedIn · When to walk away',
        problem: 'The usual sales hook asked buyers to hurry. His actual advice was often to slow down.',
        before: 'Good flats go fast. If you like one, make an offer today.',
        after: 'I told a buyer to walk away from a great-looking flat. The paperwork showed a recurring charge that pushed it past what they\'d agreed they could spend.',
        notes: [
          { phrase: 'I told a buyer to walk away', label: 'Lead with the hard advice' },
          { phrase: 'a recurring charge', label: 'Point to what changed the price' },
        ],
        change: 'Showed the founder making a call that could cost him a sale. The buyer\'s budget came first.',
      },
      {
        label: 'Instagram · What to check on a visit',
        problem: 'A polished walkthrough never showed what the buyer\'s weekday would feel like.',
        before: 'Come see this beautiful home in a well-connected neighbourhood.',
        after: 'If you like the flat on a Sunday, go back at six on a weekday. Walk from the station. That\'s the trip you\'re buying, too.',
        notes: [
          { phrase: 'go back at six on a weekday', label: 'Give a specific time' },
          { phrase: 'Walk from the station', label: 'Make the advice testable' },
        ],
        change: 'Gave buyers a check they can do themselves instead of asking them to trust the listing.',
      },
      {
        label: 'Facebook · Comparing two prices',
        problem: 'The listing price left buyers to work out what they\'d actually pay.',
        before: 'Great value in a prime location. Message for details.',
        after: 'Put the two quotes side by side. Ask what\'s included in each one, then write down parking and monthly maintenance on separate lines.',
        notes: [
          { phrase: 'Put the two quotes side by side', label: 'Start with a simple action' },
          { phrase: 'parking and monthly maintenance', label: 'Name the costs to compare' },
        ],
        change: 'Turned \'great value\' into a short checklist buyers can use before calling.',
      },
    ],
    outcome: 'I helped him build trust before the first meeting. Buyers and referrals came in already familiar with how he judged a deal.',
  },
  {
    id: 'streetwear-label',
    title: 'Streetwear Label',
    scope: 'Brand voice and content planning',
    status: 'Confidential',
    voice: 'Independent, restrained, grounded in the culture',
    formats: ['Product copy', 'Social copy', 'Voice guide'],
    platforms: ['Website', 'Instagram', 'Facebook', 'LinkedIn', 'Pinterest'],
    archetype: 'The Outlaw',
    targetAudience: 'Independent streetwear buyers.',
    summary: 'Gave the label a consistent voice without making every drop sound the same.',
    startingPoint: 'The clothes had a point of view, but the feed switched between rebellion, luxury mimicry, and whatever audio was trending.',
    discovery: 'I went back to why the label existed: the scenes the founders came from, how they talked about clothes, and what they pushed back on in mainstream fashion.',
    approach: 'Built guidelines for phrasing, pacing, and how copy sits beside the images. Then gave the team three places to start when planning content: drops, culture, and craft.',
    examples: [
      {
        label: 'Instagram · New drop',
        problem: 'The caption sounded like any launch and could have gone under any photo.',
        before: 'Our boldest drop yet. Don\'t miss it.',
        after: 'Wide through the leg, straight at the ankle. The new trousers are out.',
        notes: [
          { phrase: 'Wide through the leg', label: 'Describe the cut' },
          { phrase: 'straight at the ankle', label: 'Give the photo a detail to prove' },
        ],
        change: 'Gave the caption two things the photo can prove: the shape through the leg and how it falls at the ankle.',
      },
      {
        label: 'Website · Product page',
        problem: 'The description called the details premium without explaining what they did.',
        before: 'Premium details meet an elevated everyday silhouette.',
        after: 'The pocket sits higher so your keys don\'t hit your knee when you walk.',
        notes: [
          { phrase: 'The pocket sits higher', label: 'Name the design choice' },
          { phrase: 'your keys don\'t hit your knee', label: 'Say why it matters when worn' },
        ],
        change: 'Explained one design choice in terms of how the trousers feel to wear.',
      },
      {
        label: 'Pinterest · Outfit caption',
        problem: 'The caption talked about attitude but gave people nothing to take from the image.',
        before: 'Made for the ones who refuse to fit in.',
        after: 'Wide black trousers, a white tee, and the shoes you already wear out.',
        notes: [
          { phrase: 'Wide black trousers, a white tee', label: 'Show the outfit' },
          { phrase: 'the shoes you already wear out', label: 'Make it easy to try' },
        ],
        change: 'Wrote the outfit as someone would put it together at home, without turning the caption into a slogan.',
      },
    ],
    outcome: 'I gave the team a voice guide and a plan they could reuse across drops without starting from scratch or leaning on trends.',
  },
] satisfies readonly VoiceCaseStudy[];