import { environment } from '../../../environments/environment';


export const API_BASE_URL = environment.apiUrl;

export const API_URL = {
  
  adminUsers: `${API_BASE_URL}/adminUsers`,
  verificationCodes: `${API_BASE_URL}/verificationCodes`,
  roles: `${API_BASE_URL}/roles`,

 
  dashboardStats: `${API_BASE_URL}/dashboardStats`,
  dashboardActivities: `${API_BASE_URL}/dashboardActivities`,
  dashboardCharts: `${API_BASE_URL}/dashboardCharts`,


  destinations: `${API_BASE_URL}/destinations`,
  packages: `${API_BASE_URL}/packages`,
  categories: `${API_BASE_URL}/categories`,
  activities: `${API_BASE_URL}/activities`,
  hotels: `${API_BASE_URL}/hotels`,
  transportation: `${API_BASE_URL}/transportation`,
  guides: `${API_BASE_URL}/guides`,

  bookings: `${API_BASE_URL}/bookings`,
  bookingRequests: `${API_BASE_URL}/bookingRequests`,
  cancellations: `${API_BASE_URL}/cancellations`,

  
  customers: `${API_BASE_URL}/customers`,
  reviews: `${API_BASE_URL}/reviews`,
  inquiries: `${API_BASE_URL}/inquiries`,

  payments: `${API_BASE_URL}/payments`,
  coupons: `${API_BASE_URL}/coupons`,
  offers: `${API_BASE_URL}/offers`,

  banners: `${API_BASE_URL}/banners`,
  articles: `${API_BASE_URL}/articles`,
  faqs: `${API_BASE_URL}/faqs`,
  testimonials: `${API_BASE_URL}/testimonials`,


  notifications: `${API_BASE_URL}/notifications`,
  settings: `${API_BASE_URL}/settings`
} as const;


export function buildItemUrl(resource: keyof typeof API_URL, id: string | number): string {
  return `${API_URL[resource]}/${id}`;
}
