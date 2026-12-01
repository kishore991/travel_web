export interface BookingRequestItem {
  id: string;
  customer: string;
  name: string;
  amount: number;
  date: string;
  status: 'Pending' | 'Approved' | 'Declined' | string;
}
