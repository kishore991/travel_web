import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  DashboardStats,
  DashboardActivity,
  DashboardChartsResponse,
  ChartData
} from '../models/dashboard.model';
import { API_URL } from '../core/constants/api-url.const';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private http = inject(HttpClient);

  getStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(API_URL.dashboardStats);
  }

  getRecentActivities(): Observable<DashboardActivity[]> {
    return this.http.get<DashboardActivity[]>(API_URL.dashboardActivities);
  }

  getMonthlyRevenueChart(): Observable<ChartData> {
    return this.http.get<DashboardChartsResponse>(API_URL.dashboardCharts).pipe(
      map(charts => {
        const rev = charts.monthlyRevenue;
        return {
          labels: rev.labels,
          datasets: [
            {
              label: 'Revenue 2026 ($K)',
              data: rev.revenue2026,
              backgroundColor: 'rgba(15, 118, 110, 0.15)',
              borderColor: '#0f766e',
              tension: 0.4,
              fill: true,
              pointBackgroundColor: '#0f766e',
              pointRadius: 4
            },
            {
              label: 'Revenue 2025 ($K)',
              data: rev.revenue2025,
              backgroundColor: 'transparent',
              borderColor: '#94a3b8',
              borderDash: [5, 5],
              tension: 0.4,
              pointRadius: 2
            }
          ]
        };
      })
    );
  }

  getBookingTrendsChart(): Observable<ChartData> {
    return this.http.get<DashboardChartsResponse>(API_URL.dashboardCharts).pipe(
      map(charts => {
        const trends = charts.bookingTrends;
        return {
          labels: trends.labels,
          datasets: [
            {
              label: 'Completed Bookings',
              data: trends.completed,
              backgroundColor: '#0f766e',
              borderRadius: 8
            },
            {
              label: 'Pending Requests',
              data: trends.pending,
              backgroundColor: '#f59e0b',
              borderRadius: 8
            },
            {
              label: 'Cancellations',
              data: trends.cancelled,
              backgroundColor: '#ef4444',
              borderRadius: 8
            }
          ]
        };
      })
    );
  }

  getBookingStatusChart(): Observable<ChartData> {
    return this.http.get<DashboardChartsResponse>(API_URL.dashboardCharts).pipe(
      map(charts => {
        const st = charts.bookingStatus;
        return {
          labels: st.labels,
          datasets: [
            {
              data: st.data,
              backgroundColor: ['#0f766e', '#f59e0b', '#3b82f6', '#ef4444'],
              hoverBackgroundColor: ['#115e59', '#d97706', '#2563eb', '#dc2626']
            }
          ]
        };
      })
    );
  }
}
