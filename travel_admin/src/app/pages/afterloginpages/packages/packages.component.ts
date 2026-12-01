import { Component, OnInit, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { CheckboxModule } from 'primeng/checkbox';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';
import { PackageService } from '../../../services/package.service';
import { DestinationService } from '../../../services/destination.service';
import { CategoryService } from '../../../services/category.service';
import { AuthService } from '../../../services/auth.service';
import { PERMISSIONS } from '../../../core/constants/permissions.const';
import { TourPackage } from '../../../models/package.model';
import { Destination } from '../../../models/destination.model';
import { CommonTableComponent, TableColumnDirective, TableColumn } from '../../../shared/components/common-table';
import { CommonPageHeaderComponent, CommonSearchComponent } from '../../../shared/components';
import { PackageViewDialogComponent, ConfirmDialogComponent } from '../../../dialogs';

@Component({
  selector: 'app-admin-packages',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    TagModule,
    ToastModule,
    InputTextModule,
    SelectModule,
    CheckboxModule,
    TooltipModule,
    CommonTableComponent,
    TableColumnDirective,
    CommonPageHeaderComponent,
    CommonSearchComponent
  ],
  templateUrl: './packages.component.html',
  styleUrl: './packages.component.scss'
})
export class PackagesComponent implements OnInit {
  packages = signal<TourPackage[]>([]);
  destinationsList = signal<Destination[]>([]);
  destinationOptions = signal<{ label: string; value: string }[]>([]);
  globalFilter: string = '';
  loading = signal<boolean>(false);
  saving = signal<boolean>(false);

  packageColumns: TableColumn[] = [
    { field: 'title', header: 'Tour Package', sortable: false },
    { field: 'destinationName', header: 'Destination', sortable: true },
    { field: 'durationDays', header: 'Duration', sortable: true },
    { field: 'price', header: 'Price', sortable: true, type: 'currency' },
    { field: 'rating', header: 'Rating', sortable: true, type: 'rating' },
    { field: 'status', header: 'Status', sortable: true, width: '100px' }
  ];

  activePackage = signal<TourPackage | null>(null);

  private router = inject(Router);
  private packageService = inject(PackageService);
  private destinationService = inject(DestinationService);
  private categoryService = inject(CategoryService);
  private messageService = inject(MessageService);
  private authService = inject(AuthService);
  private dialogService = inject(DialogService);

  currentUser = this.authService.currentUser;

  canCreate = computed(() => this.authService.hasPermission(PERMISSIONS.PACKAGES.MANAGE));
  canEdit = computed(() => this.authService.hasPermission(PERMISSIONS.PACKAGES.MANAGE));
  canDelete = computed(() => this.authService.hasPermission(PERMISSIONS.PACKAGES.DELETE));

  categories: string[] = ['Luxury', 'Cultural', 'Mountain', 'Beach', 'Adventure'];

  ngOnInit(): void {
    this.loadData();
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

  loadData(): void {
    this.loading.set(true);
    this.destinationService.getDestinations().subscribe({
      next: (dests) => {
        this.destinationsList.set(dests);
        this.destinationOptions.set(dests.map(d => ({ label: `${d.name} (${d.country})`, value: d.id })));
      }
    });

    this.packageService.getPackages().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (pkgs) => {
        this.packages.set(pkgs);
      }
    });
  }

  openPackage(type: 'add' | 'edit', pkg?: TourPackage): void {
    if (type === 'edit' && pkg) {
      this.router.navigate(['/admin/packages/edit', pkg.id]);
    } else {
      this.router.navigate(['/admin/packages/create']);
    }
  }

  viewDetails(pkg: TourPackage): void {
    this.activePackage.set(pkg);
    this.dialogService.open(PackageViewDialogComponent, {
      width: '95%',
      style: { 'max-width': '560px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: { package: pkg }
    });
  }

  deletePackage(pkg: TourPackage): void {
    this.activePackage.set(pkg);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        header: 'Confirm Delete',
        title: 'Delete Package?',
        message: 'Are you sure you want to delete',
        itemName: pkg.title,
        confirmLabel: 'Confirm Delete',
        confirmSeverity: 'danger'
      }
    });
    ref?.onClose.subscribe((confirmed: boolean) => {
      if (confirmed) this.confirmDelete();
    });
  }

  toggleStatus(pkg: TourPackage): void {
    const newStatus = pkg.status === 'Active' ? 'Inactive' : 'Active';
    this.packageService.updatePackage(pkg.id, { status: newStatus }).subscribe({
      next: (updated) => {
        this.packages.update(list => list.map(p => p.id === updated.id ? { ...p, status: newStatus } : p));
        this.messageService.add({
          severity: 'info',
          summary: 'Status Updated',
          detail: `Tour "${pkg.title}" marked as ${newStatus}.`
        });
      }
    });
  }

  confirmDelete(): void {
    const pkg = this.activePackage();
    if (!pkg) return;

    this.saving.set(true);
    this.packageService.deletePackage(pkg.id).pipe(
      finalize(() => this.saving.set(false))
    ).subscribe({
      next: () => {
        this.packages.update(list => list.filter(p => p.id !== pkg.id));
        this.messageService.add({
          severity: 'info',
          summary: 'Package Deleted',
          detail: `"${pkg.title}" removed successfully.`
        });
        this.activePackage.set(null);
      }
    });
  }
}
