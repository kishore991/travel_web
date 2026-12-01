export interface WebUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  membershipTier: 'Standard' | 'Silver' | 'Gold' | 'Black Diamond';
  country?: string;
  passportNumber?: string;
  rewardPoints?: number;
  totalTrips?: number;
}

export interface WebAuthResponse {
  token: string;
  user: WebUser;
  expiresIn: number;
}

