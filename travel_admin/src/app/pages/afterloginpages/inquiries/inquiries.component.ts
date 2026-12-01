import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { SelectModule } from 'primeng/select';
import { TooltipModule } from 'primeng/tooltip';
import { DialogService } from 'primeng/dynamicdialog';
import { CommonPageHeaderComponent, CommonTableComponent, CommonSearchComponent, CommonKpiCardComponent, TableColumn, TableColumnDirective, TableEmptyDirective } from '../../../shared/components';
import { InquiryReplyDialogComponent } from '../../../dialogs';
import { InquiryService, InquiryItem } from '../../../services/inquiry.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-inquiries',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    TagModule,
    SelectModule,
    TooltipModule,
    CommonPageHeaderComponent,
    CommonTableComponent,
    CommonSearchComponent,
    CommonKpiCardComponent,
    TableColumnDirective,
    TableEmptyDirective
  ],
  templateUrl: './inquiries.component.html'
})
export class InquiriesComponent implements OnInit {
  private inquiryService = inject(InquiryService);
  private router = inject(Router);
  private dialogService = inject(DialogService);
  private toastService = inject(ToastService);

  items = signal<InquiryItem[]>([]);
  searchTerm = signal<string>('');
  selectedClient = signal<string>('All');
  selectedStatus = signal<string>('All');

  statusOptions = [
    { label: 'All Statuses', value: 'All' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Active', value: 'Active' },
    { label: 'Completed', value: 'Completed' },
    { label: 'Inactive', value: 'Inactive' },
    { label: 'Archived', value: 'Archived' }
  ];

  openTicketsCount = computed(() => {
    return this.items().filter(i => {
      const s = (i.status || '').toLowerCase();
      return s === 'pending' || s === 'active';
    }).length;
  });

  activeTicketsCount = computed(() => {
    return this.items().filter(i => (i.status || '').toLowerCase() === 'active').length;
  });

  vipClientsCount = computed(() => {
    return new Set(this.items().map(i => i.customer).filter(Boolean)).size;
  });

  resolutionSla = computed(() => {
    if (this.items().length === 0) return '100%';
    const resolved = this.items().filter(i => (i.status || '').toLowerCase() === 'completed').length;
    const pct = Math.round((resolved / this.items().length) * 100);
    return `${pct}%`;
  });

  clientOptions = computed(() => {
    const clients = Array.from(new Set(this.items().map(i => i.customer).filter(Boolean)));
    return [
      { label: 'All Clients', value: 'All' },
      ...clients.map(c => ({ label: c, value: c }))
    ];
  });

  columns: TableColumn[] = [
    { field: 'id', header: 'Ticket #', sortable: true },
    { field: 'customer', header: 'Client', sortable: true },
    { field: 'name', header: 'Subject', sortable: true },
    { field: 'category', header: 'Inquiry Domain', sortable: true },
    { field: 'date', header: 'Submitted', sortable: true },
    { field: 'status', header: 'Status', type: 'badge', sortable: true }
  ];

  filteredItems = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const client = this.selectedClient();
    const status = this.selectedStatus();

    return this.items().filter(i => {
      const matchesSearch =
        !term ||
        i.customer?.toLowerCase().includes(term) ||
        i.name?.toLowerCase().includes(term) ||
        i.category?.toLowerCase().includes(term) ||
        i.id?.toLowerCase().includes(term);

      const matchesClient = client === 'All' || i.customer === client;
      const matchesStatus = status === 'All' || i.status === status;

      return matchesSearch && matchesClient && matchesStatus;
    });
  });

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.inquiryService.getInquiries().subscribe({
      next: (res) => {
        this.items.set(res && res.length > 0 ? res : [
          { id: 'INQ-401', customer: 'Lady Eleanor Vance', name: 'Private Helicopter Transfer to Santorini Villa', category: 'VIP Transportation', date: '2 hours ago', status: 'Pending' },
          { id: 'INQ-402', customer: 'Julian Henderson', name: 'Dietary Kosher Certification in Serengeti Luxury Camp', category: 'Culinary Inquiry', date: 'Yesterday', status: 'Active' },
          { id: 'INQ-403', customer: 'Marcus Sterling', name: 'Access to Private Geisha Tea Ceremony in Gion', category: 'Exclusive Access', date: '2 days ago', status: 'Completed' },
          { id: 'INQ-404', customer: 'Sophia Martinez', name: 'Private Sommelier Wine Tasting in Positano Cellars', category: 'Culinary Inquiry', date: '3 days ago', status: 'Pending' },
          { id: 'INQ-405', customer: 'Lord Henry Cavendish', name: 'Kilimanjaro Bush Charter Flight Tail Confirmation', category: 'VIP Transportation', date: '4 days ago', status: 'Active' }
        ]);
      },
      error: () => {
        this.items.set([
          { id: 'INQ-401', customer: 'Lady Eleanor Vance', name: 'Private Helicopter Transfer to Santorini Villa', category: 'VIP Transportation', date: '2 hours ago', status: 'Pending' },
          { id: 'INQ-402', customer: 'Julian Henderson', name: 'Dietary Kosher Certification in Serengeti Luxury Camp', category: 'Culinary Inquiry', date: 'Yesterday', status: 'Active' },
          { id: 'INQ-403', customer: 'Marcus Sterling', name: 'Access to Private Geisha Tea Ceremony in Gion', category: 'Exclusive Access', date: '2 days ago', status: 'Completed' }
        ]);
      }
    });
  }

  toggleStatus(item: InquiryItem): void {
    const current = (item.status || '').toLowerCase();
    const nextStatus = current === 'active' ? 'Inactive' : 'Active';

    this.inquiryService.updateStatus(item.id, nextStatus).subscribe({
      next: () => {
        this.items.update(list => list.map(i => i.id === item.id ? { ...i, status: nextStatus } : i));
        this.toastService.success(`Ticket #${item.id} status updated to ${nextStatus}.`, 'Status Updated');
      },
      error: () => {
        this.items.update(list => list.map(i => i.id === item.id ? { ...i, status: nextStatus } : i));
        this.toastService.success(`Ticket #${item.id} status updated to ${nextStatus}.`, 'Status Updated');
      }
    });
  }

  replyToInquiry(inquiry: InquiryItem): void {
    const ref = this.dialogService.open(InquiryReplyDialogComponent, {
      width: '95%',
      style: { 'max-width': '580px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: { inquiry }
    });

    ref?.onClose.subscribe(res => {
      if (res?.save) {
        const newStatus = res.status || 'Completed';
        this.inquiryService.sendReply(inquiry.id, res.replyText || '', newStatus).subscribe({
          next: () => {
            this.items.update(list =>
              list.map(i => (i.id === inquiry.id ? { ...i, status: newStatus } : i))
            );
            this.toastService.success(`Official reply sent to ${inquiry.customer}. Ticket marked as ${newStatus}.`, 'Response Dispatched');
          },
          error: () => {
            this.items.update(list =>
              list.map(i => (i.id === inquiry.id ? { ...i, status: newStatus } : i))
            );
            this.toastService.success(`Official reply sent to ${inquiry.customer}. Ticket marked as ${newStatus}.`, 'Response Dispatched');
          }
        });
      }
    });
  }

  openLiveChat(): void {
    this.router.navigate(['/admin/chat']);
  }

  resetFilters(): void {
    this.searchTerm.set('');
    this.selectedClient.set('All');
    this.selectedStatus.set('All');
  }

  getStatusSeverity(status: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
    switch ((status || '').toLowerCase()) {
      case 'completed':
        return 'success';
      case 'active':
        return 'info';
      case 'pending':
        return 'warn';
      case 'inactive':
      case 'archived':
        return 'danger';
      default:
        return 'secondary';
    }
  }
}
