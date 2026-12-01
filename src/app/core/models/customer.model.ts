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
  membershipTier?: 'Standard' | 'Silver' | 'Gold' | 'Black Diamond' | string;
  rewardPoints?: number;
  password?: string;
  passportNumber?: string;
}
