export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals: string[];
  hotel: string;
}

export interface TourPackage {
  id: string;
  title: string;
  subtitle: string;
  destinationId: string;
  destinationName: string;
  country: string;
  category: 'Beach' | 'Mountain' | 'Cultural' | 'Adventure' | 'Urban' | 'Luxury';
  durationDays: number;
  durationNights: number;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  rating: number;
  reviewsCount: number;
  featured: boolean;
  bestSeller: boolean;
  status: 'Active' | 'Inactive';
  thumbnail: string;
  gallery: string[];
  description: string;
  included: string[];
  excluded: string[];
  itinerary: ItineraryDay[];
  groupSizeMax: number;
  startDates: string[];
}

