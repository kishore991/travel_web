import { environment } from '../../../environments/environment';


export const API_BASE_URL = environment.apiUrl;

export const API_URL = {

  
  customers: `${API_BASE_URL}/customers`,
  verificationCodes: `${API_BASE_URL}/verificationCodes`,

  destinations: `${API_BASE_URL}/destinations`,
  packages: `${API_BASE_URL}/packages`,
  categories: `${API_BASE_URL}/categories`,
  activities: `${API_BASE_URL}/activities`,
  hotels: `${API_BASE_URL}/hotels`,
  transportation: `${API_BASE_URL}/transportation`,

  bookings: `${API_BASE_URL}/bookings`,
  inquiries: `${API_BASE_URL}/inquiries`,
  bookingRequests: `${API_BASE_URL}/bookingRequests`,

  banners: `${API_BASE_URL}/banners`,
  articles: `${API_BASE_URL}/articles`,
  reviews: `${API_BASE_URL}/reviews`,
  testimonials: `${API_BASE_URL}/testimonials`,
  faqs: `${API_BASE_URL}/faqs`,
  offers: `${API_BASE_URL}/offers`,
  coupons: `${API_BASE_URL}/coupons`,

  settings: `${API_BASE_URL}/settings`
} as const;
