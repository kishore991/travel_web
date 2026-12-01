export interface Traveler {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age?: number;
  passportNumber?: string;
}

export interface Booking {
  id: string;
  bookingCode: string;
  customerId?: string;
  packageId: string;
  packageTitle: string;
  destinationName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  travelDate: string;
  travelersCount: number;
  travelers?: Traveler[];
  totalAmount: number;
  paymentMethod: 'CreditCard' | 'PayPal' | 'UPI' | 'BankTransfer';
  paymentStatus: 'Paid' | 'Pending' | 'Refunded';
  bookingStatus: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
  createdAt: string;
  specialRequests?: string;
}

