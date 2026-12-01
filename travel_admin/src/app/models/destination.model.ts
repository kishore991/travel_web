export interface Destination {
  id: string;
  name: string;
  country: string;
  region: 'Europe' | 'Asia' | 'Americas' | 'Africa' | 'Oceania' | 'Middle East';
  category: 'Beach' | 'Mountain' | 'Cultural' | 'Adventure' | 'Urban' | 'Luxury';
  image: string;
  gallery: string[];
  description: string;
  shortDescription: string;
  rating: number;
  reviewCount: number;
  startingPrice: number;
  packagesCount: number;
  popular: boolean;
  featured: boolean;
  badge?: string;
  status: 'Active' | 'Inactive';
  bestTimeToVisit: string;
  weather: string;
}
