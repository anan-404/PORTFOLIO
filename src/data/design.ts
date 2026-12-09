export const designCategories = ['Brand & Product', 'Chrome Design'] as const;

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
  artworkGroups?: { title: string; start: number }[];
}

// Keep gallery covers lightweight. Serve full-resolution plates in the viewer without cropping or downsampling.
export const designSeries: DesignSeries[] = [
  {
    slug: 'halos-and-horns',
    title: 'Halos and Horns',
    category: 'Brand & Product',
    note: 'Oversized type, a stark wordmark, and two motion-blurred studies for Halos and Horns.',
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
      {
        src: "/assets/optimized/design/halos-and-horns-tunnel.jpg",
        alt: "A figure holds a Halos and Horns sign overhead in a tunnel with streaked lights.",
        width: 1024,
        height: 1820,
      },
      {
        src: "/assets/design/halos-and-horns-motion-wordmark.jpg",
        alt: "The white Halos and Horns symbol and wordmark over a motion-blurred street scene.",
        width: 828,
        height: 1035,
      },
    ],
  },
  {
    slug: 't-shirt-designs',
    title: 'T-shirt designs',
    category: 'Brand & Product',
    note: 'Circular lettering, iridescent type, flame graphics, and a small chest wordmark across T-shirt mockups.',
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
      {
        src: '/assets/design/legacy-1.webp',
        alt: 'A purple and blue glass-like form refracts the white Legacy lettering.',
        width: 800,
        height: 800,
      },
      {
        src: "/assets/design/t-shirt-burning-desire-detail.png",
        alt: "Close view of a black Burning Desire T-shirt with orange flame graphics on the sleeves.",
        width: 1222,
        height: 443,
      },
      {
        src: "/assets/design/t-shirt-white-wordmark.jpg",
        alt: "White T-shirt with a small black wordmark on the chest.",
        width: 800,
        height: 800,
      },
      {
        src: "/assets/optimized/design/t-shirt-acid-lettering-mockup.jpg",
        alt: "Black T-shirt with a large acid-yellow circular wordmark on a blue-gray backdrop.",
        width: 1222,
        height: 547,
      },
      {
        src: "/assets/design/t-shirt-burning-desire-full.png",
        alt: "Full view of the black Burning Desire T-shirt with flames on the sleeves and hem.",
        width: 1222,
        height: 547,
      },
    ],
  },
  {
    slug: 'roman-xii-denim',
    title: 'Roman XII Denim',
    category: 'Brand & Product',
    note: 'The launch layouts introduce the wide-leg cut. Two more images show the jeans on their own and in motion.',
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
      {
        src: "/assets/optimized/design/roman-xii-denim-floating.jpg",
        alt: "Wide-leg Roman XII jeans suspended above a stone floor beside a pair of brown sandals.",
        width: 1649,
        height: 2048,
      },
      {
        src: "/assets/optimized/design/roman-xii-denim-fly.jpg",
        alt: "Side view of a model in wide-leg jeans and black boots, suspended mid-stride.",
        width: 1080,
        height: 1350,
      },
    ],
  },
  {
    slug: 'studio-looks',
    title: 'Studio Looks',
    category: 'Brand & Product',
    note: 'Studio styling, fashion editorials, and denim construction.',
    featured: true,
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
      {
        src: '/assets/design/studio-denim-front.jpg',
        alt: 'Front view of a model in a white T-shirt, blue jeans and black boots.',
        width: 896,
        height: 1195,
      },
      {
        src: '/assets/design/studio-denim-back.jpg',
        alt: 'Back view of the denim look, showing the shape of the jeans and both back pockets.',
        width: 896,
        height: 1200,
      },
      {
        src: '/assets/design/studio-denim-front-detail.jpg',
        alt: 'Close-up of the front waist and coin pocket with orange XII stitching.',
        width: 896,
        height: 1200,
      },
      {
        src: '/assets/design/studio-denim-back-detail.jpg',
        alt: 'Close-up of the Roman XII leather waistband patch and stitched back pocket.',
        width: 896,
        height: 1200,
      },
      {
        src: "/assets/optimized/design/studio-culture-x-movement.jpg",
        alt: "Culture X Movement fashion poster showing a model in denim overalls crossing a city street alongside oversized plush characters.",
        width: 948,
        height: 1660,
      },
      {
        src: "/assets/optimized/design/studio-culture-blue.jpg",
        alt: "Blue Culture editorial cover featuring a model in a reflective jacket and translucent visor.",
        width: 896,
        height: 1200,
      },
    ],
  },
  {
    slug: 'ai-model',
    title: 'AI Model',
    category: 'Brand & Product',
    note: 'An AI-generated fashion model shown in full-body turnarounds and close-up portraits.',
    featured: true,
    cover: {
      src: '/assets/design/studio-ai-model-portrait-cover.jpg',
      alt: 'Three-quarter facial close-up of the AI-generated model.',
      width: 700,
      height: 1043,
    },
    plates: [
      {
        src: "/assets/design/studio-ai-portrait-three-quarter.jpg",
        alt: "Three-quarter facial close-up of the model, angled toward the light.",
        width: 848,
        height: 1264,
      },
      {
        src: "/assets/optimized/design/studio-ai-four-angle-turnaround.jpg",
        alt: "Four full-body views of the same studio look, including the back.",
        width: 1402,
        height: 1122,
      },
      {
        src: "/assets/optimized/design/studio-ai-boots-three-angle.jpg",
        alt: "Front, three-quarter and side views of a model wearing light jeans and black boots.",
        width: 864,
        height: 1221,
      },
      {
        src: "/assets/design/studio-ai-classic-portrait-sheet.jpg",
        alt: "A tall reference sheet showing the model from the front, three-quarter angle and side.",
        width: 1638,
        height: 2048,
      },
      {
        src: "/assets/optimized/design/studio-ai-wide-three-angle.jpg",
        alt: "Wide reference sheet with front, three-quarter and profile views of the model.",
        width: 1536,
        height: 1024,
      },
      {
        src: "/assets/design/studio-ai-portrait-front.jpg",
        alt: "Straight-on facial close-up of the model against a gray backdrop.",
        width: 848,
        height: 1264,
      },
      {
        src: "/assets/design/studio-ai-portrait-profile.jpg",
        alt: "Side-profile close-up of the model looking right.",
        width: 848,
        height: 1264,
      },
    ],
  },
  {
    slug: 'shampoo-still-life',
    title: 'Shampoo Still Life',
    category: 'Brand & Product',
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
    category: 'Chrome Design',
    note: 'An ornate initial and a figurative charm share a red ground. Silver highlights describe the edges of both forms.',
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
    category: 'Chrome Design',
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
    category: 'Chrome Design',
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
