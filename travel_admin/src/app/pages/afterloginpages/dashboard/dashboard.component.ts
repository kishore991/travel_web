import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ChartModule } from 'primeng/chart';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { DashboardService } from '../../../services/dashboard.service';
import { BookingService } from '../../../services/booking.service';
import { DestinationService } from '../../../services/destination.service';
import { PackageService } from '../../../services/package.service';
import { DashboardStats, DashboardActivity, ChartData } from '../../../models/dashboard.model';
import { Booking } from '../../../models/booking.model';
import { Destination } from '../../../models/destination.model';
import { TourPackage } from '../../../models/package.model';
import { CommonTableComponent, TableColumnDirective, TableColumn } from '../../../shared/components/common-table';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ChartModule,
    TableModule,
    TagModule,
    ButtonModule,
    CommonTableComponent,
    TableColumnDirective
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  stats = signal<DashboardStats | null>(null);
  recentActivities = signal<DashboardActivity[]>([]);
  recentBookings = signal<Booking[]>([]);
  popularDestinations = signal<Destination[]>([]);
  topSellingPackages = signal<TourPackage[]>([]);

  bookingColumns: TableColumn[] = [
    { field: 'bookingNumber', header: 'Ref' },
    { field: 'customerName', header: 'Traveler' },
    { field: 'destinationName', header: 'Destination' },
    { field: 'travelDate', header: 'Date' },
    { field: 'totalAmount', header: 'Amount' },
    { field: 'status', header: 'Status' }
  ];

  // Advanced KPIs
  pendingBookingsCount = signal<number>(4);
  cancellationsCount = signal<number>(2);
  activePackagesCount = signal<number>(48);

  revenueChartData?: ChartData;
  revenueChartOptions: any;

  bookingTrendsChartData?: ChartData;
  bookingTrendsChartOptions: any;

  private readonly dashboardService = inject(DashboardService);
  private readonly bookingService = inject(BookingService);
  private readonly destinationService = inject(DestinationService);
  private readonly packageService = inject(PackageService);

  ngOnInit(): void {
    this.dashboardService.getStats().subscribe(data => {
      this.stats.set(data);
      if ((data as any).pendingBookings !== undefined) {
        this.pendingBookingsCount.set((data as any).pendingBookings);
      }
      if ((data as any).cancellations !== undefined) {
        this.cancellationsCount.set((data as any).cancellations);
      }
      if (data.activePackages !== undefined) {
        this.activePackagesCount.set(data.activePackages);
      }
    });
    this.dashboardService.getRecentActivities().subscribe(data => this.recentActivities.set(data));
    this.bookingService.getBookings().subscribe(data => this.recentBookings.set(data.slice(0, 6)));
    this.destinationService.getPopularDestinations().subscribe(data => this.popularDestinations.set(data.slice(0, 4)));
    this.packageService.getPackages().subscribe(pkgs => this.topSellingPackages.set(pkgs.slice(0, 4)));

    this.dashboardService.getMonthlyRevenueChart().subscribe(data => {
      this.revenueChartData = data;
    });

    this.dashboardService.getBookingTrendsChart().subscribe(data => {
      this.bookingTrendsChartData = data;
    });

    this.initChartOptions();
  }

  private initBookingTrendsChart(): void {
    this.dashboardService.getBookingTrendsChart().subscribe(data => {
      this.bookingTrendsChartData = data;
    });
  }

  private initChartOptions(): void {
    this.revenueChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: '#475569',
            font: { family: 'Plus Jakarta Sans', weight: '600', size: 12 },
            usePointStyle: true
          }
        },
        tooltip: {
          backgroundColor: '#0b1320',
          titleFont: { family: 'Plus Jakarta Sans', weight: '700' },
          bodyFont: { family: 'Plus Jakarta Sans' },
          padding: 12,
          cornerRadius: 8
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#64748b', font: { family: 'Plus Jakarta Sans' } }
        },
        y: {
          grid: { color: '#f1f5f9' },
          ticks: {
            color: '#64748b',
            font: { family: 'Plus Jakarta Sans' },
            callback: (v: any) => '$' + v + 'k'
          }
        }
      }
    };

    this.bookingTrendsChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: '#475569',
            font: { family: 'Plus Jakarta Sans', weight: '600', size: 12 },
            usePointStyle: true
          }
        },
        tooltip: {
          backgroundColor: '#0b1320',
          titleFont: { family: 'Plus Jakarta Sans', weight: '700' },
          bodyFont: { family: 'Plus Jakarta Sans' },
          padding: 12,
          cornerRadius: 8
        }
      },
      scales: {
        x: {
          stacked: true,
          grid: { display: false },
          ticks: { color: '#64748b', font: { family: 'Plus Jakarta Sans' } }
        },
        y: {
          stacked: true,
          grid: { color: '#f1f5f9' },
          ticks: { color: '#64748b', font: { family: 'Plus Jakarta Sans' } }
        }
      }
    };
  }

  getStatusSeverity(status: string): 'success' | 'info' | 'warn' | 'danger' {
    switch (status?.toLowerCase()) {
      case 'confirmed':
      case 'completed':
        return 'success';
      case 'pending':
        return 'warn';
      case 'cancelled':
        return 'danger';
      default:
        return 'info';
    }
  }
}
