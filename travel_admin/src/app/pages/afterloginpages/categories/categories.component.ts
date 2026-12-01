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
import { CheckboxModule } from 'primeng/checkbox';
import { MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';
import { CategoryService } from '../../../services/category.service';
import { Category } from '../../../models/category.model';
import { CommonTableComponent, TableColumn } from '../../../shared/components/common-table';
import { CommonPageHeaderComponent, CommonSearchComponent } from '../../../shared/components';
import { CategoryFormDialogComponent, ConfirmDialogComponent } from '../../../dialogs';

@Component({
  selector: 'app-admin-categories',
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
    CommonTableComponent,
    CommonPageHeaderComponent,
    CommonSearchComponent
  ],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss'
})
export class CategoriesComponent implements OnInit {
  categories = signal<Category[]>([]);
  globalFilter: string = '';
  loading = signal<boolean>(false);
  saving = signal<boolean>(false);

  categoryColumns: TableColumn[] = [
    { field: 'icon', header: 'Icon', type: 'icon', width: '70px', align: 'center', sortable: false },
    { field: 'name', header: 'Category Name', sortable: true },
    { field: 'slug', header: 'Slug Identifier', type: 'code', sortable: true },
    { field: 'description', header: 'Description', sortable: false },
    { field: 'active', header: 'Status', type: 'badge', format: (v) => v ? 'Active' : 'Inactive', sortable: true, width: '110px' }
  ];

  isEditMode = signal<boolean>(false);
  activeCategory = signal<Category | null>(null);

  private fb = inject(FormBuilder);
  private categoryService = inject(CategoryService);
  private messageService = inject(MessageService);
  private dialogService = inject(DialogService);

  catForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
    slug: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
    icon: ['pi pi-compass', Validators.required],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
    active: [true]
  });

  availableIcons = [
    { label: 'Sun / Beach', value: 'pi pi-sun' },
    { label: 'Compass / Mountain', value: 'pi pi-compass' },
    { label: 'Bookmark / Cultural', value: 'pi pi-bookmark' },
    { label: 'Map / Adventure', value: 'pi pi-map' },
    { label: 'Building / Urban', value: 'pi pi-building' },
    { label: 'Star / Luxury', value: 'pi pi-star' },
    { label: 'Globe / Worldwide', value: 'pi pi-globe' },
    { label: 'Heart / Romance', value: 'pi pi-heart' }
  ];

  ngOnInit(): void {
    this.catForm.get('name')?.valueChanges.subscribe(name => {
      if (!this.isEditMode() && name) {
        const slug = name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        this.catForm.patchValue({ slug }, { emitEvent: false });
      }
    });

    this.loadCategories();
  }

  loadCategories(): void {
    this.loading.set(true);
    this.categoryService.getCategories().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (data) => {
        this.categories.set(data);
      }
    });
  }

  openCategoryDialog(type: 'add' | 'edit', cat?: Category): void {
    const isEdit = type === 'edit';
    this.isEditMode.set(isEdit);
    this.activeCategory.set(isEdit && cat ? cat : null);

    if (isEdit && cat) {
      this.catForm.patchValue(cat);
    } else {
      this.catForm.reset({
        name: '',
        slug: '',
        icon: 'pi pi-sun',
        description: '',
        active: true
      });
    }

    const ref = this.dialogService.open(CategoryFormDialogComponent, {
      width: '95%',
      style: { 'max-width': '560px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        form: this.catForm,
        isEditMode: isEdit,
        category: cat,
        availableIcons: this.availableIcons
      }
    });

    ref?.onClose.subscribe(res => {
      if (res?.save) {
        this.saveCategory();
      }
    });
  }

  deleteCategory(cat: Category): void {
    this.activeCategory.set(cat);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        title: 'Delete Category?',
        message: 'Are you sure you want to delete category',
        itemName: cat.name,
        confirmLabel: 'Confirm Delete'
      }
    });

    ref?.onClose.subscribe(res => {
      if (res?.confirmed) {
        this.confirmDelete();
      }
    });
  }

  saveCategory(): void {
    if (this.catForm.invalid) {
      this.catForm.markAllAsTouched();
      return;
    }

    const payload = this.catForm.value;
    this.saving.set(true);

    if (this.isEditMode() && this.activeCategory()) {
      this.categoryService.updateCategory(this.activeCategory()!.id, payload).pipe(
        finalize(() => this.saving.set(false))
      ).subscribe({
        next: (updated) => {
          this.categories.update(list => list.map(c => c.id === updated.id ? updated : c));
          this.messageService.add({
            severity: 'success',
            summary: 'Category Updated',
            detail: `Category "${updated.name}" updated successfully.`
          });
        }
      });
    } else {
      this.categoryService.createCategory(payload).pipe(
        finalize(() => this.saving.set(false))
      ).subscribe({
        next: (created) => {
          this.categories.update(list => [...list, created]);
          this.messageService.add({
            severity: 'success',
            summary: 'Category Created',
            detail: `Category "${created.name}" created successfully.`
          });
        }
      });
    }
  }

  confirmDelete(): void {
    const cat = this.activeCategory();
    if (!cat) return;

    this.saving.set(true);
    this.categoryService.deleteCategory(cat.id).pipe(
      finalize(() => this.saving.set(false))
    ).subscribe({
      next: () => {
        this.categories.update(list => list.filter(c => c.id !== cat.id));
        this.messageService.add({
          severity: 'info',
          summary: 'Deleted',
          detail: `Category "${cat.name}" removed.`
        });
        this.activeCategory.set(null);
      }
    });
  }
}

