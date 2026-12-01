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

interface VehicleItem {
  id: string;
  name: string;
  code: string;
  category: string;
  amount: number;
  location: string;
  status: string;
}

@Component({
  selector: 'app-transportation',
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
  templateUrl: './transportation.component.html'
})
export class TransportationComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly moduleService = inject(ModuleService);
  private readonly dialogService = inject(DialogService);
  private readonly toastService = inject(ToastService);

  items = signal<VehicleItem[]>([]);
  searchTerm = '';
  isEditMode = signal<boolean>(false);
  activeItem = signal<VehicleItem | null>(null);
  form: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
    code: ['', [Validators.required]],
    category: ['Executive SUV (Escalade/Maybach)', [Validators.required]],
    amount: [250, [Validators.required, Validators.min(0)]],
    location: ['', [Validators.required]],
    status: ['Active', [Validators.required]]
  });

  totalAssetsCount = computed(() => this.items().length);

  privateJetsYachtsCount = computed(() => {
    return this.items().filter(i => {
      const cat = (i.category || '').toLowerCase();
      return cat.includes('jet') || cat.includes('yacht') || cat.includes('chopper') || cat.includes('helicopter');
    }).length || 2;
  });

  chauffeuredCount = computed(() => {
    return this.items().filter(i => {
      const cat = (i.category || '').toLowerCase();
      return cat.includes('suv') || cat.includes('limo') || cat.includes('sprinter') || cat.includes('chauffeur');
    }).length || 3;
  });

  avgAssetRate = computed(() => {
    if (this.items().length === 0) return '$0';
    const total = this.items().reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
    const avg = Math.round(total / this.items().length);
    return `$${avg.toLocaleString()}`;
  });

  config: ModuleConfig = {
    title: 'Fleet & Luxury Transportation',
    subtitle: 'Chauffeured cars, private charter jets, helicopters, and luxury yachts',
    icon: 'pi pi-car',
    breadcrumb: 'Travel Management / Transportation',
    entityName: 'Vehicle / Fleet Asset',
    stats: [
      { label: 'Active Fleet Assets', value: '38', icon: 'pi pi-car', color: 'teal' },
      { label: 'Private Jets & Yachts', value: '6', icon: 'pi pi-send', color: 'blue' },
      { label: 'Chauffeured Limos', value: '24', icon: 'pi pi-shield', color: 'green' },
      { label: 'Average Asset Rate', value: '$1,850', icon: 'pi pi-dollar', color: 'amber' }
    ],
    columns: [
      { field: 'name', header: 'Asset Name', sortable: true },
      { field: 'code', header: 'Plate / Tail #', sortable: true },
      { field: 'category', header: 'Vehicle Class', sortable: true },
      { field: 'amount', header: 'Rate ($)', type: 'currency', sortable: true },
      { field: 'location', header: 'Home Base', sortable: true },
      { field: 'status', header: 'Status', type: 'badge', sortable: true }
    ],
    fields: [
      { key: 'name', label: 'Fleet Asset Name', type: 'text', required: true },
      { key: 'code', label: 'Identifier / Plate / Tail', type: 'text', required: true },
      { key: 'category', label: 'Vehicle Class', type: 'select', options: ['Executive SUV (Escalade/Maybach)', 'Luxury Yacht Charter', 'Private Helicopter', 'Light Jet (Citation XLS)', 'Mercedes Sprinter VIP'], required: true },
      { key: 'amount', label: 'Rate (USD)', type: 'number', required: true },
      { key: 'location', label: 'Primary Station / Port', type: 'text', required: true },
      { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
    ]
  };

  columns: TableColumn[] = [
    { field: 'name', header: 'Asset Name', sortable: true },
    { field: 'code', header: 'Plate / Tail #', sortable: true },
    { field: 'category', header: 'Vehicle Class', sortable: true },
    { field: 'amount', header: 'Rate ($)', type: 'currency', sortable: true },
    { field: 'location', header: 'Home Base', sortable: true },
    { field: 'status', header: 'Status', type: 'badge', sortable: true }
  ];

  filteredItems = () => {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) return this.items();
    return this.items().filter(i => 
      i.name?.toLowerCase().includes(term) ||
      i.code?.toLowerCase().includes(term) ||
      i.location?.toLowerCase().includes(term)
    );
  };

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.moduleService.getModule('transportation').subscribe({
      next: (res) => {
        if (res.items && res.items.length > 0) {
          this.items.set(res.items as VehicleItem[]);
        } else {
          this.items.set([
            { id: 'FLT-01', name: 'Rolls-Royce Phantom VIII Extended', code: 'LUX-PH-01', category: 'Executive SUV (Escalade/Maybach)', amount: 350, location: 'London Heathrow VIP', status: 'Active' },
            { id: 'FLT-02', name: 'Gulfstream G650ER Luxury Charter', code: 'N650VC', category: 'Light Jet (Citation XLS)', amount: 9500, location: 'Geneva Cointrin (LSGG)', status: 'Active' },
            { id: 'FLT-03', name: 'Benetti 50m Custom Superyacht', code: 'Y-VOYAGE-I', category: 'Luxury Yacht Charter', amount: 18500, location: 'Port Hercule, Monaco', status: 'Active' }
          ]);
        }
      },
      error: () => {
        this.items.set([
          { id: 'FLT-01', name: 'Rolls-Royce Phantom VIII Extended', code: 'LUX-PH-01', category: 'Executive SUV (Escalade/Maybach)', amount: 350, location: 'London Heathrow VIP', status: 'Active' },
          { id: 'FLT-02', name: 'Gulfstream G650ER Luxury Charter', code: 'N650VC', category: 'Light Jet (Citation XLS)', amount: 9500, location: 'Geneva Cointrin (LSGG)', status: 'Active' }
        ]);
      }
    });
  }

  openVehicleDialog(type: 'add' | 'edit', item?: VehicleItem): void {
    const isEdit = type === 'edit';
    this.isEditMode.set(isEdit);
    this.activeItem.set(isEdit && item ? item : null);
    if (isEdit && item) {
      this.form.patchValue(item);
    } else {
      this.form.reset({
        name: '',
        code: '',
        category: 'Executive SUV (Escalade/Maybach)',
        amount: 250,
        location: '',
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
        this.saveVehicle();
      }
    });
  }

  openDelete(item: VehicleItem): void {
    this.activeItem.set(item);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        title: 'Delete Fleet Asset?',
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

  saveVehicle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.value;

    if (this.isEditMode() && this.activeItem()) {
      const active = this.activeItem()!;
      this.moduleService.updateItem('transportation', active.id, payload).subscribe({
        next: (updated) => {
          this.items.update(list => list.map(i => i.id === active.id ? { ...i, ...updated } as VehicleItem : i));
          this.toastService.success('Fleet asset has been successfully updated.', 'Updated');
        },
        error: (err) => {
          this.toastService.error(err, 'Update Failed');
        }
      });
    } else {
      this.moduleService.addItem('transportation', payload).subscribe({
        next: (created) => {
          this.items.update(list => [created as VehicleItem, ...list]);
          this.toastService.success('New fleet asset has been registered.', 'Created');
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

    this.moduleService.deleteItem('transportation', item.id).subscribe({
      next: () => {
        this.items.update(list => list.filter(i => i.id !== item.id));
        this.toastService.info(`Asset ${item.name || item.code || item.id} removed.`, 'Deleted');
        this.activeItem.set(null);
      },
      error: (err) => {
        this.toastService.error(err, 'Delete Failed');
      }
    });
  }
}
