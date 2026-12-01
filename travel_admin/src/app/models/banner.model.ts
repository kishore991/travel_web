export interface HeroBanner {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  imageUrl: string;
  ctaText: string;
  ctaLink: string;
  order: number;
  status: 'Active' | 'Inactive';
}

export type Banner = HeroBanner;

