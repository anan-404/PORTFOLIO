export const designCategories = ['Posters & lettering', 'Fashion & product', 'Metal studies'] as const;

type DesignCategory = (typeof designCategories)[number];

export interface DesignSeries {
  slug: string;
  title: string;
  category: DesignCategory;
  format: string;
  note: string;
  mat: string;
  featured?: boolean;
  coverRatio: string;
  plates: string[];
}

// Each series has a small cover and numbered full-size plates in public/assets/design.
export const designSeries: DesignSeries[] = [
  {
    slug: 'halos-and-horns',
    title: 'Halos and Horns',
    category: 'Posters & lettering',
    format: 'Streetwear identity',
    note: 'The walking figure crosses the oversized headline. The second piece strips the identity down to its wordmark.',
    mat: '#0a101b',
    featured: true,
    coverRatio: '1054 / 1492',
    plates: [
      'A blue Halos and Horns poster layers a walking figure over condensed lettering.',
      'White Halos and Horns lettering with a lightning bolt on black.',
    ],
  },
  {
    slug: 'acid-lettering',
    title: 'Acid Lettering',
    category: 'Posters & lettering',
    format: 'Lettering & apparel',
    note: 'A circular wordmark bends two rows of letters into a single shape. The T-shirt shows how it reads at a distance.',
    mat: '#111111',
    coverRatio: '1',
    plates: [
      'Acid-yellow lettering curves into a circle on black.',
      'The yellow circular wordmark printed across a black T-shirt.',
    ],
  },
  {
    slug: 'legacy',
    title: 'Legacy',
    category: 'Posters & lettering',
    format: 'Typographic study',
    note: 'A translucent, iridescent form distorts the lettering underneath while the outer letters hold their shape.',
    mat: '#110a26',
    coverRatio: '1',
    plates: [
      'A purple and blue glass-like form refracts the white Legacy lettering.',
    ],
  },
  {
    slug: 'roman-xii-denim',
    title: 'Roman XII Denim',
    category: 'Fashion & product',
    format: 'Campaign graphics',
    note: 'The launch cover introduces the cut. Two follow-up layouts carry the denim story into everyday settings.',
    mat: '#c9c4bb',
    featured: true,
    coverRatio: '4 / 5',
    plates: [
      'Roman XII New Arrival cover with a low-angle view of wide-leg denim.',
      'A model in light denim leans against a railing beside the Effortless Now headline.',
      'A model in a black T-shirt and denim beside the words Baggy by choice. Comfort by design.',
    ],
  },
  {
    slug: 'studio-looks',
    title: 'Studio Looks',
    category: 'Fashion & product',
    format: 'AI fashion studies',
    note: 'Three looks share a quiet studio setting. Pose, silhouette and accessories distinguish each outfit.',
    mat: '#d1ccc8',
    coverRatio: '2 / 3',
    plates: [
      'A seated model in a burgundy striped polo, dark denim and loafers.',
      'A model in a blue checked top and black wrap skirt holds a small bag.',
      'A front-facing model wears a black sleeveless top and skirt with a pale handbag.',
    ],
  },
  {
    slug: 'shampoo-still-life',
    title: 'Shampoo Still Life',
    category: 'Fashion & product',
    format: 'AI product concept',
    note: 'The clear pump bottle picks up the warm light from the towels and brush. Small hand-drawn details give the label its voice.',
    mat: '#d7c9b7',
    coverRatio: '1344 / 1776',
    plates: [
      'A clear shampoo bottle with an illustrated label in sunlight beside a brush and towels.',
    ],
  },
  {
    slug: 'engraved-charms',
    title: 'Engraved Charms',
    category: 'Metal studies',
    format: 'Digital ornament',
    note: 'An ornate initial and a figurative charm share a red ground. Silver highlights describe the edges of both forms.',
    mat: '#390908',
    featured: true,
    coverRatio: '1',
    plates: [
      'An ornamental silver letter A against a red-to-black gradient.',
      'A cropped silver figure with an articulated arm and engraved drapery on red.',
    ],
  },
  {
    slug: 'chrome-in-motion',
    title: 'Chrome in Motion',
    category: 'Metal studies',
    format: 'Sculptural studies',
    note: 'Two dancing figures explore balance through silhouette. Black grounds bring out the fine detail in the metal.',
    mat: '#080808',
    coverRatio: '3 / 4',
    plates: [
      'A reflective Nataraja figure dancing within a circular frame.',
      'A silver-toned Ganesha in a dancing pose on a small pedestal.',
    ],
  },
  {
    slug: 'seal-impressions',
    title: 'Seal Impressions',
    category: 'Metal studies',
    format: 'Digital relief',
    note: 'A seated motif appears first in an aged round medallion and then on a polished square tablet. The pairing shows how finish changes the same subject.',
    mat: '#0d0d0d',
    coverRatio: '1',
    plates: [
      'A weathered round medallion with a seated figure surrounded by animals.',
      'A square polished relief with a seated figure and animal motifs.',
    ],
  },
];
