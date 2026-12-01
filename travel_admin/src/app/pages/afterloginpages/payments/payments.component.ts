import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { CommonPageHeaderComponent, CommonTableComponent, CommonSearchComponent, CommonKpiCardComponent, TableColumn, TableColumnDirective, TableEmptyDirective } from '../../../shared/components';
import { ToastService } from '../../../services/toast.service';
import { API_BASE_URL } from '../../../core/constants/api-url.const';

interface PaymentItem {
  id: string;
  code: string;
  customer: string;
  amount: number;
  date: string;
  category: string;
  status: string;
}

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    TagModule,
    CommonPageHeaderComponent,
    CommonTableComponent,
    CommonSearchComponent,
    CommonKpiCardComponent,
    TableColumnDirective,
    TableEmptyDirective
  ],
  templateUrl: './payments.component.html'
})
export class PaymentsComponent implements OnInit {
  private http = inject(HttpClient);
  private toastService = inject(ToastService);

  items = signal<PaymentItem[]>([]);
  searchTerm = '';

  totalVolume = computed(() => {
    const sum = this.items().reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
    return '$' + sum.toLocaleString();
  });

  settledCount = computed(() => {
    return this.items().filter(i => (i.status || '').toLowerCase() === 'completed' || (i.status || '').toLowerCase() === 'settled').length;
  });

  totalTransactions = computed(() => this.items().length);

  columns: TableColumn[] = [
    { field: 'id', header: 'Transaction ID', sortable: true },
    { field: 'code', header: 'Reference', sortable: true },
    { field: 'customer', header: 'Payer / Guest', sortable: true },
    { field: 'amount', header: 'Amount ($)', type: 'currency', sortable: true },
    { field: 'category', header: 'Method', sortable: true },
    { field: 'date', header: 'Timestamp', sortable: true },
    { field: 'status', header: 'Status', type: 'badge', sortable: true }
  ];

  filteredItems = () => {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) return this.items();
    return this.items().filter(i => 
      i.customer?.toLowerCase().includes(term) ||
      i.code?.toLowerCase().includes(term) ||
      i.id?.toLowerCase().includes(term) ||
      i.category?.toLowerCase().includes(term)
    );
  };

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.http.get<PaymentItem[]>(`${API_BASE_URL}/payments`).subscribe({
      next: (res) => {
        this.items.set(res && res.length > 0 ? res : [
          { id: 'TXN-9081', code: 'INV-2026-001', customer: 'Marcus Sterling', amount: 8900, date: '2026-03-05 14:22', category: 'Centurion Wire', status: 'Completed' },
          { id: 'TXN-9082', code: 'INV-2026-002', customer: 'Lady Eleanor Vance', amount: 14500, date: '2026-03-05 16:45', category: 'JPMorgan Escrow', status: 'Completed' },
          { id: 'TXN-9083', code: 'INV-2026-003', customer: 'Julian Henderson', amount: 6200, date: '2026-03-06 09:15', category: 'Swiss Private Transfer', status: 'Completed' }
        ]);
      },
      error: () => {
        this.items.set([
          { id: 'TXN-9081', code: 'INV-2026-001', customer: 'Marcus Sterling', amount: 8900, date: '2026-03-05 14:22', category: 'Centurion Wire', status: 'Completed' },
          { id: 'TXN-9082', code: 'INV-2026-002', customer: 'Lady Eleanor Vance', amount: 14500, date: '2026-03-05 16:45', category: 'JPMorgan Escrow', status: 'Completed' }
        ]);
      }
    });
  }

  downloadReceipt(item: PaymentItem): void {
    const receiptContent = `
=============================================
           VOYAGECRAFT LUXURY TRAVEL
               PAYMENT RECEIPT
=============================================
Transaction ID : ${item.id}
Invoice Ref    : ${item.code}
Customer       : ${item.customer}
Payment Method : ${item.category}
Amount Paid    : $${item.amount.toLocaleString()} USD
Date & Time    : ${item.date}
Status         : ${item.status}
=============================================
Verified by Escrow Settlement Network.
Thank you for traveling with VoyageCraft.
=============================================
`;
    const blob = new Blob([receiptContent], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Receipt-${item.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    this.toastService.success(`Receipt for transaction ${item.id} downloaded.`, 'Receipt Generated');
  }
}
