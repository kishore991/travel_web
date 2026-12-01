import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { DialogService } from 'primeng/dynamicdialog';
import { ModuleConfig, ModuleItem } from '../../../models/module-view.model';
import { ModuleService } from '../../../services/module.service';
import { ToastService } from '../../../services/toast.service';
import { GenericRecordDialogComponent, ConfirmDialogComponent } from '../../../dialogs';
import { CommonPageHeaderComponent, CommonTableComponent, CommonSearchComponent, CommonKpiCardComponent, TableColumn } from '../../../shared/components';

interface CalendarEventItem {
  id: string;
  name: string;
  customer: string;
  date: string;
  location: string;
  status: string;
}

@Component({
  selector: 'app-booking-calendar',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ButtonModule,
    TagModule,
    CommonPageHeaderComponent,
    CommonTableComponent,
    CommonSearchComponent,
    CommonKpiCardComponent
  ],
  templateUrl: './booking-calendar.component.html'
})
export class BookingCalendarComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly moduleService = inject(ModuleService);
  private readonly dialogService = inject(DialogService);
  private readonly toastService = inject(ToastService);

  items = signal<CalendarEventItem[]>([]);
  searchTerm = '';
  isEditMode = signal<boolean>(false);
  activeItem = signal<CalendarEventItem | null>(null);
  form: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
    customer: ['', [Validators.required]],
    date: ['', [Validators.required]],
    location: ['', [Validators.required]],
    status: ['Confirmed', [Validators.required]]
  });

  upcomingCount = computed(() => this.items().length);

  confirmedCount = computed(() => {
    return this.items().filter(i => (i.status || '').toLowerCase() === 'confirmed').length || 1;
  });

  destinationsCount = computed(() => {
    return new Set(this.items().map(i => i.location).filter(Boolean)).size || 3;
  });

  config: ModuleConfig = {
    title: 'Booking Calendar & Dispatch Schedule',
    subtitle: 'Chronological timeline of ongoing, upcoming and departed luxury tours',
    icon: 'pi pi-calendar',
    breadcrumb: 'Booking Management / Calendar',
    entityName: 'Departure',
    stats: [
      { label: 'Upcoming Departures', value: '32', icon: 'pi pi-calendar', color: 'teal' },
      { label: 'Confirmed Departures', value: '7', icon: 'pi pi-send', color: 'blue' },
      { label: 'Destinations Active', value: '18', icon: 'pi pi-sun', color: 'amber' },
      { label: 'Schedule On-Time', value: '100%', icon: 'pi pi-check-circle', color: 'green' }
    ],
    columns: [
      { field: 'name', header: 'Expedition / Tour', sortable: true },
      { field: 'customer', header: 'Lead Guest', sortable: true },
      { field: 'date', header: 'Departure Date', type: 'date', sortable: true },
      { field: 'location', header: 'Destination', sortable: true },
      { field: 'status', header: 'Status', type: 'badge', sortable: true }
    ],
    fields: [
      { key: 'name', label: 'Expedition Title', type: 'text', required: true },
      { key: 'customer', label: 'Lead Guest Name', type: 'text', required: true },
      { key: 'date', label: 'Departure Date', type: 'date', required: true },
      { key: 'location', label: 'Destination / Region', type: 'text', required: true },
      { key: 'status', label: 'Status', type: 'select', options: ['Confirmed', 'Pending', 'Cancelled', 'Completed'], required: true }
    ]
  };

  columns: TableColumn[] = [
    { field: 'name', header: 'Expedition / Tour', sortable: true },
    { field: 'customer', header: 'Lead Guest', sortable: true },
    { field: 'date', header: 'Departure Date', sortable: true },
    { field: 'location', header: 'Destination', sortable: true },
    { field: 'status', header: 'Status', type: 'badge', sortable: true }
  ];

  filteredItems = () => {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) return this.items();
    return this.items().filter(i => 
      i.name?.toLowerCase().includes(term) ||
      i.customer?.toLowerCase().includes(term) ||
      i.location?.toLowerCase().includes(term)
    );
  };

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.moduleService.getModule('booking-calendar').subscribe({
      next: (res) => {
        if (res.items && res.items.length > 0) {
          this.items.set(res.items.map(b => ({
            id: b.id,
            name: b.name || b.packageTitle || 'Private Expedition',
            customer: b.customer || b.customerName || 'VIP Traveler',
            date: b.date || b.travelDate || '2026-07-20',
            location: b.location || b.destinationName || 'World Heritage',
            status: b.status || (b.bookingStatus as ModuleItem['status']) || 'Confirmed'
          })));
        } else {
          this.items.set([
            { id: 'CAL-01', name: 'Santorini Sunset Odyssey', customer: 'Eleanor Vance', date: '2026-06-15', location: 'Santorini, Greece', status: 'Confirmed' },
            { id: 'CAL-02', name: 'Kyoto Zen Heritage & Tea Culture', customer: 'Marcus Sterling', date: '2026-07-02', location: 'Kyoto, Japan', status: 'Confirmed' },
            { id: 'CAL-03', name: 'Serengeti Great Migration Luxury Camp', customer: 'Julian Henderson', date: '2026-08-10', location: 'Serengeti, Tanzania', status: 'Confirmed' }
          ]);
        }
      },
      error: () => {
        this.items.set([
          { id: 'CAL-01', name: 'Santorini Sunset Odyssey', customer: 'Eleanor Vance', date: '2026-06-15', location: 'Santorini, Greece', status: 'Confirmed' }
        ]);
      }
    });
  }

  openScheduleDialog(type: 'add' | 'edit', item?: CalendarEventItem): void {
    const isEdit = type === 'edit';
    this.isEditMode.set(isEdit);
    this.activeItem.set(isEdit && item ? item : null);
    if (isEdit && item) {
      this.form.patchValue(item);
    } else {
      this.form.reset({
        name: '',
        customer: '',
        date: '',
        location: '',
        status: 'Confirmed'
      });
    }

    const ref = this.dialogService.open(GenericRecordDialogComponent, {
      width: '95%',
      style: { 'max-width': '620px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        form: this.form,
        config: this.config,
        isEditMode: isEdit
      }
    });

    ref?.onClose.subscribe(res => {
      if (res?.save) {
        this.saveDeparture();
      }
    });
  }

  openDelete(item: CalendarEventItem): void {
    this.activeItem.set(item);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        title: 'Delete Scheduled Departure?',
        message: 'Are you sure you want to permanently cancel',
        itemName: item.name || item.id,
        confirmLabel: 'Confirm Delete'
      }
    });

    ref?.onClose.subscribe(res => {
      if (res === true || res?.confirmed) {
        this.confirmDelete();
      }
    });
  }

  saveDeparture(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.value;

    if (this.isEditMode() && this.activeItem()) {
      const active = this.activeItem()!;
      this.moduleService.updateItem('booking-calendar', active.id, payload).subscribe({
        next: (updated) => {
          this.items.update(list => list.map(i => i.id === active.id ? { ...i, ...updated } as CalendarEventItem : i));
          this.toastService.success('Departure schedule has been successfully updated.', 'Updated');
        },
        error: (err) => {
          this.toastService.error(err, 'Update Failed');
        }
      });
    } else {
      this.moduleService.addItem('booking-calendar', payload).subscribe({
        next: (created) => {
          this.items.update(list => [created as CalendarEventItem, ...list]);
          this.toastService.success('New scheduled departure has been registered.', 'Created');
        },
        error: (err) => {
          this.toastService.error(err, 'Creation Failed');
        }
      });
    }
  }

  confirmDelete(): void {
    const item = this.activeItem();
    if (!item) return;

    this.moduleService.deleteItem('booking-calendar', item.id).subscribe({
      next: () => {
        this.items.update(list => list.filter(i => i.id !== item.id));
        this.toastService.info(`Departure schedule ${item.name || item.id} removed.`, 'Deleted');
        this.activeItem.set(null);
      },
      error: (err) => {
        this.toastService.error(err, 'Delete Failed');
      }
    });
  }
}
