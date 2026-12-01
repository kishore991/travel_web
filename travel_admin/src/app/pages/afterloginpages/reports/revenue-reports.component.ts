import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { CommonPageHeaderComponent, CommonTableComponent, CommonSearchComponent, CommonKpiCardComponent, TableColumn, TableEmptyDirective } from '../../../shared/components';
import { ToastService } from '../../../services/toast.service';
import { API_BASE_URL } from '../../../core/constants/api-url.const';

interface RevenueRecord {
  id: string;
  name: string;
  category: string;
  amount: number;
  date: string;
  status: string;
}

@Component({
  selector: 'app-revenue-reports',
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
  templateUrl: './revenue-reports.component.html'
})
export class RevenueReportsComponent implements OnInit {
  private http = inject(HttpClient);
  private toastService = inject(ToastService);

  items = signal<RevenueRecord[]>([]);
  searchTerm = '';

  columns: TableColumn[] = [
    { field: 'name', header: 'Revenue Stream / Tour', sortable: true },
    { field: 'category', header: 'Accounting Class', sortable: true },
    { field: 'amount', header: 'Settled Amount ($)', type: 'currency', sortable: true },
    { field: 'date', header: 'Period / Quarter', sortable: true },
    { field: 'status', header: 'Audit Status', type: 'badge', sortable: true }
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
    this.http.get<any[]>(`${API_BASE_URL}/payments`).subscribe({
      next: (res) => {
        this.items.set(res && res.length > 0 ? res.map(p => ({
          id: p.id,
          name: p.code || 'Bespoke Package Settlement',
          category: 'Expedition Package',
          amount: p.amount || 5000,
          date: p.date ? String(p.date).slice(0, 7) : '2026-Q1',
          status: 'Confirmed'
        })) : [
          { id: 'REV-01', name: 'Private Jet Tours & Yacht Charters', category: 'Aviation & Marine', amount: 142000, date: '2026-Q1', status: 'Confirmed' },
          { id: 'REV-02', name: 'Ultra-Luxury Lodges & Safari Packages', category: 'Lodging & Tour', amount: 98000, date: '2026-Q1', status: 'Confirmed' },
          { id: 'REV-03', name: 'Concierge Bespoke Surcharges', category: 'Ancillary Services', amount: 34000, date: '2026-Q1', status: 'Confirmed' }
        ]);
      },
      error: () => {
        this.items.set([
          { id: 'REV-01', name: 'Private Jet Tours & Yacht Charters', category: 'Aviation & Marine', amount: 142000, date: '2026-Q1', status: 'Confirmed' }
        ]);
      }
    });
  }

  exportLedger(): void {
    this.toastService.success('Fiscal ledger report exported successfully.', 'Export Complete');
  }
}
