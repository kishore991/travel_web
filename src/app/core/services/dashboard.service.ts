import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { DashboardStats, DashboardActivity } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  getStats(): Observable<DashboardStats> {
    return of({
      totalBookings: 1248,
      totalRevenue: 3482500,
      totalCustomers: 894,
      totalDestinations: 24,
      activePackages: 18,
      pendingInquiries: 7,
      growthPercentage: {
        bookings: 18.4,
        revenue: 24.2,
        customers: 12.8,
        destinations: 8.5
      }
    }).pipe(delay(50));
  }

  getRecentActivities(): Observable<DashboardActivity[]> {
    return of<DashboardActivity[]>([
      {
        id: 'act-1',
        title: 'New Booking Confirmed',
        description: 'Eleanor Vance reserved "Santorini Sunset Odyssey" (2 travelers)',
        time: '12 minutes ago',
        icon: 'pi pi-check-circle',
        severity: 'success'
      },
      {
        id: 'act-2',
        title: 'Payment Received',
        description: '$6,400.00 processed via AMEX for Marcus Sterling',
        time: '45 minutes ago',
        icon: 'pi pi-wallet',
        severity: 'info'
      },
      {
        id: 'act-3',
        title: 'VIP Inquiry Submitted',
        description: 'Julian Henderson requested custom private safari',
        time: '2 hours ago',
        icon: 'pi pi-envelope',
        severity: 'warn'
      },
      {
        id: 'act-4',
        title: 'New 5-Star Review',
        description: 'Sophia Lindqvist submitted evaluation on Swiss Alps tour',
        time: '4 hours ago',
        icon: 'pi pi-star-fill',
        severity: 'success'
      }
    ]).pipe(delay(50));
  }

  getMonthlyRevenueChart(): Observable<any> {
    return of({
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [
        {
          label: 'Revenue 2026 ($K)',
          data: [145, 182, 210, 245, 290, 360, 420, 395, 310, 275, 220, 330],
          backgroundColor: 'rgba(15, 118, 110, 0.15)',
          borderColor: '#0f766e',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#0f766e',
          pointRadius: 4
        },
        {
          label: 'Revenue 2025 ($K)',
          data: [110, 130, 160, 190, 220, 280, 310, 290, 240, 210, 180, 250],
          backgroundColor: 'transparent',
          borderColor: '#94a3b8',
          borderDash: [5, 5],
          tension: 0.4,
          pointRadius: 2
        }
      ]
    }).pipe(delay(50));
  }

  getBookingStatusChart(): Observable<any> {
    return of({
      labels: ['Confirmed', 'Pending', 'Completed', 'Cancelled'],
      datasets: [
        {
          data: [62, 18, 15, 5],
          backgroundColor: ['#0f766e', '#f59e0b', '#3b82f6', '#ef4444'],
          hoverBackgroundColor: ['#115e59', '#d97706', '#2563eb', '#dc2626']
        }
      ]
    }).pipe(delay(50));
  }
}

