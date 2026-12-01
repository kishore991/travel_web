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

