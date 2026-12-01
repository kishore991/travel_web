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

interface TestimonialItem {
  id: string;
  name: string;
  customer: string;
  category: string;
  rating?: number;
  status: string;
}

@Component({
  selector: 'app-testimonials',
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
  templateUrl: './testimonials.component.html'
})
export class TestimonialsComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly moduleService = inject(ModuleService);
  private readonly dialogService = inject(DialogService);
  private readonly toastService = inject(ToastService);

  items = signal<TestimonialItem[]>([]);
  searchTerm = '';
  isEditMode = signal<boolean>(false);
  activeItem = signal<TestimonialItem | null>(null);
  form: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(300)]],
    customer: ['', [Validators.required]],
    category: ['', [Validators.required]],
    rating: [5, [Validators.required, Validators.min(1), Validators.max(5)]],
    status: ['Active', [Validators.required]]
  });

  publishedCount = computed(() => this.items().length);

  verifiedTravelersRate = computed(() => {
    return this.items().length > 0 ? '100%' : '0%';
  });

  avgRating = computed(() => {
    if (this.items().length === 0) return '5.0 ★';
    const total = this.items().reduce((acc, curr) => acc + (Number(curr.rating) || 5), 0);
    const avg = (total / this.items().length).toFixed(1);
    return `${avg} ★`;
  });

  featuredCount = computed(() => {
    return this.items().filter(i => (i.status || '').toLowerCase() === 'active').length;
  });

  config: ModuleConfig = {
    title: 'Client Testimonials & Press Endorsements',
    subtitle: 'Curate high-profile traveler stories, magazine quotes and accolades',
    icon: 'pi pi-thumbs-up',
    breadcrumb: 'Content Management / Testimonials',
    entityName: 'Client Story',
    stats: [
      { label: 'Published Quotes', value: '24 Testimonials', icon: 'pi pi-thumbs-up', color: 'teal' },
      { label: 'Verified Travelers', value: '100%', icon: 'pi pi-check', color: 'green' },
      { label: 'Average Rating', value: '5.0 ★', icon: 'pi pi-star', color: 'amber' },
      { label: 'Featured on Homepage', value: '6 Highlights', icon: 'pi pi-home', color: 'blue' }
    ],
    columns: [
      { field: 'name', header: 'Headline', sortable: true },
      { field: 'customer', header: 'Client Identity', sortable: true },
      { field: 'category', header: 'Expedition Reviewed', sortable: true },
      { field: 'rating', header: 'Rating', type: 'rating', sortable: true },
      { field: 'status', header: 'Status', type: 'badge', sortable: true }
    ],
    fields: [
      { key: 'name', label: 'Headline / Quote', type: 'text', required: true },
      { key: 'customer', label: 'Traveler Name & City', type: 'text', required: true },
      { key: 'category', label: 'Expedition / Tour Reviewed', type: 'text', required: true },
      { key: 'rating', label: 'Star Rating (1-5)', type: 'number', required: true },
      { key: 'status', label: 'Approval Status', type: 'select', options: ['Active', 'Inactive'], required: true }
    ]
  };

  columns: TableColumn[] = [
    { field: 'name', header: 'Headline', sortable: true },
    { field: 'customer', header: 'Client Identity', sortable: true },
    { field: 'category', header: 'Expedition Reviewed', sortable: true },
    { field: 'rating', header: 'Rating', type: 'rating', sortable: true },
    { field: 'status', header: 'Status', type: 'badge', sortable: true }
  ];

  filteredItems = () => {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) return this.items();
    return this.items().filter(i => 
      i.name?.toLowerCase().includes(term) ||
      i.customer?.toLowerCase().includes(term) ||
      i.category?.toLowerCase().includes(term)
    );
  };

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.moduleService.getModule('testimonials').subscribe({
      next: (res) => {
        if (res.items && res.items.length > 0) {
          this.items.set(res.items.map(i => ({
            id: i.id,
            name: i.name || 'Client Testimonial',
            customer: i.customer || (i as any).category || 'VIP Guest',
            category: (i as any).location || i.category || 'Luxury Journey',
            rating: i.rating || 5,
            status: i.status || 'Active'
          })));
        } else {
          this.items.set([
            { id: 'TST-01', name: '"A truly transcendent journey through Kyoto"', customer: 'Marcus Sterling (London)', category: 'Kyoto Zen Heritage', rating: 5, status: 'Active' },
            { id: 'TST-02', name: '"Flawless private aviation and yacht arrangements"', customer: 'Lady Eleanor Vance (Monaco)', category: 'Santorini Sunset Odyssey', rating: 5, status: 'Active' },
            { id: 'TST-03', name: '"Unrivaled luxury and conservation authenticity"', customer: 'Julian Henderson (Geneva)', category: 'Serengeti Migration Lodge', rating: 5, status: 'Active' }
          ]);
        }
      },
      error: () => {
        this.items.set([
          { id: 'TST-01', name: '"A truly transcendent journey through Kyoto"', customer: 'Marcus Sterling (London)', category: 'Kyoto Zen Heritage', rating: 5, status: 'Active' },
          { id: 'TST-02', name: '"Flawless private aviation and yacht arrangements"', customer: 'Lady Eleanor Vance (Monaco)', category: 'Santorini Sunset Odyssey', rating: 5, status: 'Active' }
        ]);
      }
    });
  }

  openTestimonialDialog(type: 'add' | 'edit', item?: TestimonialItem): void {
    const isEdit = type === 'edit';
    this.isEditMode.set(isEdit);
    this.activeItem.set(isEdit && item ? item : null);
    if (isEdit && item) {
      this.form.patchValue(item);
    } else {
      this.form.reset({
        name: '',
        customer: '',
        category: '',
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
        this.saveTestimonial();
      }
    });
  }

  openDelete(item: TestimonialItem): void {
    this.activeItem.set(item);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        title: 'Delete Testimonial?',
        message: 'Are you sure you want to permanently delete',
        itemName: item.customer || item.name,
        confirmLabel: 'Confirm Delete'
      }
    });

    ref?.onClose.subscribe(res => {
      if (res === true || res?.confirmed) {
        this.confirmDelete();
      }
    });
  }

  saveTestimonial(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.value;

    if (this.isEditMode() && this.activeItem()) {
      const active = this.activeItem()!;
      this.moduleService.updateItem('testimonials', active.id, payload).subscribe({
        next: (updated) => {
          this.items.update(list => list.map(i => i.id === active.id ? { ...i, ...updated } as TestimonialItem : i));
          this.toastService.success('Testimonial has been successfully updated.', 'Updated');
        },
        error: (err) => {
          this.toastService.error(err, 'Update Failed');
        }
      });
    } else {
      this.moduleService.addItem('testimonials', payload).subscribe({
        next: (created) => {
          this.items.update(list => [created as TestimonialItem, ...list]);
          this.toastService.success('New client testimonial story has been registered.', 'Created');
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

    this.moduleService.deleteItem('testimonials', item.id).subscribe({
      next: () => {
        this.items.update(list => list.filter(i => i.id !== item.id));
        this.toastService.info(`Testimonial by ${item.customer || item.name} removed.`, 'Deleted');
        this.activeItem.set(null);
      },
      error: (err) => {
        this.toastService.error(err, 'Delete Failed');
      }
    });
  }
}
