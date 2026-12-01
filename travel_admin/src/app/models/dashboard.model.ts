export interface DashboardStats {
  totalBookings: number;
  totalRevenue: number;
  totalCustomers: number;
  totalDestinations: number;
  activePackages: number;
  pendingInquiries: number;
  growthPercentage: {
    bookings: number;
    revenue: number;
    customers: number;
    destinations: number;
  };
}

export interface DashboardActivity {
  id: string;
  title: string;
  description: string;
  time: string;
  icon: string;
  severity: 'success' | 'info' | 'warn' | 'danger';
}

export interface ChartDataset {
  label?: string;
  data: number[];
  backgroundColor?: string | string[];
  hoverBackgroundColor?: string | string[];
  borderColor?: string;
  borderDash?: number[];
  tension?: number;
  fill?: boolean;
  pointBackgroundColor?: string;
  pointRadius?: number;
  borderRadius?: number;
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface MonthlyRevenueData {
  labels: string[];
  revenue2026: number[];
  revenue2025: number[];
}

export interface BookingTrendsData {
  labels: string[];
  completed: number[];
  pending: number[];
  cancelled: number[];
}

export interface BookingStatusData {
  labels: string[];
  data: number[];
}

export interface DashboardChartsResponse {
  monthlyRevenue: MonthlyRevenueData;
  bookingTrends: BookingTrendsData;
  bookingStatus: BookingStatusData;
}
