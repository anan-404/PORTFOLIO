export const designCategories = ['Posters & lettering', 'Fashion & product', 'Metal studies'] as const;

type DesignCategory = (typeof designCategories)[number];

export interface DesignImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface DesignSeries {
  slug: string;
  title: string;
  category: DesignCategory;
  note: string;
  featured?: boolean;
  cover: DesignImage;
  plates: DesignImage[];
}

// Each series has a small cover and numbered full-size plates in public/assets/design.
export const designSeries: DesignSeries[] = [
  {
    slug: 'halos-and-horns',
    title: 'Halos and Horns',
    category: 'Posters & lettering',
    note: 'The walking figure crosses the oversized headline. The second piece strips the identity down to its wordmark.',
    featured: true,
    cover: {
      src: '/assets/design/halos-and-horns-cover.webp',
      alt: 'A blue Halos and Horns poster layers a walking figure over condensed lettering.',
      width: 509,
      height: 720,
    },
    plates: [
      {
        src: '/assets/design/halos-and-horns-1.webp',
        alt: 'A blue Halos and Horns poster layers a walking figure over condensed lettering.',
        width: 1054,
        height: 1492,
      },
      {
        src: '/assets/design/halos-and-horns-2.webp',
        alt: 'White Halos and Horns lettering with a lightning bolt on black.',
        width: 800,
        height: 800,
      },
    ],
  },
  {
    slug: 'acid-lettering',
    title: 'Acid Lettering',
    category: 'Posters & lettering',
    note: 'A circular wordmark bends two rows of letters into a single shape. The T-shirt shows how it reads at a distance.',
    cover: {
      src: '/assets/design/acid-lettering-cover.webp',
      alt: 'Acid-yellow lettering curves into a circle on black.',
      width: 620,
      height: 620,
    },
    plates: [
      {
        src: '/assets/design/acid-lettering-1.webp',
        alt: 'Acid-yellow lettering curves into a circle on black.',
        width: 800,
        height: 800,
      },
      {
        src: '/assets/design/acid-lettering-2.webp',
        alt: 'The yellow circular wordmark printed across a black T-shirt.',
        width: 800,
        height: 800,
      },
    ],
  },
  {
    slug: 'legacy',
    title: 'Legacy',
    category: 'Posters & lettering',
    note: 'A translucent, iridescent form distorts the lettering underneath while the outer letters hold their shape.',
    cover: {
      src: '/assets/design/legacy-cover.webp',
      alt: 'A purple and blue glass-like form refracts the white Legacy lettering.',
      width: 620,
      height: 620,
    },
    plates: [
      {
        src: '/assets/design/legacy-1.webp',
        alt: 'A purple and blue glass-like form refracts the white Legacy lettering.',
        width: 800,
        height: 800,
      },
    ],
  },
  {
    slug: 'roman-xii-denim',
    title: 'Roman XII Denim',
    category: 'Fashion & product',
    note: 'The launch cover introduces the cut. Two follow-up layouts carry the denim story into everyday settings.',
    featured: true,
    cover: {
      src: '/assets/design/roman-xii-denim-cover.webp',
      alt: 'Roman XII New Arrival cover with a low-angle view of wide-leg denim.',
      width: 576,
      height: 720,
    },
    plates: [
      {
        src: '/assets/design/roman-xii-denim-1.webp',
        alt: 'Roman XII New Arrival cover with a low-angle view of wide-leg denim.',
        width: 1080,
        height: 1350,
      },
      {
        src: '/assets/design/roman-xii-denim-2.webp',
        alt: 'A model in light denim leans against a railing beside the Effortless Now headline.',
        width: 1080,
        height: 1350,
      },
      {
        src: '/assets/design/roman-xii-denim-3.webp',
        alt: 'A model in a black T-shirt and denim beside the words Baggy by choice. Comfort by design.',
        width: 1080,
        height: 1350,
      },
    ],
  },
  {
    slug: 'studio-looks',
    title: 'Studio Looks',
    category: 'Fashion & product',
    note: 'Three looks share a quiet studio setting. Pose, silhouette and accessories distinguish each outfit.',
    cover: {
      src: '/assets/design/studio-looks-cover.webp',
      alt: 'A seated model in a burgundy striped polo, dark denim and loafers.',
      width: 480,
      height: 720,
    },
    plates: [
      {
        src: '/assets/design/studio-looks-1.webp',
        alt: 'A seated model in a burgundy striped polo, dark denim and loafers.',
        width: 1024,
        height: 1536,
      },
      {
        src: '/assets/design/studio-looks-2.webp',
        alt: 'A model in a blue checked top and black wrap skirt holds a small bag.',
        width: 1024,
        height: 1536,
      },
      {
        src: '/assets/design/studio-looks-3.webp',
        alt: 'A front-facing model wears a black sleeveless top and skirt with a pale handbag.',
        width: 1024,
        height: 1536,
      },
    ],
  },
  {
    slug: 'shampoo-still-life',
    title: 'Shampoo Still Life',
    category: 'Fashion & product',
    note: 'The clear pump bottle picks up the warm light from the towels and brush. Small hand-drawn details give the label its voice.',
    cover: {
      src: '/assets/design/shampoo-still-life-cover.webp',
      alt: 'A clear shampoo bottle with an illustrated label in sunlight beside a brush and towels.',
      width: 545,
      height: 720,
    },
    plates: [
      {
        src: '/assets/design/shampoo-still-life-1.webp',
        alt: 'A clear shampoo bottle with an illustrated label in sunlight beside a brush and towels.',
        width: 1211,
        height: 1600,
      },
    ],
  },
  {
    slug: 'engraved-charms',
    title: 'Engraved Charms',
    category: 'Metal studies',
    note: 'An ornate initial and a figurative charm share a red ground. Silver highlights describe the edges of both forms.',
    featured: true,
    cover: {
      src: '/assets/design/engraved-charms-cover.webp',
      alt: 'An ornamental silver letter A against a red-to-black gradient.',
      width: 620,
      height: 620,
    },
    plates: [
      {
        src: '/assets/design/engraved-charms-1.webp',
        alt: 'An ornamental silver letter A against a red-to-black gradient.',
        width: 1254,
        height: 1254,
      },
      {
        src: '/assets/design/engraved-charms-2.webp',
        alt: 'A cropped silver figure with an articulated arm and engraved drapery on red.',
        width: 1254,
        height: 1254,
      },
    ],
  },
  {
    slug: 'chrome-in-motion',
    title: 'Chrome in Motion',
    category: 'Metal studies',
    note: 'Two dancing figures explore balance through silhouette. Black grounds bring out the fine detail in the metal.',
    cover: {
      src: '/assets/design/chrome-in-motion-cover.webp',
      alt: 'A reflective Nataraja figure dancing within a circular frame.',
      width: 540,
      height: 720,
    },
    plates: [
      {
        src: '/assets/design/chrome-in-motion-1.webp',
        alt: 'A reflective Nataraja figure dancing within a circular frame.',
        width: 1086,
        height: 1448,
      },
      {
        src: '/assets/design/chrome-in-motion-2.webp',
        alt: 'A silver-toned Ganesha in a dancing pose on a small pedestal.',
        width: 1084,
        height: 1451,
      },
    ],
  },
  {
    slug: 'seal-impressions',
    title: 'Seal Impressions',
    category: 'Metal studies',
    note: 'A seated motif appears first in an aged round medallion and then on a polished square tablet. The pairing shows how finish changes the same subject.',
    cover: {
      src: '/assets/design/seal-impressions-cover.webp',
      alt: 'A weathered round medallion with a seated figure surrounded by animals.',
      width: 620,
      height: 620,
    },
    plates: [
      {
        src: '/assets/design/seal-impressions-1.webp',
        alt: 'A weathered round medallion with a seated figure surrounded by animals.',
        width: 1254,
        height: 1254,
      },
      {
        src: '/assets/design/seal-impressions-2.webp',
        alt: 'A square polished relief with a seated figure and animal motifs.',
        width: 1254,
        height: 1254,
      },
    ],
  },
];
