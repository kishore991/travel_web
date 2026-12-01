import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';
import { ModuleService } from '../../../services/module.service';
import { CategoryService } from '../../../services/category.service';
import { ModuleConfig, ModuleItem } from '../../../models/module-view.model';
import { CommonTableComponent, TableColumn } from '../../../shared/components/common-table';
import { CommonPageHeaderComponent, CommonSearchComponent } from '../../../shared/components';
import { GenericRecordDialogComponent, GenericViewDialogComponent, ConfirmDialogComponent } from '../../../dialogs';

@Component({
  selector: 'app-generic-module',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TableModule,
    ButtonModule,
    TagModule,
    ToastModule,
    InputTextModule,
    SelectModule,
    CommonTableComponent,
    CommonPageHeaderComponent,
    CommonSearchComponent
  ],
  templateUrl: './generic-module.component.html',
  styleUrl: './generic-module.component.scss'
})
export class GenericModuleComponent implements OnInit {
  moduleKey = signal<string>('');
  config = signal<ModuleConfig | null>(null);
  items = signal<ModuleItem[]>([]);
  globalFilter: string = '';

  tableColumns = computed<TableColumn[]>(() => {
    const cfg = this.config();
    if (!cfg) return [];
    return cfg.columns.map(c => ({
      field: c.field,
      header: c.header,
      sortable: c.sortable,
      type: (c.type as any) || 'text',
      badgeSeverity: (val: any) => this.getBadgeSeverity(val)
    }));
  });

  isEditMode = signal<boolean>(false);
  activeItem = signal<ModuleItem | null>(null);

  form: FormGroup = new FormGroup({});

  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  private readonly moduleService = inject(ModuleService);
  private readonly categoryService = inject(CategoryService);
  private readonly messageService = inject(MessageService);
  private readonly dialogService = inject(DialogService);

  ngOnInit(): void {
    this.route.data.subscribe(data => {
      const key = data['moduleKey'] || this.route.snapshot.paramMap.get('key') || '';
      if (key) {
        this.moduleKey.set(key);
        this.loadModule(key);
      }
    });

    this.route.params.subscribe(params => {
      if (params['key']) {
        this.moduleKey.set(params['key']);
        this.loadModule(params['key']);
      }
    });
  }

  loadModule(key: string): void {
    this.moduleService.getModule(key).subscribe(res => {
      this.categoryService.getCategories().subscribe({
        next: (cats) => {
          if (cats && cats.length > 0) {
            const catNames = cats.map(c => c.name);
            res.config.fields.forEach(f => {
              if (f.key === 'category' && (f.label.toLowerCase().includes('category') || key === 'activities' || key === 'booking-requests')) {
                f.options = catNames;
              }
            });
          }
          this.config.set(res.config);
          this.items.set(res.items);
          this.initForm(res.config);
        },
        error: () => {
          this.config.set(res.config);
          this.items.set(res.items);
          this.initForm(res.config);
        }
      });
    });
  }

  initForm(cfg: ModuleConfig): void {
    const group: Record<string, any> = {};
    cfg.fields.forEach(f => {
      const validators = [];
      if (f.required) {
        validators.push(Validators.required);
      }
      if (f.type === 'text') {
        validators.push(Validators.minLength(2), Validators.maxLength(150));
      } else if (f.type === 'number') {
        validators.push(Validators.min(0), Validators.max(10000000));
      } else if (f.type === 'textarea') {
        validators.push(Validators.minLength(10), Validators.maxLength(2000));
      }
      group[f.key] = [f.defaultValue ?? (f.type === 'number' ? 0 : ''), validators];
    });
    this.form = this.fb.group(group);
  }

  openRecordDialog(type: 'add' | 'edit', item?: ModuleItem): void {
    const isEdit = type === 'edit';
    this.isEditMode.set(isEdit);
    this.activeItem.set(isEdit && item ? item : null);
    if (isEdit && item) {
      this.form.patchValue(item);
    } else if (this.config()) {
      const resetObj: Record<string, any> = {};
      this.config()!.fields.forEach(f => {
        resetObj[f.key] = f.defaultValue ?? (f.type === 'number' ? 0 : (f.options ? f.options[0] : ''));
      });
      this.form.reset(resetObj);
    }

    const ref = this.dialogService.open(GenericRecordDialogComponent, {
      width: '95%',
      style: { 'max-width': '620px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        form: this.form,
        config: this.config(),
        isEditMode: isEdit
      }
    });

    ref?.onClose.subscribe(res => {
      if (res?.save) {
        this.saveItem();
      }
    });
  }

  openView(item: ModuleItem): void {
    this.activeItem.set(item);
    this.dialogService.open(GenericViewDialogComponent, {
      width: '95%',
      style: { 'max-width': '560px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        item,
        config: this.config()
      }
    });
  }

  openDelete(item: ModuleItem): void {
    this.activeItem.set(item);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        title: 'Delete Record?',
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

  saveItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.value;
    const key = this.moduleKey();

    if (this.isEditMode() && this.activeItem()) {
      this.moduleService.updateItem(key, this.activeItem()!.id, payload).subscribe(updated => {
        this.items.update(list => list.map(i => i.id === updated.id ? { ...i, ...updated } : i));
        this.messageService.add({
          severity: 'success',
          summary: 'Updated',
          detail: `${this.config()?.entityName || 'Record'} has been successfully updated.`
        });
      });
    } else {
      this.moduleService.addItem(key, payload).subscribe(created => {
        this.items.update(list => [created, ...list]);
        this.messageService.add({
          severity: 'success',
          summary: 'Created',
          detail: `New ${this.config()?.entityName || 'record'} has been registered.`
        });
      });
    }
  }

  confirmDelete(): void {
    const item = this.activeItem();
    if (!item) return;

    this.moduleService.deleteItem(this.moduleKey(), item.id).subscribe(() => {
      this.items.update(list => list.filter(i => i.id !== item.id));
      this.messageService.add({
        severity: 'info',
        summary: 'Deleted',
        detail: `${this.config()?.entityName || 'Item'} ${item.name || item.id} removed.`
      });
      this.activeItem.set(null);
    });
  }

  getBadgeSeverity(status: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
    switch (status?.toLowerCase()) {
      case 'active':
      case 'confirmed':
      case 'completed':
        return 'success';
      case 'pending':
        return 'warn';
      case 'cancelled':
      case 'inactive':
        return 'danger';
      default:
        return 'info';
    }
  }
}
