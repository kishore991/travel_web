import { Customer } from '../models/customer.model';

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    fullName: 'Eleanor Vance',
    email: 'eleanor.vance@voyagecraft.com',
    phone: '+1 (555) 234-8901',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    country: 'United States',
    totalBookings: 3,
    totalSpent: 12450,
    vipStatus: true,
    status: 'Active',
    registeredDate: '2025-06-12'
  },
  {
    id: 'cust-2',
    fullName: 'Marcus Sterling',
    email: 'marcus.sterling@meridian.com',
    phone: '+44 20 7946 0912',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    country: 'United Kingdom',
    totalBookings: 2,
    totalSpent: 9600,
    vipStatus: true,
    status: 'Active',
    registeredDate: '2025-08-04'
  },
  {
    id: 'cust-3',
    fullName: 'Julian Henderson',
    email: 'julian.henderson@alpinecap.ch',
    phone: '+41 22 555 0199',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    country: 'Switzerland',
    totalBookings: 4,
    totalSpent: 26800,
    vipStatus: true,
    status: 'Active',
    registeredDate: '2025-03-19'
  },
  {
    id: 'cust-4',
    fullName: 'Sophia Lindqvist',
    email: 'sophia.l@nordicdesigns.se',
    phone: '+46 8 123 4567',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    country: 'Sweden',
    totalBookings: 1,
    totalSpent: 7200,
    vipStatus: false,
    status: 'Active',
    registeredDate: '2026-01-11'
  },
  {
    id: 'cust-5',
    fullName: 'David Chen',
    email: 'david.chen@singaporetech.sg',
    phone: '+65 6789 0123',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80',
    country: 'Singapore',
    totalBookings: 2,
    totalSpent: 11500,
    vipStatus: true,
    status: 'Active',
    registeredDate: '2025-11-20'
  }
];

