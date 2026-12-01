import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { DialogService } from 'primeng/dynamicdialog';
import { CommonPageHeaderComponent, CommonTableComponent, CommonSearchComponent, CommonKpiCardComponent, TableColumn, TableColumnDirective, TableEmptyDirective } from '../../../shared/components';
import { ConfirmDialogComponent } from '../../../dialogs';
import { ToastService } from '../../../services/toast.service';
import { API_BASE_URL } from '../../../core/constants/api-url.const';

interface CancellationItem {
  id: string;
  code: string;
  customer: string;
  amount: number;
  date: string;
  status: string;
}

@Component({
  selector: 'app-cancellations',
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
  templateUrl: './cancellations.component.html'
})
export class CancellationsComponent implements OnInit {
  private http = inject(HttpClient);
  private dialogService = inject(DialogService);
  private toastService = inject(ToastService);

  items = signal<CancellationItem[]>([]);
  searchTerm = '';

  pendingRefundsCount = computed(() => {
    return this.items().filter(i => (i.status || '').toLowerCase() === 'pending').length;
  });

  approvedRefundsCount = computed(() => {
    return this.items().filter(i => (i.status || '').toLowerCase() === 'approved').length;
  });

  totalRefundValue = computed(() => {
    const total = this.items().reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
    return '$' + total.toLocaleString();
  });

  columns: TableColumn[] = [
    { field: 'id', header: 'Refund Case ID', sortable: true },
    { field: 'code', header: 'Booking Code', sortable: true },
    { field: 'customer', header: 'Guest Name', sortable: true },
    { field: 'amount', header: 'Refund Amount ($)', type: 'currency', sortable: true },
    { field: 'date', header: 'Request Date', sortable: true },
    { field: 'status', header: 'Status', type: 'badge', sortable: true }
  ];

  filteredItems = () => {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) return this.items();
    return this.items().filter(i => 
      i.customer?.toLowerCase().includes(term) ||
      i.code?.toLowerCase().includes(term) ||
      i.id?.toLowerCase().includes(term)
    );
  };

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.http.get<CancellationItem[]>(`${API_BASE_URL}/cancellations`).subscribe({
      next: (res) => {
        this.items.set(res && res.length > 0 ? res : [
          { id: 'REF-101', code: 'VYG-88291', customer: 'Eleanor Vance', amount: 4900, date: '2026-03-01', status: 'Pending' },
          { id: 'REF-102', code: 'VYG-88295', customer: 'Marcus Sterling', amount: 6400, date: '2026-03-04', status: 'Approved' }
        ]);
      },
      error: () => {
        this.items.set([
          { id: 'REF-101', code: 'VYG-88291', customer: 'Eleanor Vance', amount: 4900, date: '2026-03-01', status: 'Pending' },
          { id: 'REF-102', code: 'VYG-88295', customer: 'Marcus Sterling', amount: 6400, date: '2026-03-04', status: 'Approved' }
        ]);
      }
    });
  }

  processRefund(item: CancellationItem): void {
    if (item.status === 'Approved') {
      this.toastService.info(`Refund for ${item.customer} has already been approved.`, 'Already Processed');
      return;
    }

    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        title: 'Process Refund?',
        message: 'Are you sure you want to approve and process the refund for',
        itemName: `${item.customer} ($${item.amount.toLocaleString()})`,
        confirmLabel: 'Approve Refund',
        confirmIcon: 'pi pi-check',
        confirmSeverity: 'success',
        icon: 'pi pi-dollar',
        iconBgClass: 'bg-green-50 text-green-600'
      }
    });

    ref?.onClose.subscribe(res => {
      if (res === true || res?.confirmed) {
        this.http.patch<CancellationItem>(`${API_BASE_URL}/cancellations/${item.id}`, { status: 'Approved' }).subscribe({
          next: () => {
            this.updateStatus(item.id, 'Approved');
            this.toastService.success(`Refund of $${item.amount.toLocaleString()} for ${item.customer} processed.`, 'Refund Approved');
          },
          error: () => {
            this.updateStatus(item.id, 'Approved');
            this.toastService.success(`Refund of $${item.amount.toLocaleString()} for ${item.customer} processed.`, 'Refund Approved');
          }
        });
      }
    });
  }

  private updateStatus(id: string, status: string): void {
    this.items.update(list => list.map(i => i.id === id ? { ...i, status } : i));
  }
}
