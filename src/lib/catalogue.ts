export type CategorySlug = 'living-room' | 'bedroom' | 'dining-room' | 'sideboards';
export type Collection = { slug: CategorySlug; name: string; description: string; image: string; alt: string };
export type Product = { id: string; category: CategorySlug; name: string; image: string; alt: string; description: string; gallery?: string[]; specifications?: Record<string,string>; priceKobo?: number | null; featured?: boolean };
export const collections: readonly Collection[] = [
  { slug: 'living-room', name: 'Living room', description: 'Create a welcoming space with refined seating, soft textures and timeless silhouettes.', image: '/images/living.webp', alt: 'Cream sofas with warm timber accents in a contemporary living room' },
  { slug: 'bedroom', name: 'Bedroom', description: 'Find calm in thoughtfully coordinated bedroom furniture and understated details.', image: '/images/bedroom.webp', alt: 'Neutral upholstered bed with matching bedside furniture and dresser' },
  { slug: 'dining-room', name: 'Dining room', description: 'Bring people together around beautifully considered tables and comfortable seating.', image: '/images/dining-light.webp', alt: 'Light dining table, upholstered chairs and a matching sideboard' },
  { slug: 'sideboards', name: 'Sideboards & consoles', description: 'Complete your interior with elegant storage and statement furniture.', image: '/images/dining-dark.webp', alt: 'Dark contemporary dining room with a brown sideboard and pendant lighting' },
];
// Launch catalogue: descriptive display names, no invented prices, SKU or stock claims.
export const products: readonly Product[] = [
  { id: 'living-01', category: 'living-room', name: 'Contemporary living room set', image: '/images/living.webp', alt: collections[0].alt, description: 'Soft neutral seating and sculptural modern details.' },
  { id: 'bedroom-01', category: 'bedroom', name: 'Upholstered bedroom set', image: '/images/bedroom.webp', alt: collections[1].alt, description: 'A coordinated bedroom look in warm, muted tones.' },
  { id: 'dining-01', category: 'dining-room', name: 'Modern dining set', image: '/images/dining-light.webp', alt: collections[2].alt, description: 'A light dining table paired with upholstered seating.', gallery: ['/images/dining-detail.webp'] },
  { id: 'storage-01', category: 'sideboards', name: 'Contemporary sideboard', image: '/images/dining-dark.webp', alt: collections[3].alt, description: 'A statement storage piece in rich brown tones.' },
];
