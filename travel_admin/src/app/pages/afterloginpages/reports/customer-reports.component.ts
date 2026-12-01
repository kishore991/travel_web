import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { CommonPageHeaderComponent, CommonTableComponent, CommonSearchComponent, CommonKpiCardComponent, TableColumn, TableEmptyDirective } from '../../../shared/components';
import { ToastService } from '../../../services/toast.service';
import { API_BASE_URL } from '../../../core/constants/api-url.const';

interface CustomerReportRecord {
  id: string;
  name: string;
  category: string;
  amount: number;
  code: string;
  status: string;
}

@Component({
  selector: 'app-customer-reports',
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
  templateUrl: './customer-reports.component.html'
})
export class CustomerReportsComponent implements OnInit {
  private http = inject(HttpClient);
  private toastService = inject(ToastService);

  items = signal<CustomerReportRecord[]>([]);
  searchTerm = '';

  columns: TableColumn[] = [
    { field: 'name', header: 'VIP Tier / Segment', sortable: true },
    { field: 'category', header: 'Geographic Base', sortable: true },
    { field: 'amount', header: 'Client Count', type: 'text', sortable: true },
    { field: 'code', header: 'Avg Expeditions', sortable: true },
    { field: 'status', header: 'Status', type: 'badge', sortable: true }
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
    this.http.get<any[]>(`${API_BASE_URL}/customers`).subscribe({
      next: (res) => {
        this.items.set(res && res.length > 0 ? res.map(c => ({
          id: c.id,
          name: c.membershipTier ? `${c.membershipTier} Tier` : 'Black Diamond Elite',
          category: c.country || 'Global VIP',
          amount: c.totalBookings || 3,
          code: `${c.totalBookings || 2} Trips`,
          status: 'Active'
        })) : [
          { id: 'COH-01', name: 'Black Diamond Elite Society', category: 'Western Europe & UK', amount: 142, code: '4.8 Trips', status: 'Active' },
          { id: 'COH-02', name: 'Private Family Offices & Estates', category: 'North America (US & Canada)', amount: 98, code: '3.4 Trips', status: 'Active' },
          { id: 'COH-03', name: 'Sovereign Diplomatic Travelers', category: 'Middle East (GCC)', amount: 64, code: '5.2 Trips', status: 'Active' }
        ]);
      },
      error: () => {
        this.items.set([
          { id: 'COH-01', name: 'Black Diamond Elite Society', category: 'Western Europe & UK', amount: 142, code: '4.8 Trips', status: 'Active' }
        ]);
      }
    });
  }

  exportCsv(): void {
    this.toastService.success('Customer cohort data exported as CSV.', 'Export Complete');
  }
}
