import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { DialogService } from 'primeng/dynamicdialog';
import { ModuleConfig } from '../../../models/module-view.model';
import { ModuleService } from '../../../services/module.service';
import { ToastService } from '../../../services/toast.service';
import { GenericRecordDialogComponent, ConfirmDialogComponent } from '../../../dialogs';
import { CommonPageHeaderComponent, CommonTableComponent, CommonSearchComponent, CommonKpiCardComponent, TableColumn } from '../../../shared/components';

interface ActivityItem {
  id: string;
  name: string;
  location: string;
  category: string;
  amount: number;
  rating?: number;
  status: string;
}

@Component({
  selector: 'app-activities',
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
  templateUrl: './activities.component.html'
})
export class ActivitiesComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly moduleService = inject(ModuleService);
  private readonly dialogService = inject(DialogService);
  private readonly toastService = inject(ToastService);

  items = signal<ActivityItem[]>([]);
  searchTerm = '';
  isEditMode = signal<boolean>(false);
  activeItem = signal<ActivityItem | null>(null);
  form: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
    location: ['', [Validators.required]],
    category: ['Air & Adventure', [Validators.required]],
    amount: [200, [Validators.required, Validators.min(0)]],
    rating: [5, [Validators.min(1), Validators.max(5)]],
    status: ['Active', [Validators.required]]
  });

  totalExcursionsCount = computed(() => this.items().length);

  safariCount = computed(() => {
    return this.items().filter(i => {
      const cat = (i.category || '').toLowerCase();
      return cat.includes('safari') || cat.includes('adventure') || cat.includes('air');
    }).length || 2;
  });

  avgGuestRating = computed(() => {
    if (this.items().length === 0) return '5.0 ★';
    const total = this.items().reduce((acc, curr) => acc + (Number(curr.rating) || 5), 0);
    const avg = (total / this.items().length).toFixed(2);
    return `${avg} ★`;
  });

  avgTicketPrice = computed(() => {
    if (this.items().length === 0) return '$0';
    const total = this.items().reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
    const avg = Math.round(total / this.items().length);
    return `$${avg.toLocaleString()}`;
  });

  config: ModuleConfig = {
    title: 'Activities & Excursions',
    subtitle: 'Manage bookable day trips, adventure activities and bespoke experiences',
    icon: 'pi pi-ticket',
    breadcrumb: 'Travel Management / Activities',
    entityName: 'Activity',
    stats: [
      { label: 'Active Activities', value: '48', icon: 'pi pi-compass', color: 'teal' },
      { label: 'Avg Ticket Price', value: '$240', icon: 'pi pi-dollar', color: 'green' },
      { label: 'Top Rated', value: 'Cappadocia Ballooning (4.9★)', icon: 'pi pi-star', color: 'amber' },
      { label: 'Available Guides', value: '32 Certified', icon: 'pi pi-users', color: 'blue' }
    ],
    columns: [
      { field: 'name', header: 'Activity Title', sortable: true },
      { field: 'location', header: 'Location', sortable: true },
      { field: 'category', header: 'Activity Type', sortable: true },
      { field: 'amount', header: 'Price / Person', type: 'currency', sortable: true },
      { field: 'rating', header: 'Guest Rating', type: 'rating', sortable: true },
      { field: 'status', header: 'Availability', type: 'badge', sortable: true }
    ],
    fields: [
      { key: 'name', label: 'Activity Name', type: 'text', required: true },
      { key: 'location', label: 'Location / City', type: 'text', required: true },
      { key: 'category', label: 'Category', type: 'select', options: ['Air & Adventure', 'Water Sports', 'Sightseeing & Art', 'Culinary & Dining', 'Wildlife Safari'], required: true },
      { key: 'amount', label: 'Price (USD)', type: 'number', required: true },
      { key: 'rating', label: 'Rating (1-5)', type: 'number', required: false },
      { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
    ]
  };

  columns: TableColumn[] = [
    { field: 'name', header: 'Activity Name', sortable: true },
    { field: 'location', header: 'Destination', sortable: true },
    { field: 'category', header: 'Category', sortable: true },
    { field: 'amount', header: 'Price ($)', type: 'currency', sortable: true },
    { field: 'rating', header: 'Rating', type: 'rating', sortable: true },
    { field: 'status', header: 'Status', type: 'badge', sortable: true }
  ];

  filteredItems = () => {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) return this.items();
    return this.items().filter(i => 
      i.name?.toLowerCase().includes(term) ||
      i.location?.toLowerCase().includes(term) ||
      i.category?.toLowerCase().includes(term)
    );
  };

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.moduleService.getModule('activities').subscribe({
      next: (res) => {
        if (res.items && res.items.length > 0) {
          this.items.set(res.items as ActivityItem[]);
        } else {
          this.items.set([
            { id: 'ACT-001', name: 'Private Sunset Catamaran & Champagne', location: 'Santorini, Greece', category: 'Water Sports', amount: 850, rating: 5.0, status: 'Active' },
            { id: 'ACT-002', name: 'Helicopter Tour over Mt Fuji & Hakone', location: 'Tokyo, Japan', category: 'Air & Adventure', amount: 1450, rating: 5.0, status: 'Active' },
            { id: 'ACT-003', name: 'Hot Air Balloon Champagne Sunrise', location: 'Serengeti, Tanzania', category: 'Air & Adventure', amount: 620, rating: 4.9, status: 'Active' },
            { id: 'ACT-004', name: 'Private Vineyard Tasting & Truffle Hunt', location: 'Tuscany, Italy', category: 'Culinary & Dining', amount: 480, rating: 4.8, status: 'Active' }
          ]);
        }
      },
      error: () => {
        this.items.set([
          { id: 'ACT-001', name: 'Private Sunset Catamaran & Champagne', location: 'Santorini, Greece', category: 'Water Sports', amount: 850, rating: 5.0, status: 'Active' },
          { id: 'ACT-002', name: 'Helicopter Tour over Mt Fuji & Hakone', location: 'Tokyo, Japan', category: 'Air & Adventure', amount: 1450, rating: 5.0, status: 'Active' }
        ]);
      }
    });
  }

  openActivityDialog(type: 'add' | 'edit', item?: ActivityItem): void {
    const isEdit = type === 'edit';
    this.isEditMode.set(isEdit);
    this.activeItem.set(isEdit && item ? item : null);
    if (isEdit && item) {
      this.form.patchValue(item);
    } else {
      this.form.reset({
        name: '',
        location: '',
        category: 'Air & Adventure',
        amount: 200,
        rating: 5,
        status: 'Active'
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
        this.saveActivity();
      }
    });
  }

  openDelete(item: ActivityItem): void {
    this.activeItem.set(item);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        title: 'Delete Activity?',
        message: 'Are you sure you want to permanently delete',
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

  saveActivity(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.value;

    if (this.isEditMode() && this.activeItem()) {
      const active = this.activeItem()!;
      this.moduleService.updateItem('activities', active.id, payload).subscribe({
        next: (updated) => {
          this.items.update(list => list.map(i => i.id === active.id ? { ...i, ...updated } as ActivityItem : i));
          this.toastService.success('Activity details have been successfully updated.', 'Updated');
        },
        error: (err) => {
          this.toastService.error(err, 'Update Failed');
        }
      });
    } else {
      this.moduleService.addItem('activities', payload).subscribe({
        next: (created) => {
          this.items.update(list => [created as ActivityItem, ...list]);
          this.toastService.success('New excursion activity has been registered.', 'Created');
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

    this.moduleService.deleteItem('activities', item.id).subscribe({
      next: () => {
        this.items.update(list => list.filter(i => i.id !== item.id));
        this.toastService.info(`Activity ${item.name || item.id} removed.`, 'Deleted');
        this.activeItem.set(null);
      },
      error: (err) => {
        this.toastService.error(err, 'Delete Failed');
      }
    });
  }
}
