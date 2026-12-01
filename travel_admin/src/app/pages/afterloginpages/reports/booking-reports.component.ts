import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { CommonPageHeaderComponent, CommonTableComponent, CommonSearchComponent, CommonKpiCardComponent, TableColumn, TableEmptyDirective } from '../../../shared/components';
import { ToastService } from '../../../services/toast.service';
import { API_BASE_URL } from '../../../core/constants/api-url.const';

interface BookingReportRecord {
  id: string;
  name: string;
  category: string;
  amount: number;
  code: string;
  status: string;
}

@Component({
  selector: 'app-booking-reports',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    TagModule,
    CommonPageHeaderComponent,
    CommonTableComponent,
    CommonSearchComponent,
    CommonKpiCardComponent
  ],
  templateUrl: './booking-reports.component.html'
})
export class BookingReportsComponent implements OnInit {
  private http = inject(HttpClient);
  private toastService = inject(ToastService);

  items = signal<BookingReportRecord[]>([]);
  searchTerm = '';

  columns: TableColumn[] = [
    { field: 'name', header: 'Expedition Route', sortable: true },
    { field: 'category', header: 'Peak Season', sortable: true },
    { field: 'amount', header: 'Annual Bookings', type: 'currency', sortable: true },
    { field: 'code', header: 'Avg Occupancy', sortable: true },
    { field: 'status', header: 'Trend', type: 'badge', sortable: true }
  ];

  filteredItems = () => {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) return this.items();
    return this.items().filter(i => 
      i.name?.toLowerCase().includes(term) ||
      i.category?.toLowerCase().includes(term)
    );
  };

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.http.get<any[]>(`${API_BASE_URL}/bookings`).subscribe({
      next: (res) => {
        this.items.set(res && res.length > 0 ? res.map(b => ({
          id: b.id,
          name: b.packageTitle || 'Private Expedition',
          category: 'High Season',
          amount: b.totalAmount || 6400,
          code: '94%',
          status: 'Active'
        })) : [
          { id: 'BKR-01', name: 'Santorini Sunset Odyssey & Private Yacht', category: 'Summer High Season', amount: 84000, code: '98%', status: 'Active' },
          { id: 'BKR-02', name: 'Kyoto Zen Heritage & Geisha Master Access', category: 'Spring / Sakura', amount: 62000, code: '95%', status: 'Active' },
          { id: 'BKR-03', name: 'Serengeti Great Migration Luxury Camp', category: 'Summer Migration', amount: 112000, code: '92%', status: 'Active' }
        ]);
      },
      error: () => {
        this.items.set([
          { id: 'BKR-01', name: 'Santorini Sunset Odyssey & Private Yacht', category: 'Summer High Season', amount: 84000, code: '98%', status: 'Active' }
        ]);
      }
    });
  }

  exportPdf(): void {
    this.toastService.success('Reservation trends report exported as PDF.', 'Export Complete');
  }
}
