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

interface GuideItem {
  id: string;
  name: string;
  location: string;
  category: string;
  code: string;
  rating?: number;
  status: string;
}

@Component({
  selector: 'app-guides',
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
  templateUrl: './guides.component.html'
})
export class GuidesComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly moduleService = inject(ModuleService);
  private readonly dialogService = inject(DialogService);
  private readonly toastService = inject(ToastService);

  items = signal<GuideItem[]>([]);
  searchTerm = '';
  isEditMode = signal<boolean>(false);
  activeItem = signal<GuideItem | null>(null);
  form: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
    location: ['', [Validators.required]],
    category: ['Art & Antiquities Historian', [Validators.required]],
    code: ['', [Validators.required]],
    rating: [5, [Validators.min(1), Validators.max(5)]],
    status: ['Active', [Validators.required]]
  });

  certifiedGuidesCount = computed(() => this.items().length);

  expertiseDomainsCount = computed(() => {
    return new Set(this.items().map(i => i.category).filter(Boolean)).size || 5;
  });

  avgGuideRating = computed(() => {
    if (this.items().length === 0) return '5.0 ★';
    const total = this.items().reduce((acc, curr) => acc + (Number(curr.rating) || 5), 0);
    const avg = (total / this.items().length).toFixed(2);
    return `${avg} ★`;
  });

  activeGuidesCount = computed(() => {
    return this.items().filter(i => (i.status || '').toLowerCase() === 'active').length;
  });

  config: ModuleConfig = {
    title: 'Tour Guides & Local Specialists',
    subtitle: 'Accredited historians, wilderness trackers, multilingual private concierges',
    icon: 'pi pi-id-card',
    breadcrumb: 'Travel Management / Tour Guides',
    entityName: 'Tour Guide',
    stats: [
      { label: 'Certified Guides', value: '42 Specialists', icon: 'pi pi-id-card', color: 'teal' },
      { label: 'Expertise Domains', value: '18 Domains', icon: 'pi pi-globe', color: 'blue' },
      { label: 'Avg Client Rating', value: '4.95 ★', icon: 'pi pi-star', color: 'amber' },
      { label: 'Currently On Assignment', value: '14 Active', icon: 'pi pi-check', color: 'green' }
    ],
    columns: [
      { field: 'name', header: 'Guide Name', sortable: true },
      { field: 'location', header: 'Region / City', sortable: true },
      { field: 'category', header: 'Specialization', sortable: true },
      { field: 'code', header: 'Languages', sortable: true },
      { field: 'rating', header: 'Review Score', type: 'rating', sortable: true },
      { field: 'status', header: 'Status', type: 'badge', sortable: true }
    ],
    fields: [
      { key: 'name', label: 'Full Name', type: 'text', required: true },
      { key: 'location', label: 'Region / Country', type: 'text', required: true },
      { key: 'category', label: 'Domain Expertise', type: 'select', options: ['Art & Antiquities Historian', 'High-Altitude Alpine Guide', 'Serengeti Safari Ranger', 'Sommelier & Gastronome', 'Cultural Anthropologist'], required: true },
      { key: 'code', label: 'Languages (e.g. English, French, Japanese)', type: 'text', required: true },
      { key: 'rating', label: 'Rating (1-5)', type: 'number', required: false },
      { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
    ]
  };

  columns: TableColumn[] = [
    { field: 'name', header: 'Guide Name', sortable: true },
    { field: 'location', header: 'Region / City', sortable: true },
    { field: 'category', header: 'Expertise', sortable: true },
    { field: 'code', header: 'Languages', sortable: true },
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
    this.moduleService.getModule('guides').subscribe({
      next: (res) => {
        if (res.items && res.items.length > 0) {
          this.items.set(res.items.map(i => ({
            id: i.id,
            name: i.name || 'Tour Specialist',
            location: i.location || 'Global Base',
            category: i.category || 'Specialist',
            code: String(i.code || i.email || 'English, French'),
            rating: i.rating || 5.0,
            status: i.status || 'Active'
          })));
        } else {
          this.items.set([
            { id: 'GDE-01', name: 'Dr. Henri Beaumont', location: 'Paris & Loire Valley, France', category: 'Art & Antiquities Historian', code: 'French, English, Italian', rating: 5.0, status: 'Active' },
            { id: 'GDE-02', name: 'Kenji Takahashi', location: 'Kyoto & Nara, Japan', category: 'Zen Philosophy & Tea Master', code: 'Japanese, English', rating: 5.0, status: 'Active' },
            { id: 'GDE-03', name: 'Elias Njoroge', location: 'Serengeti & Mara, Kenya/Tanzania', category: 'Senior Safari Field Naturalist', code: 'Swahili, English, German', rating: 4.9, status: 'Active' }
          ]);
        }
      },
      error: () => {
        this.items.set([
          { id: 'GDE-01', name: 'Dr. Henri Beaumont', location: 'Paris & Loire Valley, France', category: 'Art & Antiquities Historian', code: 'French, English, Italian', rating: 5.0, status: 'Active' },
          { id: 'GDE-02', name: 'Kenji Takahashi', location: 'Kyoto & Nara, Japan', category: 'Zen Philosophy & Tea Master', code: 'Japanese, English', rating: 5.0, status: 'Active' }
        ]);
      }
    });
  }

  openGuideDialog(type: 'add' | 'edit', item?: GuideItem): void {
    const isEdit = type === 'edit';
    this.isEditMode.set(isEdit);
    this.activeItem.set(isEdit && item ? item : null);
    if (isEdit && item) {
      this.form.patchValue(item);
    } else {
      this.form.reset({
        name: '',
        location: '',
        category: 'Art & Antiquities Historian',
        code: '',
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
        this.saveGuide();
      }
    });
  }

  openDelete(item: GuideItem): void {
    this.activeItem.set(item);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        title: 'Delete Tour Guide?',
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

  saveGuide(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.value;

    if (this.isEditMode() && this.activeItem()) {
      const active = this.activeItem()!;
      this.moduleService.updateItem('guides', active.id, payload).subscribe({
        next: (updated) => {
          this.items.update(list => list.map(i => i.id === active.id ? { ...i, ...updated } as GuideItem : i));
          this.toastService.success('Tour guide profile has been successfully updated.', 'Updated');
        },
        error: (err) => {
          this.toastService.error(err, 'Update Failed');
        }
      });
    } else {
      this.moduleService.addItem('guides', payload).subscribe({
        next: (created) => {
          this.items.update(list => [created as GuideItem, ...list]);
          this.toastService.success('New tour guide specialist has been registered.', 'Created');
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

    this.moduleService.deleteItem('guides', item.id).subscribe({
      next: () => {
        this.items.update(list => list.filter(i => i.id !== item.id));
        this.toastService.info(`Guide ${item.name || item.id} removed.`, 'Deleted');
        this.activeItem.set(null);
      },
      error: (err) => {
        this.toastService.error(err, 'Delete Failed');
      }
    });
  }
}
