export interface Product {
  id: string;
  name: string;
  material: string;
  price: number;
  color: string;
  description: string;
  images: string[];
  category: string;
  sizes: string[];
  details: {
    fabric: string;
    shipping: string;
  };
}

export const products: Product[] = [
  {
    id: 'the-obsidian-drape',
    name: 'The Obsidian Silk Abaya',
    material: 'Midnight Silk Crepe',
    price: 245000,
    color: 'blue',
    description:
      'A masterpiece of artisanal craftsmanship, featuring hand-woven silk panels meticulously tailored for a structured yet ethereal silhouette. Each piece is finished with signature hidden seams.',
    images: ['/products/blue_abaya.png', '/products/blue_abaya.png', '/products/blue_abaya.png'],
    category: 'The Signature',
    sizes: ['52', '54', '56', '58'],
    details: {
      fabric: '100% Pure Italian Silk with Velvet hand-paneling. Dry clean only by specialists.',
      shipping:
        'Complimentary worldwide shipping on orders over AED 500,000. Delivered in signature Dar Safeera sustainable packaging.',
    },
  },
  {
    id: 'dusk-velvet-monolith',
    name: 'The Dusk Velvet Abaya',
    material: 'Crushed Italian Velvet',
    price: 265000,
    color: 'green',
    description:
      'A structural exploration of light and shadow. This monolith silhouette uses heavy Italian velvet to create a commanding presence while maintaining fluid movement.',
    images: [
      '/products/dark-green_abaya.png',
      '/products/dark-green_abaya.png',
      '/products/dark-green_abaya.png',
    ],
    category: 'Archive',
    sizes: ['54', '56', '58', '60'],
    details: {
      fabric: 'Premium Italian Velvet. Professional steam iron on low heat.',
      shipping: 'Standard delivery within 3-5 business days.',
    },
  },
  {
    id: 'the-sahara-wrap',
    name: 'The Sahara Linen Abaya',
    material: 'Raw Desert Linen',
    price: 200000,
    color: 'red',
    description:
      'Inspired by the shifting dunes, this wrap is crafted from raw linen that breathes with the wearer. Perfect for the modern nomad.',
    images: ['/products/red_abaya.png', '/products/red_abaya.png', '/products/red_abaya.png'],
    category: 'Collections',
    sizes: ['XS', 'S', 'M', 'L'],
    details: {
      fabric: '100% Organic Raw Linen. Hand wash cold.',
      shipping: 'Complimentary shipping on all regional orders.',
    },
  },
  {
    id: 'gold-thread-narrative',
    name: 'The Royal Gold-Stitched Abaya',
    material: 'Japanese Crepe',
    price: 280000,
    color: 'black',
    description:
      'Intricate gold embroidery tells a story of heritage across the sleeves of this Japanese crepe masterpiece.',
    images: ['/products/black_abaya.png', '/products/black_abaya.png', '/products/black_abaya.png'],
    category: 'Bespoke',
    sizes: ['52', '54', '56'],
    details: {
      fabric: 'Japanese Silk Crepe with 24k Gold Thread. Specialist dry clean only.',
      shipping: 'Insured worldwide shipping included.',
    },
  },
  {
    id: 'the-ether-overlay',
    name: 'The Ethereal Organza Abaya',
    material: 'Layered Silk Organza',
    price: 230000,
    color: 'green',
    description:
      'Ethereal layers of silk organza create a weightless silhouette that floats with every step.',
    images: [
      '/products/light-green_abaya.png',
      '/products/light-green_abaya.png',
      '/products/light-green_abaya.png',
    ],
    category: 'New Arrivals',
    sizes: ['S', 'M', 'L'],
    details: {
      fabric: '100% Silk Organza. Handle with extreme care.',
      shipping: 'Delivered in a protective archival box.',
    },
  },
  {
    id: 'structure-no-04',
    name: 'The Signature White Abaya',
    material: 'Bonded Satin Crepe',
    price: 240000,
    color: 'white',
    description:
      'A sharp, architectural take on the traditional abaya. Bonded satin provides a rigid structure that defines the modern silhouette.',
    images: ['/products/white_abaya.png', '/products/white_abaya.png', '/products/white_abaya.png'],
    category: 'The Signature',
    sizes: ['54', '56', '58'],
    details: {
      fabric: 'Bonded Satin Crepe. Professional dry clean only.',
      shipping: 'Express shipping available.',
    },
  },
  {
    id: 'the-amber-weave',
    name: 'The Mocha Reserve Abaya',
    material: 'Brushed Italian Cotton',
    price: 215000,
    color: 'brown',
    description:
      'Warm earth tones meet architectural lines in this transitional piece, perfect for evening layerings.',
    images: ['/products/brown_abaya.png', '/products/brown_abaya.png', '/products/brown_abaya.png'],
    category: 'Collections',
    sizes: ['S', 'M', 'L'],
    details: {
      fabric: '100% Brushed Italian Cotton. Gentle machine wash.',
      shipping: 'Standard delivery within 3-5 business days.',
    },
  },
  {
    id: 'blossom-organza-drape',
    name: 'The Pink Blossom Abaya',
    material: 'Silk Organza Blend',
    price: 225000,
    color: 'pink',
    description:
      'Soft flowing silhouettes in delicate hues, capturing the essence of spring mornings.',
    images: ['/products/pink_abaya.png', '/products/pink_abaya.png', '/products/pink_abaya.png'],
    category: 'New Arrivals',
    sizes: ['52', '54', '56'],
    details: {
      fabric: 'Premium Silk Organza Blend. Handle with extreme care.',
      shipping: 'Standard delivery within 3-5 business days.',
    },
  },
  {
    id: 'dusty-rose-wrap',
    name: 'The Dusty Rose Wrap Abaya',
    material: 'Textured Crepe',
    price: 260000,
    color: 'pink',
    description:
      'A muted, elegant approach to the wrap silhouette, defined by rich textures and seamless edges.',
    images: ['/products/pink-2_abaya.png', '/products/pink-2_abaya.png', '/products/pink-2_abaya.png'],
    category: 'The Signature',
    sizes: ['XS', 'S', 'M', 'L'],
    details: {
      fabric: 'Textured Japanese Crepe. Dry clean only.',
      shipping: 'Complimentary shipping on all regional orders.',
    },
  }
];
