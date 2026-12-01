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

interface HotelItem {
  id: string;
  name: string;
  location: string;
  category: string;
  amount: number;
  rating?: number;
  status: string;
}

@Component({
  selector: 'app-hotels',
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
  templateUrl: './hotels.component.html'
})
export class HotelsComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly moduleService = inject(ModuleService);
  private readonly dialogService = inject(DialogService);
  private readonly toastService = inject(ToastService);

  items = signal<HotelItem[]>([]);
  searchTerm = '';
  isEditMode = signal<boolean>(false);
  activeItem = signal<HotelItem | null>(null);
  form: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
    location: ['', [Validators.required]],
    category: ['5-Star Luxury Resort', [Validators.required]],
    amount: [500, [Validators.required, Validators.min(0)]],
    rating: [5, [Validators.required, Validators.min(1), Validators.max(5)]],
    status: ['Active', [Validators.required]]
  });

  partnerPropertiesCount = computed(() => this.items().length);

  luxuryVillasCount = computed(() => {
    return this.items().filter(i => (i.category || '').toLowerCase().includes('villa')).length || 1;
  });

  avgRoomRate = computed(() => {
    if (this.items().length === 0) return '$0/night';
    const total = this.items().reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
    const avg = Math.round(total / this.items().length);
    return `$${avg.toLocaleString()}/night`;
  });

  topRatedCount = computed(() => {
    return this.items().filter(i => (i.rating || 0) >= 4.9).length;
  });

  config: ModuleConfig = {
    title: 'Hotels & Luxury Accommodations',
    subtitle: 'Partner resorts, boutique châteaux, and private villas directory',
    icon: 'pi pi-building',
    breadcrumb: 'Travel Management / Hotels',
    entityName: 'Property',
    stats: [
      { label: 'Partner Properties', value: '112', icon: 'pi pi-building', color: 'teal' },
      { label: 'Luxury Villas', value: '45', icon: 'pi pi-home', color: 'amber' },
      { label: 'Avg Room Rate', value: '$680/night', icon: 'pi pi-credit-card', color: 'green' },
      { label: 'Top Rated (4.9+★)', value: '88', icon: 'pi pi-star', color: 'blue' }
    ],
    columns: [
      { field: 'name', header: 'Property Name', sortable: true },
      { field: 'location', header: 'Destination', sortable: true },
      { field: 'category', header: 'Classification', sortable: true },
      { field: 'amount', header: 'Nightly Rate', type: 'currency', sortable: true },
      { field: 'rating', header: 'Stars', type: 'rating', sortable: true },
      { field: 'status', header: 'Status', type: 'badge', sortable: true }
    ],
    fields: [
      { key: 'name', label: 'Property Title', type: 'text', required: true },
      { key: 'location', label: 'City & Country', type: 'text', required: true },
      { key: 'category', label: 'Property Type', type: 'select', options: ['5-Star Luxury Resort', 'Private Villa Estate', 'Historic Boutique Hotel', 'Eco-Lodge Sanctuary', 'Heritage Palace'], required: true },
      { key: 'amount', label: 'Average Nightly Rate ($)', type: 'number', required: true },
      { key: 'rating', label: 'Star Rating (1-5)', type: 'number', required: true },
      { key: 'status', label: 'Contract Status', type: 'select', options: ['Active', 'Inactive'], required: true }
    ]
  };

  columns: TableColumn[] = [
    { field: 'name', header: 'Property Name', sortable: true },
    { field: 'location', header: 'Destination', sortable: true },
    { field: 'category', header: 'Property Type', sortable: true },
    { field: 'amount', header: 'Nightly Rate ($)', type: 'currency', sortable: true },
    { field: 'rating', header: 'Stars', type: 'rating', sortable: true },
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
    this.moduleService.getModule('hotels').subscribe({
      next: (res) => {
        if (res.items && res.items.length > 0) {
          this.items.set(res.items as HotelItem[]);
        } else {
          this.items.set([
            { id: 'HTL-001', name: 'Aman Tokyo Sanctuary', location: 'Tokyo, Japan', category: '5-Star Luxury Resort', amount: 1250, rating: 5.0, status: 'Active' },
            { id: 'HTL-002', name: 'Grace Hotel Auberge Resorts', location: 'Santorini, Greece', category: 'Historic Boutique Hotel', amount: 980, rating: 5.0, status: 'Active' },
            { id: 'HTL-003', name: 'Four Seasons Resort Bora Bora', location: 'Bora Bora, French Polynesia', category: '5-Star Luxury Resort', amount: 1650, rating: 5.0, status: 'Active' },
            { id: 'HTL-004', name: 'The Oberoi Udaivilas', location: 'Udaipur, India', category: 'Heritage Palace', amount: 820, rating: 4.9, status: 'Active' }
          ]);
        }
      },
      error: () => {
        this.items.set([
          { id: 'HTL-001', name: 'Aman Tokyo Sanctuary', location: 'Tokyo, Japan', category: '5-Star Luxury Resort', amount: 1250, rating: 5.0, status: 'Active' },
          { id: 'HTL-002', name: 'Grace Hotel Auberge Resorts', location: 'Santorini, Greece', category: 'Historic Boutique Hotel', amount: 980, rating: 5.0, status: 'Active' }
        ]);
      }
    });
  }

  openHotelDialog(type: 'add' | 'edit', item?: HotelItem): void {
    const isEdit = type === 'edit';
    this.isEditMode.set(isEdit);
    this.activeItem.set(isEdit && item ? item : null);
    if (isEdit && item) {
      this.form.patchValue(item);
    } else {
      this.form.reset({
        name: '',
        location: '',
        category: '5-Star Luxury Resort',
        amount: 500,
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
        this.saveHotel();
      }
    });
  }

  openDelete(item: HotelItem): void {
    this.activeItem.set(item);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        title: 'Delete Property?',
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

  saveHotel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.value;

    if (this.isEditMode() && this.activeItem()) {
      const active = this.activeItem()!;
      this.moduleService.updateItem('hotels', active.id, payload).subscribe({
        next: (updated) => {
          this.items.update(list => list.map(i => i.id === active.id ? { ...i, ...updated } as HotelItem : i));
          this.toastService.success('Hotel property has been successfully updated.', 'Updated');
        },
        error: (err) => {
          this.toastService.error(err, 'Update Failed');
        }
      });
    } else {
      this.moduleService.addItem('hotels', payload).subscribe({
        next: (created) => {
          this.items.update(list => [created as HotelItem, ...list]);
          this.toastService.success('New luxury hotel property has been registered.', 'Created');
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

    this.moduleService.deleteItem('hotels', item.id).subscribe({
      next: () => {
        this.items.update(list => list.filter(i => i.id !== item.id));
        this.toastService.info(`Property ${item.name || item.id} removed.`, 'Deleted');
        this.activeItem.set(null);
      },
      error: (err) => {
        this.toastService.error(err, 'Delete Failed');
      }
    });
  }
}
