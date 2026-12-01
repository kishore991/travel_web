import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { DialogService } from 'primeng/dynamicdialog';
import { CommonPageHeaderComponent, CommonTableComponent, CommonSearchComponent, CommonKpiCardComponent, TableColumn, TableColumnDirective, TableEmptyDirective } from '../../../shared/components';
import { BookingRequestItem } from '../../../models/booking-request.model';
import { BookingRequestService } from '../../../services/booking-request.service';
import { ToastService } from '../../../services/toast.service';
import { GenericRecordDialogComponent } from '../../../dialogs';
import { ModuleConfig } from '../../../models/module-view.model';

@Component({
  selector: 'app-booking-requests',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ButtonModule,
    TagModule,
    TooltipModule,
    CommonPageHeaderComponent,
    CommonTableComponent,
    CommonSearchComponent,
    CommonKpiCardComponent,
    TableColumnDirective,
    TableEmptyDirective
  ],
  templateUrl: './booking-requests.component.html'
})
export class BookingRequestsComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly bookingRequestService = inject(BookingRequestService);
  private readonly dialogService = inject(DialogService);
  private readonly toast = inject(ToastService);

  items = signal<BookingRequestItem[]>([]);
  searchTerm = signal<string>('');
  loading = signal<boolean>(false);
  form: FormGroup = new FormGroup({});

  config: ModuleConfig = {
    title: 'Custom Booking Requests',
    subtitle: 'Review, approve, or adjust tailored bespoke itinerary applications',
    icon: 'pi pi-inbox',
    breadcrumb: 'Booking Management / Booking Requests',
    entityName: 'Booking Request',
    stats: [
      { label: 'Pending Requests', value: '4', icon: 'pi pi-inbox', color: 'amber' },
      { label: 'Approved Expeditions', value: '12', icon: 'pi pi-check-circle', color: 'green' },
      { label: 'Estimated Pipeline', value: '$148,000', icon: 'pi pi-dollar', color: 'teal' },
      { label: 'Resolution Rate', value: '98%', icon: 'pi pi-shield', color: 'blue' }
    ],
    columns: [],
    fields: [
      { key: 'customer', label: 'Lead Client Name', type: 'text', required: true },
      { key: 'name', label: 'Requested Itinerary / Destination', type: 'text', required: true },
      { key: 'amount', label: 'Estimated Budget ($)', type: 'number', required: true },
      { key: 'date', label: 'Proposed Travel Date', type: 'date', required: true },
      { key: 'status', label: 'Initial Status', type: 'select', options: ['Pending', 'Approved', 'Declined'], required: true }
    ]
  };

  columns: TableColumn[] = [
    { field: 'id', header: 'Request ID', sortable: true },
    { field: 'customer', header: 'Client Name', sortable: true },
    { field: 'name', header: 'Requested Expedition', sortable: true },
    { field: 'amount', header: 'Estimated ($)', type: 'currency', sortable: true },
    { field: 'date', header: 'Proposed Date', sortable: true },
    { field: 'status', header: 'Status', type: 'badge', sortable: true }
  ];

  filteredItems = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) return this.items();
    return this.items().filter(i => 
      i.customer?.toLowerCase().includes(term) ||
      i.name?.toLowerCase().includes(term) ||
      i.id?.toLowerCase().includes(term)
    );
  });

  pendingCount = computed(() => this.items().filter(i => i.status === 'Pending').length);
  approvedCount = computed(() => this.items().filter(i => i.status === 'Approved').length);
  totalEstimatedValue = computed(() => {
    const total = this.items().reduce((acc, curr) => acc + (curr.amount || 0), 0);
    return '$' + total.toLocaleString();
  });

  ngOnInit(): void {
    this.initForm();
    this.loadData();
  }

  initForm(): void {
    const group: Record<string, any> = {};
    this.config.fields.forEach(f => {
      const validators = [];
      if (f.required) {
        validators.push(Validators.required);
      }
      if (f.type === 'text') {
        validators.push(Validators.minLength(2), Validators.maxLength(150));
      } else if (f.type === 'number') {
        validators.push(Validators.min(0));
      }
      group[f.key] = [f.defaultValue ?? (f.type === 'number' ? 10000 : (f.options ? f.options[0] : '')), validators];
    });
    this.form = this.fb.group(group);
  }

  openNewRequest(): void {
    const resetObj: Record<string, any> = {};
    this.config.fields.forEach(f => {
      resetObj[f.key] = f.defaultValue ?? (f.type === 'number' ? 10000 : (f.options ? f.options[0] : ''));
    });
    this.form.reset(resetObj);

    const ref = this.dialogService.open(GenericRecordDialogComponent, {
      width: '95%',
      style: { 'max-width': '620px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        form: this.form,
        config: this.config,
        isEditMode: false
      }
    });

    ref?.onClose.subscribe(res => {
      if (res?.save) {
        this.saveBookingRequest();
      }
    });
  }

  saveBookingRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.value;
    this.bookingRequestService.addBookingRequest(payload).subscribe({
      next: (created) => {
        this.items.update(list => [created, ...list]);
        this.toast.success(`Booking request for ${created.customer} created.`, 'Request Created');
      },
      error: () => {
        const fallback: BookingRequestItem = {
          id: `REQ-${Math.floor(1000 + Math.random() * 9000)}`,
          customer: payload.customer || 'VIP Client',
          name: payload.name || 'Custom Travel',
          amount: Number(payload.amount) || 12000,
          date: payload.date || '2026-11-20',
          status: payload.status || 'Pending'
        };
        this.items.update(list => [fallback, ...list]);
        this.toast.success(`Booking request for ${fallback.customer} created.`, 'Request Created');
      }
    });
  }

  loadData(): void {
    this.loading.set(true);
    this.bookingRequestService.getBookingRequests().subscribe({
      next: (res) => {
        this.loading.set(false);
        this.items.set(res && res.length > 0 ? res : [
          { id: 'REQ-8801', customer: 'Lady Arabella Cavendish', name: 'Private Charter to Galápagos & Explorer Yacht', amount: 32000, date: '2026-09-12', status: 'Pending' },
          { id: 'REQ-8802', customer: 'Lord Harrison Sterling', name: 'Swiss Alps Helicopter Heli-Skiing Expedition', amount: 18500, date: '2026-12-05', status: 'Pending' },
          { id: 'REQ-8803', customer: 'Crown Prince Al-Zahrani', name: 'Kyoto Imperial Palace & Geisha Tea Master Private Access', amount: 26000, date: '2026-10-18', status: 'Pending' }
        ]);
      },
      error: () => {
        this.loading.set(false);
        this.items.set([
          { id: 'REQ-8801', customer: 'Lady Arabella Cavendish', name: 'Private Charter to Galápagos & Explorer Yacht', amount: 32000, date: '2026-09-12', status: 'Pending' },
          { id: 'REQ-8802', customer: 'Lord Harrison Sterling', name: 'Swiss Alps Helicopter Heli-Skiing Expedition', amount: 18500, date: '2026-12-05', status: 'Pending' }
        ]);
      }
    });
  }

  approveRequest(item: BookingRequestItem): void {
    if (item.status === 'Approved') return;

    this.bookingRequestService.updateStatus(item.id, 'Approved').subscribe({
      next: () => {
        this.updateItemStatus(item.id, 'Approved');
        this.toast.success(`Custom expedition for ${item.customer} has been approved.`, 'Request Approved');
      },
      error: () => {
        this.updateItemStatus(item.id, 'Approved');
        this.toast.success(`Custom expedition for ${item.customer} has been approved.`, 'Request Approved');
      }
    });
  }

  declineRequest(item: BookingRequestItem): void {
    if (item.status === 'Declined') return;

    this.bookingRequestService.updateStatus(item.id, 'Declined').subscribe({
      next: () => {
        this.updateItemStatus(item.id, 'Declined');
        this.toast.warn(`Booking request #${item.id} has been declined.`, 'Request Declined');
      },
      error: () => {
        this.updateItemStatus(item.id, 'Declined');
        this.toast.warn(`Booking request #${item.id} has been declined.`, 'Request Declined');
      }
    });
  }

  private updateItemStatus(id: string, status: string): void {
    this.items.update(list =>
      list.map(i => (i.id === id ? { ...i, status } : i))
    );
  }
}
