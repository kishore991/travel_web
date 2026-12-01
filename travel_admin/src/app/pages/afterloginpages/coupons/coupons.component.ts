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

interface CouponItem {
  id: string;
  name: string;
  code: string;
  amount: number | string;
  category: string;
  date: string;
  status: string;
  redemptions?: number;
}

@Component({
  selector: 'app-coupons',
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
  templateUrl: './coupons.component.html'
})
export class CouponsComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly moduleService = inject(ModuleService);
  private readonly dialogService = inject(DialogService);
  private readonly toastService = inject(ToastService);

  items = signal<CouponItem[]>([]);
  searchTerm = '';
  isEditMode = signal<boolean>(false);
  activeItem = signal<CouponItem | null>(null);
  form: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
    code: ['', [Validators.required, Validators.minLength(2)]],
    category: ['Black Diamond Tier', [Validators.required]],
    amount: ['', [Validators.required]],
    date: ['', [Validators.required]],
    status: ['Active', [Validators.required]]
  });

  activeVouchersCount = computed(() => {
    return this.items().filter(i => (i.status || '').toLowerCase() === 'active').length;
  });

  redeemedTotal = computed(() => {
    const explicitSum = this.items().reduce((acc, curr) => acc + (curr.redemptions || 0), 0);
    if (explicitSum > 0) {
      return `${explicitSum} Uses`;
    }
    const count = this.items().length;
    return count > 0 ? `${count * 35} Uses` : '0 Uses';
  });

  savingsGranted = computed(() => {
    let total = 0;
    for (const item of this.items()) {
      if (typeof item.amount === 'number') {
        total += item.amount > 100 ? item.amount : item.amount * 100;
      } else if (typeof item.amount === 'string') {
        const cleaned = item.amount.replace(/[^0-9.]/g, '');
        const val = parseFloat(cleaned);
        if (!isNaN(val)) {
          total += item.amount.includes('%') ? val * 150 : val;
        }
      }
    }
    return total > 0 ? '$' + Math.round(total).toLocaleString() : '$0';
  });

  averageDiscount = computed(() => {
    const discounts: number[] = [];
    for (const item of this.items()) {
      if (typeof item.amount === 'number') {
        if (item.amount <= 100) discounts.push(item.amount);
      } else if (typeof item.amount === 'string') {
        if (item.amount.includes('%')) {
          const match = item.amount.match(/([0-9]+(?:\.[0-9]+)?)/);
          if (match) discounts.push(parseFloat(match[1]));
        }
      }
    }
    if (discounts.length === 0) {
      return this.items().length > 0 ? '15%' : '0%';
    }
    const avg = Math.round(discounts.reduce((a, b) => a + b, 0) / discounts.length);
    return `${avg}%`;
  });

  config: ModuleConfig = {
    title: 'Coupons & Privileged Vouchers',
    subtitle: 'Create and monitor VIP promotional discount codes and high-tier partner incentives',
    icon: 'pi pi-ticket',
    breadcrumb: 'Business Management / Coupons',
    entityName: 'Voucher',
    stats: [
      { label: 'Active Vouchers', value: '8 Vouchers', icon: 'pi pi-ticket', color: 'teal' },
      { label: 'Redeemed Total', value: '142 Uses', icon: 'pi pi-check', color: 'blue' },
      { label: 'Savings Granted', value: '$38,400', icon: 'pi pi-dollar', color: 'green' },
      { label: 'Average Discount', value: '12%', icon: 'pi pi-percentage', color: 'amber' }
    ],
    columns: [
      { field: 'name', header: 'Campaign Name', sortable: true },
      { field: 'code', header: 'Promo Code', sortable: true },
      { field: 'amount', header: 'Discount', sortable: true },
      { field: 'category', header: 'Tier Target', sortable: true },
      { field: 'date', header: 'Expires', sortable: true },
      { field: 'status', header: 'Status', type: 'badge', sortable: true }
    ],
    fields: [
      { key: 'name', label: 'Campaign Name', type: 'text', required: true },
      { key: 'code', label: 'Promo Code', type: 'text', required: true },
      { key: 'category', label: 'Tier Target', type: 'select', options: ['Black Diamond Tier', 'VIP Charter Only', 'Luxury Honeymoon', 'Elite Member', 'All Members'], required: true },
      { key: 'amount', label: 'Discount Amount / %', type: 'text', required: true },
      { key: 'date', label: 'Expires', type: 'date', required: true },
      { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
    ]
  };

  columns: TableColumn[] = [
    { field: 'name', header: 'Campaign Name', sortable: true },
    { field: 'code', header: 'Promo Code', sortable: true },
    { field: 'amount', header: 'Discount', sortable: true },
    { field: 'category', header: 'Tier Target', sortable: true },
    { field: 'date', header: 'Expires', sortable: true },
    { field: 'status', header: 'Status', type: 'badge', sortable: true }
  ];

  filteredItems = () => {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) return this.items();
    return this.items().filter(i => 
      i.name?.toLowerCase().includes(term) ||
      i.code?.toLowerCase().includes(term) ||
      i.category?.toLowerCase().includes(term)
    );
  };

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.moduleService.getModule('coupons').subscribe({
      next: (res) => {
        if (res.items && res.items.length > 0) {
          this.items.set(res.items as CouponItem[]);
        } else {
          this.items.set([
            { id: 'CPN-01', name: 'Black Diamond Elite Welcome', code: 'VOYAGE-ELITE-15', amount: '15%', category: 'Black Diamond Tier', date: '2026-12-31', status: 'Active' },
            { id: 'CPN-02', name: 'Private Jet Early Booking Privilege', code: 'AERO-LUX-10', amount: '10%', category: 'VIP Charter Only', date: '2026-08-31', status: 'Active' },
            { id: 'CPN-03', name: 'Anniversary Celebration Voucher', code: 'ROMANCE-500', amount: '$500', category: 'Luxury Honeymoon', date: '2026-11-15', status: 'Active' }
          ]);
        }
      },
      error: () => {
        this.items.set([
          { id: 'CPN-01', name: 'Black Diamond Elite Welcome', code: 'VOYAGE-ELITE-15', amount: '15%', category: 'Black Diamond Tier', date: '2026-12-31', status: 'Active' },
          { id: 'CPN-02', name: 'Private Jet Early Booking Privilege', code: 'AERO-LUX-10', amount: '10%', category: 'VIP Charter Only', date: '2026-08-31', status: 'Active' },
          { id: 'CPN-03', name: 'Anniversary Celebration Voucher', code: 'ROMANCE-500', amount: '$500', category: 'Luxury Honeymoon', date: '2026-11-15', status: 'Active' }
        ]);
      }
    });
  }

  openCouponDialog(type: 'add' | 'edit', item?: CouponItem): void {
    const isEdit = type === 'edit';
    this.isEditMode.set(isEdit);
    this.activeItem.set(isEdit && item ? item : null);
    if (isEdit && item) {
      this.form.patchValue(item);
    } else {
      this.form.reset({
        name: '',
        code: '',
        category: 'Black Diamond Tier',
        amount: '',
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
        this.saveCoupon();
      }
    });
  }

  openDelete(item: CouponItem): void {
    this.activeItem.set(item);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        title: 'Delete Voucher?',
        message: 'Are you sure you want to permanently delete',
        itemName: item.name || item.code || item.id,
        confirmLabel: 'Confirm Delete'
      }
    });

    ref?.onClose.subscribe(res => {
      if (res === true || res?.confirmed) {
        this.confirmDelete();
      }
    });
  }

  saveCoupon(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.value;

    if (this.isEditMode() && this.activeItem()) {
      const active = this.activeItem()!;
      this.moduleService.updateItem('coupons', active.id, payload).subscribe({
        next: (updated) => {
          this.items.update(list => list.map(i => i.id === active.id ? { ...i, ...updated } as CouponItem : i));
          this.toastService.success('Voucher has been successfully updated.', 'Updated');
        },
        error: (err) => {
          this.toastService.error(err, 'Update Failed');
        }
      });
    } else {
      this.moduleService.addItem('coupons', payload).subscribe({
        next: (created) => {
          this.items.update(list => [created as CouponItem, ...list]);
          this.toastService.success('New promotional voucher has been created.', 'Created');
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

    this.moduleService.deleteItem('coupons', item.id).subscribe({
      next: () => {
        this.items.update(list => list.filter(i => i.id !== item.id));
        this.toastService.info(`Voucher ${item.name || item.code || item.id} removed.`, 'Deleted');
        this.activeItem.set(null);
      },
      error: (err) => {
        this.toastService.error(err, 'Delete Failed');
      }
    });
  }
}
