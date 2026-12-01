import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { CheckboxModule } from 'primeng/checkbox';
import { MessageService } from 'primeng/api';

import { CommonPageHeaderComponent } from '../../../../shared/components';
import { PackageService } from '../../../../services/package.service';
import { DestinationService } from '../../../../services/destination.service';
import { CategoryService } from '../../../../services/category.service';
import { TourPackage } from '../../../../models/package.model';
import { Destination } from '../../../../models/destination.model';

@Component({
  selector: 'app-package-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    CheckboxModule,
    CommonPageHeaderComponent
  ],
  templateUrl: './package-form.component.html',
  styleUrl: './package-form.component.scss'
})
export class PackageFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private packageService = inject(PackageService);
  private destinationService = inject(DestinationService);
  private categoryService = inject(CategoryService);
  private messageService = inject(MessageService);

  isEditMode = signal<boolean>(false);
  packageId = signal<string | null>(null);
  loading = signal<boolean>(false);
  saving = signal<boolean>(false);

  destinationsList = signal<Destination[]>([]);
  destinationOptions = signal<{ label: string; value: string }[]>([]);
  categories: string[] = ['Luxury', 'Cultural', 'Mountain', 'Beach', 'Adventure'];

  statusOptions = [
    { label: 'Active', value: 'Active' },
    { label: 'Inactive', value: 'Inactive' }
  ];

  packageHighlights = [
    {
      controlName: 'featured',
      inputId: 'pkgFeatured',
      label: 'Promote as Homepage Feature Package'
    },
    {
      controlName: 'bestSeller',
      inputId: 'pkgBestSeller',
      label: 'Highlight as Best Seller Package'
    }
  ];

  pkgForm: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(120)]],
    subtitle: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(120)]],
    destinationId: ['', Validators.required],
    category: ['Luxury', Validators.required],
    durationDays: [7, [Validators.required, Validators.min(1), Validators.max(365)]],
    durationNights: [6, [Validators.required, Validators.min(0), Validators.max(365)]],
    price: [2500, [Validators.required, Validators.min(1), Validators.max(1000000)]],
    groupSizeMax: [12, [Validators.required, Validators.min(1), Validators.max(500)]],
    thumbnail: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80', Validators.required],
    description: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(3000)]],
    status: ['Active', Validators.required],
    featured: [false],
    bestSeller: [true]
  });

  headerTitle = computed(() => {
    return this.isEditMode() ? 'Edit Product: Tour Package' : 'Add New Product';
  });

  headerSubtitle = computed(() => {
    return this.isEditMode()
      ? 'Update tour itinerary parameters, pricing rates, and capacity allowances'
      : 'Create a new bespoke travel product and curated expedition itinerary';
  });

  headerBreadcrumb = computed(() => {
    const action = this.isEditMode() ? 'Edit Product' : 'Add Product';
    return `Travel Management / Tour Packages / ${action}`;
  });

  ngOnInit(): void {
    this.loadDestinations();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode.set(true);
      this.packageId.set(id);
      this.loadExistingPackage(id);
    }
  }

  loadDestinations(): void {
    this.destinationService.getDestinations().subscribe({
      next: (dests) => {
        this.destinationsList.set(dests);
        this.destinationOptions.set(dests.map(d => ({ label: `${d.name}, ${d.country}`, value: d.id })));
        if (!this.isEditMode() && dests.length > 0 && !this.pkgForm.get('destinationId')?.value) {
          this.pkgForm.patchValue({ destinationId: dests[0].id });
        }
      }
    });

    this.categoryService.getCategories().subscribe({
      next: (cats) => {
        if (cats && cats.length) {
          this.categories = cats.map(c => c.name);
        }
      }
    });
  }

  loadExistingPackage(id: string): void {
    this.loading.set(true);
    this.packageService.getPackageById(id).pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (pkg: TourPackage) => {
        this.pkgForm.patchValue({
          title: pkg.title,
          subtitle: pkg.subtitle,
          destinationId: pkg.destinationId,
          category: pkg.category,
          durationDays: pkg.durationDays,
          durationNights: pkg.durationNights,
          price: pkg.price,
          groupSizeMax: pkg.groupSizeMax,
          thumbnail: pkg.thumbnail,
          description: pkg.description,
          status: pkg.status || 'Active',
          featured: pkg.featured ?? false,
          bestSeller: pkg.bestSeller ?? true
        });
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to load tour package details.'
        });
        this.router.navigate(['/admin/packages']);
      }
    });
  }

  isInvalid(controlName: string): boolean {
    const ctrl = this.pkgForm.get(controlName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  hasError(controlName: string, errorName: string): boolean {
    const ctrl = this.pkgForm.get(controlName);
    return !!(ctrl && ctrl.hasError(errorName) && (ctrl.dirty || ctrl.touched));
  }

  onSubmit(): void {
    if (this.pkgForm.invalid) {
      this.pkgForm.markAllAsTouched();
      return;
    }

    const payload = this.pkgForm.value;
    const dest = this.destinationsList().find(d => d.id === payload.destinationId);
    if (dest) {
      payload.destinationName = dest.name;
      payload.country = dest.country;
    }

    this.saving.set(true);

    if (this.isEditMode() && this.packageId()) {
      this.packageService.updatePackage(this.packageId()!, payload).pipe(
        finalize(() => this.saving.set(false))
      ).subscribe({
        next: (updated) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Updated Successfully',
            detail: `"${updated.title}" package updated.`
          });
          this.router.navigate(['/admin/packages']);
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Update Failed',
            detail: 'Failed to update tour package.'
          });
        }
      });
    } else {
      this.packageService.createPackage(payload).pipe(
        finalize(() => this.saving.set(false))
      ).subscribe({
        next: (created) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Created Successfully',
            detail: `"${created.title}" package added.`
          });
          this.router.navigate(['/admin/packages']);
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Creation Failed',
            detail: 'Failed to create tour package.'
          });
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/admin/packages']);
  }
}
