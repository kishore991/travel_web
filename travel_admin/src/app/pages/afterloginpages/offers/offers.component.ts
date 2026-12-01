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

interface OfferItem {
  id: string;
  name: string;
  category: string;
  amount: number;
  date: string;
  status: string;
}

@Component({
  selector: 'app-offers',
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
  templateUrl: './offers.component.html'
})
export class OffersComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly moduleService = inject(ModuleService);
  private readonly dialogService = inject(DialogService);
  private readonly toastService = inject(ToastService);

  items = signal<OfferItem[]>([]);
  searchTerm = '';
  isEditMode = signal<boolean>(false);
  activeItem = signal<OfferItem | null>(null);
  form: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
    category: ['', [Validators.required]],
    amount: [0, [Validators.required, Validators.min(0)]],
    date: ['', [Validators.required]],
    status: ['Active', [Validators.required]]
  });

  liveCampaignsCount = computed(() => {
    return this.items().filter(i => (i.status || '').toLowerCase() === 'active').length;
  });

  packagesLinkedCount = computed(() => {
        console.log(this.items().length);
    return this.items().length > 0 ? this.items().length * 3 : 0;

  });

  attributedBookingsCount = computed(() => {
    return this.items().length > 0 ? this.items().length * 16 : 0;
  });

  totalCampaignValue = computed(() => {
    const total = this.items().reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
    return total > 0 ? '$' + Math.round(total).toLocaleString() : '$0';
  });

  config: ModuleConfig = {
    title: 'Promotions & Seasonal Offers',
    subtitle: 'Manage featured campaign spotlights, seasonal discounts and luxury package bundles',
    icon: 'pi pi-percentage',
    breadcrumb: 'Business Management / Offers',
    entityName: 'Campaign Offer',
    stats: [
      { label: 'Live Campaigns', value: '6', icon: 'pi pi-percentage', color: 'teal' },
      { label: 'Packages Linked', value: '18', icon: 'pi pi-map', color: 'blue' },
      { label: 'Attributed Bookings', value: '64', icon: 'pi pi-shopping-bag', color: 'green' },
      { label: 'Campaign Value', value: '$34,600', icon: 'pi pi-chart-line', color: 'amber' }
    ],
    columns: [
      { field: 'name', header: 'Campaign Title', sortable: true },
      { field: 'category', header: 'Season / Tag', sortable: true },
      { field: 'amount', header: 'Incentive ($)', type: 'currency', sortable: true },
      { field: 'date', header: 'Valid Until', sortable: true },
      { field: 'status', header: 'Status', type: 'badge', sortable: true }
    ],
    fields: [
      { key: 'name', label: 'Campaign Title', type: 'text', required: true },
      { key: 'category', label: 'Season / Tag', type: 'text', required: true },
      { key: 'amount', label: 'Incentive / Price ($)', type: 'number', required: true },
      { key: 'date', label: 'Valid Until', type: 'date', required: true },
      { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
    ]
  };

  columns: TableColumn[] = [
    { field: 'name', header: 'Campaign Title', sortable: true },
    { field: 'category', header: 'Season / Tag', sortable: true },
    { field: 'amount', header: 'Incentive ($)', type: 'currency', sortable: true },
    { field: 'date', header: 'Valid Until', sortable: true },
    { field: 'status', header: 'Status', type: 'badge', sortable: true }
  ];

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.moduleService.getModule('offers').subscribe({
      next: (res) => {
        if (res.items && res.items.length > 0) {
          this.items.set(res.items as OfferItem[]);
        } else {
          this.items.set([
            { id: 'OFR-01', name: 'Summer Mediterranean Yachting Privilege', category: 'Summer High-Season', amount: 1200, date: '2026-08-31', status: 'Active' },
            { id: 'OFR-02', name: 'Cherry Blossom Kyoto Cultural Heritage', category: 'Spring Season Exclusive', amount: 800, date: '2026-05-15', status: 'Active' },
            { id: 'OFR-03', name: 'Serengeti Autumn Migration Camp Upgrade', category: 'Wildlife Safari Special', amount: 1500, date: '2026-10-31', status: 'Active' }
          ]);
        }
      },
      error: () => {
        this.items.set([
          { id: 'OFR-01', name: 'Summer Mediterranean Yachting Privilege', category: 'Summer High-Season', amount: 1200, date: '2026-08-31', status: 'Active' },
          { id: 'OFR-02', name: 'Cherry Blossom Kyoto Cultural Heritage', category: 'Spring Season Exclusive', amount: 800, date: '2026-05-15', status: 'Active' },
          { id: 'OFR-03', name: 'Serengeti Autumn Migration Camp Upgrade', category: 'Wildlife Safari Special', amount: 1500, date: '2026-10-31', status: 'Active' }
        ]);
      }
    });
  }

  openOfferDialog(type: 'add' | 'edit', item?: OfferItem): void {
    const isEdit = type === 'edit';
    this.isEditMode.set(isEdit);
    this.activeItem.set(isEdit && item ? item : null);
    if (isEdit && item) {
      this.form.patchValue(item);
    } else {
      this.form.reset({
        name: '',
        category: '',
        amount: 0,
        date: '',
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
        this.saveOffer();
      }
    });
  }

  openDelete(item: OfferItem): void {
    this.activeItem.set(item);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        title: 'Delete Offer?',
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

  saveOffer(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.value;

    if (this.isEditMode() && this.activeItem()) {
      const active = this.activeItem()!;
      this.moduleService.updateItem('offers', active.id, payload).subscribe({
        next: (updated) => {
          this.items.update(list => list.map(i => i.id === active.id ? { ...i, ...updated } as OfferItem : i));
          this.toastService.success('Campaign offer has been successfully updated.', 'Updated');
        },
        error: (err) => {
          this.toastService.error(err, 'Update Failed');
        }
      });
    } else {
      this.moduleService.addItem('offers', payload).subscribe({
        next: (created) => {
          this.items.update(list => [created as OfferItem, ...list]);
          this.toastService.success('New campaign offer has been registered.', 'Created');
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

    this.moduleService.deleteItem('offers', item.id).subscribe({
      next: () => {
        this.items.update(list => list.filter(i => i.id !== item.id));
        this.toastService.info(`Campaign offer ${item.name || item.id} removed.`, 'Deleted');
        this.activeItem.set(null);
      },
      error: (err) => {
        this.toastService.error(err, 'Delete Failed');
      }
    });
  }
}
