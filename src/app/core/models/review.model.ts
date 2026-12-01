export interface Review {
  id: string;
  packageId: string;
  packageTitle: string;
  customerName: string;
  customerAvatar: string;
  customerCountry: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  status: 'Approved' | 'Pending' | 'Flagged';
  verified: boolean;
  adminReply?: string;
}

