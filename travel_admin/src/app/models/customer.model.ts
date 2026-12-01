export interface Customer {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  avatar: string;
  country: string;
  totalBookings: number;
  totalSpent: number;
  vipStatus: boolean;
  status: 'Active' | 'Inactive';
  registeredDate: string;
  notes?: string;
}
