export const APP_CONFIG = {
  appName: 'VoyageCraft',
  tagline: 'Curated Expeditions',
  contact: {
    hotline: '+1 (800) 555-8790',
    email: 'concierge@voyagecraft.com',
    address: '742 Evergreen Terrace, Suite 400, New York, NY 10001'
  },
  defaultCurrency: 'USD',
  taxRate: 0.10
};

export interface NavigationLink {
  label: string;
  path: string;
  exact?: boolean;
}

export const NAV_LINKS: NavigationLink[] = [
  { label: 'Home', path: '/', exact: true },
  { label: 'Destinations', path: '/destinations' },
  { label: 'Tour Packages', path: '/packages' },
  { label: 'Reservations', path: '/booking' }
];

export const CATEGORIES = ['All Categories', 'Beach', 'Mountain', 'Cultural', 'Adventure', 'Luxury'] as const;

export const REGIONS = ['All Regions', 'Europe', 'Asia', 'Americas', 'Africa'] as const;

