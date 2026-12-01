import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { finalize } from 'rxjs/operators';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';

import { MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';
import { DestinationService } from '../../../services/destination.service';
import { CategoryService } from '../../../services/category.service';
import { Destination } from '../../../models/destination.model';
import { CheckboxModule } from 'primeng/checkbox';
import { TooltipModule } from 'primeng/tooltip';
import { CommonTableComponent, TableColumn } from '../../../shared/components/common-table';
import { CommonPageHeaderComponent, CommonSearchComponent } from '../../../shared/components';
import { DestinationFormDialogComponent, DestinationViewDialogComponent, ConfirmDialogComponent } from '../../../dialogs';

@Component({
  selector: 'app-admin-destinations',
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
    CheckboxModule,
    TooltipModule,
    CommonTableComponent,
    CommonPageHeaderComponent,
    CommonSearchComponent
  ],
  templateUrl: './destinations.component.html',
  styleUrl: './destinations.component.scss'
})
export class DestinationsComponent implements OnInit {
  destinations = signal<Destination[]>([]);
  globalFilter: string = '';
  loading = signal<boolean>(false);
  saving = signal<boolean>(false);

  destinationColumns: TableColumn[] = [
    { field: 'name', header: 'Sanctuary', type: 'mediaText', imageField: 'image', subField: 'country', sortable: false },
    { field: 'region', header: 'Region', sortable: true },
    { field: 'category', header: 'Category', sortable: true },
    { field: 'startingPrice', header: 'Starting Price', sortable: true, type: 'currency' },
    { field: 'rating', header: 'Rating', sortable: true, type: 'rating' },
    { field: 'status', header: 'Status', type: 'badge', sortable: true, width: '100px' }
  ];

  isEditMode = signal<boolean>(false);
  activeDestination = signal<Destination | null>(null);

  private fb = inject(FormBuilder);
  private destinationService = inject(DestinationService);
  private categoryService = inject(CategoryService);
  private messageService = inject(MessageService);
  private dialogService = inject(DialogService);

  destForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    country: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
    region: ['Europe', Validators.required],
    category: ['Beach', Validators.required],
    startingPrice: [1000, [Validators.required, Validators.min(1), Validators.max(1000000)]],
    badge: ['', [Validators.maxLength(30)]],
    image: ['https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80', Validators.required],
    shortDescription: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
    description: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(3000)]],
    status: ['Active', Validators.required],
    popular: [true],
    featured: [false]
  });

  categories: string[] = ['Beach', 'Mountain', 'Cultural', 'Adventure', 'Luxury'];
  regions = ['Europe', 'Asia', 'Americas', 'Africa'];

  ngOnInit(): void {
    this.loadDestinations();
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (cats) => {
        if (cats && cats.length > 0) {
          this.categories = cats.map(c => c.name);
        }
      },
      error: (err) => console.error('Failed to load categories', err)
    });
  }

  loadDestinations(): void {
    this.loading.set(true);
    this.destinationService.getDestinations().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (data) => {
        this.destinations.set(data);
      }
    });
  }

  openDestinationDialog(type: 'add' | 'edit', dest?: Destination): void {
    const isEdit = type === 'edit';
    this.isEditMode.set(isEdit);
    this.activeDestination.set(isEdit && dest ? dest : null);

    if (isEdit && dest) {
      this.destForm.patchValue({
        name: dest.name,
        country: dest.country,
        region: dest.region,
        category: dest.category,
        startingPrice: dest.startingPrice,
        badge: dest.badge || '',
        image: dest.image,
        shortDescription: dest.shortDescription || '',
        description: dest.description || '',
        status: dest.status || 'Active',
        popular: dest.popular ?? true,
        featured: dest.featured ?? false
      });
    } else {
      this.destForm.reset({
        name: '',
        country: '',
        region: 'Europe',
        category: this.categories.length ? this.categories[0] : 'Beach',
        startingPrice: 1500,
        badge: '',
        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
        shortDescription: '',
        description: '',
        status: 'Active',
        popular: true,
        featured: false
      });
    }

    const ref = this.dialogService.open(DestinationFormDialogComponent, {
      width: '95%',
      style: { 'max-width': '600px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        form: this.destForm,
        isEditMode: isEdit,
        regions: this.regions,
        categories: this.categories
      }
    });

    ref?.onClose.subscribe((res: any) => {
      if (res?.save) this.saveDestination();
    });
  }

  viewDetails(dest: Destination): void {
    this.activeDestination.set(dest);
    this.dialogService.open(DestinationViewDialogComponent, {
      width: '95%',
      style: { 'max-width': '560px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: { destination: dest }
    });
  }

  deleteDestination(dest: Destination): void {
    this.activeDestination.set(dest);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        header: 'Confirm Delete',
        title: 'Delete Destination?',
        message: 'Are you sure you want to delete',
        itemName: dest.name,
        confirmLabel: 'Confirm Delete',
        confirmSeverity: 'danger'
      }
    });
    ref?.onClose.subscribe((confirmed: boolean) => {
      if (confirmed) this.confirmDelete();
    });
  }

  toggleStatus(dest: Destination): void {
    const newStatus = dest.status === 'Active' ? 'Inactive' : 'Active';
    this.destinationService.updateDestination(dest.id, { status: newStatus }).subscribe({
      next: (updated) => {
        this.destinations.update(list => list.map(d => d.id === updated.id ? { ...d, status: newStatus } : d));
        this.messageService.add({
          severity: 'info',
          summary: 'Status Updated',
          detail: `Destination "${dest.name}" marked as ${newStatus}.`
        });
      }
    });
  }

  saveDestination(): void {
    if (this.destForm.invalid) {
      this.destForm.markAllAsTouched();
      return;
    }

    const payload = this.destForm.value;
    this.saving.set(true);

    if (this.isEditMode() && this.activeDestination()) {
      this.destinationService.updateDestination(this.activeDestination()!.id, payload).pipe(
        finalize(() => this.saving.set(false))
      ).subscribe({
        next: (updated) => {
          this.destinations.update(list => list.map(d => d.id === updated.id ? updated : d));
          this.messageService.add({
            severity: 'success',
            summary: 'Destination Updated',
            detail: `Destination "${updated.name}" updated successfully.`
          });
        }
      });
    } else {
      this.destinationService.createDestination(payload).pipe(
        finalize(() => this.saving.set(false))
      ).subscribe({
        next: (created) => {
          this.destinations.update(list => [created, ...list]);
          this.messageService.add({
            severity: 'success',
            summary: 'Destination Created',
            detail: `Destination "${created.name}" created successfully.`
          });
        }
      });
    }
  }

  confirmDelete(): void {
    const dest = this.activeDestination();
    if (!dest) return;

    this.saving.set(true);
    this.destinationService.deleteDestination(dest.id).pipe(
      finalize(() => this.saving.set(false))
    ).subscribe({
      next: () => {
        this.destinations.update(list => list.filter(d => d.id !== dest.id));
        this.messageService.add({
          severity: 'info',
          summary: 'Destination Deleted',
          detail: `"${dest.name}" has been removed.`
        });
        this.activeDestination.set(null);
      }
    });
  }
}
